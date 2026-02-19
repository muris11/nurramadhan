import { IslamicPattern } from '@/components/decorative/IslamicPattern';
import { SuratList } from '@/components/quran/SuratList';
import { getAllSurat } from '@/lib/api/quran';

import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Al-Quran Digital Indonesia | NurRamadhan',
  description: 'Baca Al-Quran secara online dengan terjemahan Bahasa Indonesia dan audio qari merdu.',
};

export default async function QuranPage() {
  const data = await getAllSurat();

  return (
    <div className="min-h-screen py-10 relative bg-cream-50 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <IslamicPattern className="absolute top-0 right-0 w-[500px] h-[500px] text-primary-900 translate-x-1/3 -translate-y-1/3" />
        <IslamicPattern className="absolute bottom-0 left-0 w-[600px] h-[600px] text-primary-900 -translate-x-1/3 translate-y-1/3 rotate-90" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h1 className="font-display font-bold text-4xl md:text-5xl text-primary-900 mb-4">
            Al-Quran Digital
          </h1>
          <p className="text-neutral-600 max-w-2xl mx-auto text-lg">
            Baca dan dengarkan ayat-ayat suci Al-Quran dengan audio qari pilihan dan terjemahan Bahasa Indonesia.
          </p>
        </div>

        <SuratList initialData={data || []} />
      </div>
    </div>
  );
}
