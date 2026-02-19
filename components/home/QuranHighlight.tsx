'use client';

import { IslamicPattern } from '@/components/decorative/IslamicPattern';
import { Button } from '@/components/ui/Button';
import { Quote } from 'lucide-react';
import Link from 'next/link';

export function QuranHighlight() {
  return (
    <section className="py-24 bg-primary-900 relative overflow-hidden text-white">
      {/* Background Patterns */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
         <IslamicPattern className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] text-white animate-spin-slow" />
         <IslamicPattern className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] text-white animate-spin-slow" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/10 backdrop-blur-md mb-8 ring-1 ring-white/20">
            <Quote className="w-6 h-6 text-gold-400" />
          </div>

          <h2 className="font-arabic text-3xl md:text-5xl lg:text-6xl leading-loose md:leading-relaxed mb-8 text-white drop-shadow-md" dir="rtl">
            يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ
          </h2>

          <p className="text-lg md:text-xl text-primary-100 mb-4 font-medium italic">
            "Wahai orang-orang yang beriman! Diwajibkan atas kamu berpuasa sebagaimana diwajibkan atas orang-orang sebelum kamu agar kamu bertakwa."
          </p>

          <p className="text-gold-400 font-bold tracking-widest uppercase text-sm mb-10">
            QS. Al-Baqarah : 183
          </p>

          <Link href="/quran/2">
             <Button variant="gold" size="lg" className="min-w-[200px]">
               Baca Surah Al-Baqarah
             </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
