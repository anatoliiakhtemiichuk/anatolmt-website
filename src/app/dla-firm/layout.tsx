import { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { Breadcrumbs } from '@/components/seo';

export const metadata: Metadata = {
  title: 'Masaż dla firm - benefit dla pracowników, Warszawa',
  description: `Masaż jako benefit dla pracowników biurowych. Współpraca B2B z gabinetem na Gocławiu (Praga-Południe, Warszawa).`,
  keywords: [
    'masaż dla firm Warszawa',
    'benefit pracowniczy masaż',
    'masaż terapeutyczny dla pracowników',
    'masaż biurowy Warszawa',
    'współpraca B2B masaż',
  ],
  openGraph: {
    title: `Dla firm - Masaż jako benefit pracowniczy | ${siteConfig.name}`,
    description: `Masaż terapeutyczny jako benefit dla pracowników biurowych. Praca z napięciem mięśni pleców i karku od pracy siedzącej. Współpraca B2B z gabinetem na Gocławiu.`,
    url: `${siteConfig.url}/dla-firm`,
    siteName: 'Anatol M&T',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Anatol M&T - Masaż dla firm',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Dla firm - Masaż jako benefit pracowniczy | ${siteConfig.name}`,
    description: `Masaż terapeutyczny jako benefit dla pracowników biurowych. Praca z napięciem mięśni pleców i karku od pracy siedzącej. Współpraca B2B z gabinetem na Gocławiu.`,
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: `${siteConfig.url}/dla-firm`,
  },
};

export default function DlaFirmLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Breadcrumbs items={[{ name: 'Dla firm', href: '/dla-firm' }]} />
      {children}
    </>
  );
}
