
import { Poppins } from 'next/font/google';
import "../globals.css";
import ThemeProvider from '../../components/ThemeProvider';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import CookieConsent from '../../components/CookieConsent';
import { getDictionary } from '../../lib/dictionary';
import Script from 'next/script';
import { TranslationProvider } from '../../components/TranslationContext';
// import PromoModal from '../../components/PromoModal'; // Temporariamente desativado

const poppins = Poppins({
  subsets: ["latin"],
  weight: ['300', '400', '600', '700', '900'],
  variable: "--font-main",
  display: 'swap',
});

export const metadata = {
  title: "Road Panda 92 | Cultura Automóvel Outdoor",
  description: "Comunidade e loja para entusiastas de carros, viagens e aventuras ao ar livre.",
  icons: {
    icon: [
      { url: '/icon-light.svg?v=6', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark.svg?v=6', media: '(prefers-color-scheme: dark)' },
    ],
    apple: '/icon-light.svg?v=6',
  },
};

// Map locale
export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  
  return (
    <html lang={lang} className={`${poppins.variable}`} suppressHydrationWarning>
      <body className="antialiased min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300">
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-9RNB8EKR3E"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-9RNB8EKR3E');
          `}
        </Script>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <TranslationProvider>
            <Header dict={dict} lang={lang} />
            <main className="flex-1 pt-20">
              {children}
            </main>
            <Footer dict={dict} lang={lang} />
          </TranslationProvider>
          <CookieConsent />
          {/* <PromoModal /> Temporariamente desativado */}
        </ThemeProvider>
      </body>
    </html>
  );
}
