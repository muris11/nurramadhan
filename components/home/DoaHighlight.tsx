'use client';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Heart, Share2 } from 'lucide-react';
import Link from 'next/link';

export function DoaHighlight() {
  return (
    <section className="py-24 bg-cream-50 relative">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          {/* Text Content */}
          <div className="flex-1 text-center md:text-left">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-primary-900 mb-6">
              Doa Harian Ramadhan
            </h2>
            <p className="text-neutral-600 text-lg mb-8 leading-relaxed">
              Hiasi hari-hari Ramadhan Anda dengan doa-doa pilihan. Berdoa adalah senjata orang mukmin dan tiang agama.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
               <Link href="/doa">
                 <Button variant="primary" size="lg">
                   Lihat Kumpulan Doa
                 </Button>
               </Link>
            </div>
          </div>

          {/* Doa Card */}
          <div className="flex-1 w-full max-w-lg">
            <Card className="p-8 md:p-10 bg-white shadow-xl shadow-primary-900/5 hover:-translate-y-2 transition-transform duration-500 border-none relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-50">
                <Heart className="w-24 h-24 text-rose-50 fill-rose-50 group-hover:scale-110 transition-transform duration-500" />
              </div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <span className="px-3 py-1 rounded-full bg-rose-50 text-rose-600 text-sm font-bold tracking-wide">
                    DOA PILIHAN
                  </span>
                  <button className="text-neutral-400 hover:text-primary-600 transition-colors">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>

                <h3 className="font-display font-bold text-xl text-primary-900 mb-6">
                  Doa Menyambut Ramadhan
                </h3>

                <p className="font-arabic text-2xl leading-loose text-primary-800 mb-6 text-right" dir="rtl">
                  اَللَّهُمَّ سَلِّمْنـِيْ إِلَى رَمَضَانَ وَسَلِّمْ لِـيْ رَمَضَانَ وَتَسَلَّمْهُ مِنِيْ مُتَقَبَّلاً
                </p>

                <div className="mb-4">
                   <p className="text-sm font-medium text-neutral-500 mb-1">Artinya:</p>
                   <p className="text-neutral-700 italic leading-relaxed">
                     "Ya Allah, antarkanlah aku hingga sampai Ramadhan, dan antarkanlah Ramadhan kepadaku, dan terimalah amal-amalku di bulan Ramadhan."
                   </p>
                </div>
                
                <p className="text-xs text-neutral-400 font-medium">Source: Lathaif Al-Ma'arif</p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
