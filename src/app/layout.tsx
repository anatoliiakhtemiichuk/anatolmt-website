import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { Header, Footer, MobileBookingBar, CookieBanner } from '@/components/layout';
import { LenisProvider } from '@/components/providers';
import { siteConfig } from '@/config/site';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

// Canonical production domain (www) - single source: siteConfig.url
const siteUrl = siteConfig.url;

const GOOGLE_ADS_ID = 'AW-18609053567';
const GOOGLE_ADS_CONVERSION = 'AW-18609053567/eq8rCLaY88wdEP--vqlF';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Anatol M&T - masaż Gocław, Warszawa',
    template: '%s | Anatol M&T',
  },
  description:
    'Profesjonalny masaż terapeutyczny i masaż powięziowy. Umów wizytę online. Doświadczony masażysta, indywidualne podejście do każdego klienta.',
  keywords: [
    'masaż terapeutyczny',
    'masaż Warszawa',
    'masaż powięziowy Warszawa',
    'rezerwacja online',
    'ANATOL M&T',
  ],
  authors: [{ name: 'M&T ANATOL' }],
  verification: {
    google: 'google79c03bcbf3808796',
  },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    url: siteUrl,
    siteName: 'Anatol M&T',
    title: 'Anatol M&T - Masaż terapeutyczny Warszawa',
    description:
      'Profesjonalny masaż terapeutyczny i masaż powięziowy. Umów wizytę online.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Anatol M&T - Masaż terapeutyczny Warszawa (Gocław)',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Anatol M&T - Masaż terapeutyczny Warszawa',
    description:
      'Profesjonalny masaż terapeutyczny i masaż powięziowy. Umów wizytę online.',
    images: ['/og-image.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" data-scroll-behavior="smooth">
      <head>
        {/* Consent Mode v2 - default denied, MUST run before the Google tag (loaded below in the same script).
            Key 'cookie-consent' is shared with CookieBanner.tsx. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});try{if(localStorage.getItem('cookie-consent')==='granted'){gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});}}catch(e){}` +
              // Google tag (Google Ads) - jedyny tag Google na stronie. Loaded from here, not as
              // <script async src>, because React hoists async scripts above the consent default.
              `gtag('js',new Date());gtag('config','${GOOGLE_ADS_ID}');var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}';document.head.appendChild(s);`,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-white text-[#0F172A] flex flex-col max-md:pb-[calc(4.5rem+env(safe-area-inset-bottom))]`}
      >
        <LenisProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileBookingBar />
          <CookieBanner />
        </LenisProvider>
        {/* Konwersja Google Ads przy kliknięciu w link rezerwacji (Booksy) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href*="booksy.com"]');if(!a||typeof gtag!=='function')return;gtag('event','conversion',{send_to:'${GOOGLE_ADS_CONVERSION}',value:200.0,currency:'PLN'});});`,
          }}
        />
      </body>
    </html>
  );
}
