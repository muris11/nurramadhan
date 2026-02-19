'use client';

import { Card } from '@/components/ui/Card';
import { getSurahSlugByNumber } from '@/data/quran-data';
import { Surat } from '@/types/quran';
import Link from 'next/link';

interface SuratCardProps {
  surat: Surat;
}

export function SuratCard({ surat }: SuratCardProps) {
  const slug = getSurahSlugByNumber(surat.nomor) || surat.nomor;
  return (
    <Link href={`/quran/${slug}`}>
      <Card className="p-6 h-full hover:border-primary-300 transition-all duration-300 group bg-white border-neutral-100 shadow-sm hover:shadow-md">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-50 text-primary-700 flex items-center justify-center font-bold text-sm border border-primary-100 group-hover:bg-primary-600 group-hover:text-white transition-colors">
              {surat.nomor}
            </div>
            <div>
              <h3 className="font-bold text-primary-900 group-hover:text-primary-700 transition-colors">
                {surat.namaLatin}
              </h3>
              <p className="text-xs text-neutral-500">
                {surat.arti} • {surat.jumlahAyat} Ayat
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-end justify-between">
          <span className="text-[10px] uppercase tracking-wider font-bold text-neutral-400 bg-neutral-50 px-2 py-1 rounded">
            {surat.tempatTurun}
          </span>
          <p className="font-arabic text-2xl text-primary-800" dir="rtl">
            {surat.nama}
          </p>
        </div>
      </Card>
    </Link>
  );
}
