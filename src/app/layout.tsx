import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { Header, Footer, MobileBookingBar } from '@/components/layout';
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
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-white text-[#0F172A] flex flex-col max-md:pb-[calc(4.5rem+env(safe-area-inset-bottom))]`}
      >
        <LenisProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileBookingBar />
        </LenisProvider>
      </body>
    </html>
  );
}
