import type { Metadata } from 'next';
import Link from 'next/link';
import { Calendar } from 'lucide-react';
import { Container } from '@/components/ui';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'Nie znaleziono strony',
  description: 'Ta strona nie istnieje. Przejdź do strony głównej, cennika lub kontaktu.',
  robots: { index: false },
};

const links = [
  { name: 'Strona główna', href: '/' },
  { name: 'Cennik', href: '/cennik' },
  { name: 'Kontakt', href: '/kontakt' },
];

export default function NotFound() {
  return (
    <section className="bg-gradient-to-br from-[#0F172A] to-[#1E293B] text-white py-16 lg:py-24">
      <Container>
        <div className="max-w-2xl">
          <p className="text-[#60A5FA] font-semibold mb-4">Błąd 404</p>
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">Nie znaleziono strony</h1>
          <p className="text-lg text-gray-300 mb-8">
            Strona, której szukasz, nie istnieje lub została przeniesiona. Wybierz jedną z poniższych opcji.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex items-center justify-center min-h-11 border-2 border-white/30 text-white px-6 py-3 rounded-lg font-semibold transition-colors hover:bg-white/10 hover:border-white/50"
              >
                {link.name}
              </Link>
            ))}
            <a
              href={siteConfig.links.booksy}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-11 bg-[#2563EB] text-white px-6 py-3 rounded-lg font-semibold transition-colors hover:bg-[#1D4ED8]"
            >
              <Calendar className="w-5 h-5" aria-hidden="true" />
              Umów wizytę w Booksy
              <span className="sr-only">(otwiera się w nowej karcie)</span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
