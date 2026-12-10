import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Container } from '@/components/ui';
import { BreadcrumbSchema } from './JsonLd';

interface BreadcrumbsProps {
  items: { name: string; href: string }[];
}

/**
 * Visible breadcrumbs + BreadcrumbList JSON-LD.
 * Rendered as a dark bar that blends into the page hero.
 */
export function Breadcrumbs({ items }: BreadcrumbsProps) {
  const all = [{ name: 'Strona główna', href: '/' }, ...items];

  return (
    <>
      <BreadcrumbSchema items={all} />
      <nav aria-label="Okruszki nawigacyjne" className="bg-[#0F172A] text-gray-300 text-sm">
        <Container>
          <ol className="flex flex-wrap items-center gap-1 pt-4">
            {all.map((item, index) => {
              const isLast = index === all.length - 1;
              return (
                <li key={item.href} className="flex items-center gap-1">
                  {isLast ? (
                    <span aria-current="page" className="text-white line-clamp-1">
                      {item.name}
                    </span>
                  ) : (
                    <>
                      <Link
                        href={item.href}
                        className="hover:text-white transition-colors max-sm:inline-flex max-sm:items-center max-sm:min-h-11"
                      >
                        {item.name}
                      </Link>
                      <ChevronRight className="w-4 h-4 text-gray-500" aria-hidden="true" />
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </Container>
      </nav>
    </>
  );
}
