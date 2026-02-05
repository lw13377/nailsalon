import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Luxe Nails Studio | Premium Nail Salon',
  description:
    'Experience luxury nail care at Luxe Nails Studio. Manicures, pedicures, gel nails, acrylics, and custom nail art by expert technicians. Book your appointment today.',
  keywords: [
    'nail salon',
    'manicure',
    'pedicure',
    'gel nails',
    'acrylic nails',
    'nail art',
    'luxury nails',
  ],
  openGraph: {
    title: 'Luxe Nails Studio | Premium Nail Salon',
    description:
      'Experience luxury nail care at Luxe Nails Studio. Book your appointment today.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans bg-white min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
