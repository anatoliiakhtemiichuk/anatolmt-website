import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Płatność zakończona | Wideo Pomoc',
  description: 'Potwierdzenie zakupu dostępu do materiałów Wideo Pomoc.',
  robots: { index: false },
  alternates: { canonical: null },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
