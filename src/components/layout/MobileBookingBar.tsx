'use client';

import { usePathname } from 'next/navigation';
import { Calendar } from 'lucide-react';
import { siteConfig } from '@/config/site';

/**
 * Sticky "Umów wizytę" bar - mobile only (hidden from md up).
 * Body gets matching bottom padding in layout.tsx, so content and footer stay visible.
 */
export function MobileBookingBar() {
  const pathname = usePathname();
  if (pathname.startsWith('/admin')) return null;

  return (
    <div className="md:hidden fixed inset-x-0 bottom-0 z-50 bg-white/95 backdrop-blur border-t border-gray-200 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
      <a
        href={siteConfig.links.booksy}
        target="_blank"
        rel="noopener noreferrer"
        className="flex w-full min-h-12 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
      >
        <Calendar className="w-5 h-5" aria-hidden="true" />
        Umów wizytę
        <span className="sr-only">(Booksy, otwiera się w nowej karcie)</span>
      </a>
    </div>
  );
}
