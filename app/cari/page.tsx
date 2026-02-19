import { SearchInterface } from '@/components/cari/SearchInterface';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pencarian Ayat Al-Quran | NurRamadhan',
  description: 'Cari ayat Al-Quran berdasarkan kata kunci, topik, atau terjemahan Bahasa Indonesia.',
};

export default function CariPage() {
  return (
    <div className="min-h-screen bg-slate-50/50">
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="text-center mb-16 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary-100/50 rounded-full blur-[100px] -z-10"></div>
          
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-primary-950 mb-6 tracking-tight">
            Pencarian <span className="text-primary-600">Al-Quran</span>
          </h1>
          <p className="text-neutral-600 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed">
            Temukan ayat-ayat suci berdasarkan topik, kata kunci, atau pertanyaan Anda.
          </p>
        </div>

        <SearchInterface />
      </div>
    </div>
  );
}
