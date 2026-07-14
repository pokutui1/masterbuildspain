import './globals.css';
import type { Metadata } from 'next';
import { Inter, Playfair_Display, Cormorant_Garamond } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
});
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://masterbuildspain.com'),
  title: 'Masterbuild Spain | Luxury Construction & Renovation on the Costa del Sol',
  description:
    'Masterbuild Spain builds and renovates exceptional luxury villas across Spain. 35+ years of craftsmanship, precision and timeless design on the Costa del Sol.',
  keywords: [
    'luxury construction Spain',
    'Costa del Sol villas',
    'Marbella luxury homes',
    'villa renovation Spain',
    'luxury kitchen Marbella',
    'designer bathrooms',
    'pool construction Spain',
    'premium construction company',
  ],
  authors: [{ name: 'Masterbuild Spain' }],
  openGraph: {
    title: 'Masterbuild Spain | Luxury Construction & Renovation',
    description:
      'Building exceptional homes with precision, craftsmanship & timeless design across Spain.',
    type: 'website',
    locale: 'en_ES',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Masterbuild Spain | Luxury Construction & Renovation',
    description:
      'Building exceptional homes with precision, craftsmanship & timeless design across Spain.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${cormorant.variable}`}>
      <body className="font-sans antialiased bg-ink-900 text-white">{children}</body>
    </html>
  );
}
