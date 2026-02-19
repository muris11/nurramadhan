'use client';

import { SearchInput } from '@/components/ui/SearchInput';
import { Surat } from '@/types/quran';
import { useState } from 'react';
import { SuratCard } from './SuratCard';

interface SuratListProps {
  initialData: Surat[];
}

export function SuratList({ initialData }: SuratListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredData = initialData ? initialData.filter((surat) => 
    surat.namaLatin.toLowerCase().includes(searchTerm.toLowerCase()) ||
    surat.arti.toLowerCase().includes(searchTerm.toLowerCase())
  ) : [];

  return (
    <div>
      <div className="max-w-xl mx-auto mb-10">
        <SearchInput 
          placeholder="Cari surat (contoh: Al-Fatihah, Pembukaan)..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="bg-white border-primary-100 focus:ring-primary-300"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredData.map((surat) => (
          <SuratCard key={surat.nomor} surat={surat} />
        ))}
      </div>

      {filteredData.length === 0 && (
        <div className="text-center py-20 bg-white/50 rounded-2xl border border-neutral-100">
          <p className="text-neutral-500">Tidak ditemukan surat dengan kata kunci "{searchTerm}"</p>
        </div>
      )}
    </div>
  );
}
