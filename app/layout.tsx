import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Rashid Pizza Restaurant',
  description: 'Fresh and delicious Italian pizza in Paris.',

  openGraph: {
    title: 'Rashid Pizza Restaurant',
    description: 'Fresh and delicious Italian pizza in Paris.',
    type: 'website',
  },

  twitter: {
    card: 'summary',
    title: 'Rashid Pizza Restaurant',
    description: 'Fresh and delicious Italian pizza in Paris.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}