import './globals.css';
import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: {
    default: 'Topical Logo Mats - Custom Business Entrance Mats',
    template: '%s | Topical Logo Mats'
  },
  description: 'Create custom logo mats that make a lasting impression. Quality craftsmanship for your business entrance.',
  keywords: ['logo mats', 'custom mats', 'business mats', 'entrance mats', 'commercial mats'],
  authors: [{ name: 'Topical Logo Mats' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://topicallogomats.com',
    siteName: 'Topical Logo Mats',
    title: 'Topical Logo Mats - Custom Business Entrance Mats',
    description: 'Create custom logo mats that make a lasting impression. Quality craftsmanship for your business entrance.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Topical Logo Mats - Custom Business Entrance Mats',
    description: 'Create custom logo mats that make a lasting impression. Quality craftsmanship for your business entrance.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
