import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Twoje filmy | Wideo Pomoc',
  description: 'Dostęp do zakupionych materiałów Wideo Pomoc.',
  robots: { index: false },
  alternates: { canonical: null },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
