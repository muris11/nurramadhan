'use client';

import { Button } from '@/components/ui/Button';
import { SearchInput } from '@/components/ui/SearchInput';
import { DoaItem } from '@/types/doa_fixed';
import { useState } from 'react';
import { DoaCard } from './DoaCardFixed';

interface DoaListProps {
  initialData: DoaItem[];
}

export function DoaList({ initialData }: DoaListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Extract unique tags
  const allTags = Array.from(new Set(initialData.flatMap(doa => doa.tag ? doa.tag.split(', ') : []))).filter(Boolean);

  const filteredData = initialData ? initialData.filter((doa) => {
    const matchesSearch = 
      doa.judul.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doa.terjemah.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesTag = selectedTag 
      ? doa.tag?.toLowerCase().includes(selectedTag.toLowerCase()) 
      : true;

    return matchesSearch && matchesTag;
  }) : [];

  return (
    <div>
      <div className="max-w-2xl mx-auto mb-8 space-y-6">
        <SearchInput 
          placeholder="Cari doa (contoh: doa makan, doa tidur)..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="bg-white border-primary-100 focus:ring-primary-300"
        />

        {/* Tags Filter */}
        <div className="flex flex-wrap gap-2 justify-center">
          <Button 
            variant={selectedTag === null ? "primary" : "outline"}
            size="sm"
            onClick={() => setSelectedTag(null)}
            className="rounded-full"
          >
            Semua
          </Button>
          {allTags.slice(0, 8).map(tag => (
            <Button
              key={tag}
              variant={selectedTag === tag ? "primary" : "outline"}
              size="sm"
              onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
              className="rounded-full"
            >
              {tag}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredData.map((doa) => (
          <DoaCard key={doa.id} doa={doa} />
        ))}
      </div>

      {filteredData.length === 0 && (
        <div className="text-center py-20 bg-white/50 rounded-2xl border border-neutral-100">
          <p className="text-neutral-500">Tidak ditemukan doa dengan kata kunci "{searchTerm}"</p>
        </div>
      )}
    </div>
  );
}
