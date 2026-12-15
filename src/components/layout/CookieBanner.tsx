'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

// Same key is read by the consent script in layout.tsx (before the Google tag)
const CONSENT_KEY = 'cookie-consent';

type Choice = 'granted' | 'denied';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function saveChoice(choice: Choice) {
  try {
    localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    // localStorage unavailable - choice applies to this page view only
  }
  window.gtag?.('consent', 'update', {
    ad_storage: choice,
    ad_user_data: choice,
    ad_personalization: choice,
    analytics_storage: choice,
  });
}

/**
 * Small cookie consent banner (Google Consent Mode v2).
 * On mobile it sits above MobileBookingBar so "Umów wizytę" stays visible.
 */
export function CookieBanner() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      setVisible(!localStorage.getItem(CONSENT_KEY));
    } catch {
      setVisible(true);
    }
  }, []);

  if (!visible || pathname.startsWith('/admin')) return null;

  const choose = (choice: Choice) => {
    saveChoice(choice);
    setVisible(false);
  };

  return (
    <section
      aria-label="Zgoda na pliki cookies"
      className="fixed z-50 inset-x-3 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] md:inset-x-auto md:left-4 md:bottom-4 md:max-w-sm rounded-lg border border-gray-200 bg-white/95 backdrop-blur p-4 shadow-lg text-sm text-[#0F172A]"
    >
      <p>
        Używamy plików cookies Google Ads do mierzenia skuteczności reklam. Szczegóły w{' '}
        <Link href="/polityka-prywatnosci" className="underline text-[#2563EB] hover:text-[#1D4ED8]">
          polityce prywatności
        </Link>
        .
      </p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => choose('granted')}
          className="flex-1 min-h-11 rounded-lg bg-[#2563EB] px-4 py-2 font-medium text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
        >
          Akceptuję
        </button>
        <button
          type="button"
          onClick={() => choose('denied')}
          className="flex-1 min-h-11 rounded-lg border border-[#2563EB] px-4 py-2 font-medium text-[#2563EB] transition-colors hover:bg-[#2563EB]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
        >
          Odrzucam
        </button>
      </div>
    </section>
  );
}

/** Lets the user withdraw or change consent: clears the stored choice and shows the banner again. */
export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => {
        try {
          localStorage.removeItem(CONSENT_KEY);
        } catch {}
        window.location.reload();
      }}
      className="underline text-[#2563EB] hover:text-[#1D4ED8]"
    >
      Zmień ustawienia cookies
    </button>
  );
}
