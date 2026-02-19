import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { ServiceWorkerRegister } from '@/components/ui/ServiceWorkerRegister';
import type { Metadata, Viewport } from 'next';
import { Amiri, Inter, Outfit } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-display',
});

const amiri = Amiri({
  subsets: ['arabic'],
  weight: ['400', '700'],
  variable: '--font-arabic',
});

export const viewport: Viewport = {
  themeColor: '#0f172a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://nurramadhan.based.my.id'),
  title: {
    default: 'NurRamadhan | Jadwal Imsakiyah & Al-Quran Digital',
    template: '%s | NurRamadhan',
  },
  description: 'Aplikasi Ramadhan 2026 lengkap dengan Jadwal Imsakiyah seluruh Indonesia, Al-Quran Digital dengan audio, dan fitur-fitur islami lainnya.',
  keywords: ['Ramadhan 2026', '1447 H', 'Jadwal Imsakiyah', 'Jadwal Sholat', 'Al-Quran Digital', 'Tafsir Quran', 'Puasa Ramadhan'],
  authors: [{ name: 'Rifqy' }],
  creator: 'Rifqy',
  manifest: '/manifest.webmanifest',
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: 'https://nurramadhan.based.my.id',
    title: 'NurRamadhan | Jadwal Imsakiyah & Al-Quran Digital',
    description: 'Aplikasi Ramadhan 2026 lengkap dengan Jadwal Imsakiyah seluruh Indonesia dan Al-Quran Digital.',
    siteName: 'NurRamadhan',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'NurRamadhan App',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NurRamadhan | Jadwal Imsakiyah & Al-Quran Digital',
    description: 'Aplikasi Ramadhan 2026 lengkap dengan Jadwal Imsakiyah seluruh Indonesia dan Al-Quran Digital.',
    images: ['/og-image.svg'],
  },
  category: 'lifestyle',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} ${outfit.variable} ${amiri.variable} antialiased`} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen bg-cream-50 text-neutral-800 selection:bg-primary-200 selection:text-primary-900">
        <ServiceWorkerRegister />
        <Navbar />
        <main className="flex-1 pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
