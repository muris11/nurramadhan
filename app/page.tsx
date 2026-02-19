import { DoaHighlight } from '@/components/home/DoaHighlight';
import { FeaturesSection } from '@/components/home/FeaturesSection';
import { HeroSection } from '@/components/home/HeroSection';
import { QuranHighlight } from '@/components/home/QuranHighlight';
import { TodaySchedule } from '@/components/home/TodaySchedule';

import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'NurRamadhan | Aplikasi Islam Terlengkap 2026',
  description: 'Jadwal Shalat, Imsakiyah Ramadhan 1447 H, Al-Quran Digital, dan Kumpulan Doa dalam satu aplikasi modern.',
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <TodaySchedule />
      <DoaHighlight />
      <QuranHighlight />
    </>
  );
}
