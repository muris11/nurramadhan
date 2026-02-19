'use client';

import { Input } from '@/components/ui/Input';
import { searchCity } from '@/lib/api/shalat';
import { Loader2, MapPin, Search } from 'lucide-react';
import { useEffect, useState } from 'react';

interface LocationSelectorProps {
  onLocationChange: (cityId: string, cityName: string) => void;
  loading?: boolean;
}

export function LocationSelector({ onLocationChange, loading = false }: LocationSelectorProps) {
  const [keyword, setKeyword] = useState('');
  const [results, setResults] = useState<{ id: string; lokasi: string }[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Simple debounce logic inside effect
  useEffect(() => {
    const timer = setTimeout(async () => {
        if (keyword.length < 3) {
            setResults([]);
            return;
        }

        setIsSearching(true);
        try {
            const data = await searchCity(keyword);
            setResults(data);
            setIsOpen(true);
        } catch (error) {
            console.error(error);
        } finally {
            setIsSearching(false);
        }
    }, 500);

    return () => clearTimeout(timer);
  }, [keyword]);

  const handleSelect = (city: { id: string; lokasi: string }) => {
      setKeyword(city.lokasi);
      setIsOpen(false);
      onLocationChange(city.id, city.lokasi);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100 max-w-xl mx-auto">
      <div className="space-y-3 relative">
        <label className="text-sm font-bold text-neutral-700 flex items-center gap-2">
          <MapPin className="w-4 h-4 text-primary-600" />
          Cari Kota / Kabupaten
        </label>
        
        <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <Input 
                value={keyword}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    setKeyword(e.target.value);
                    if (!isOpen) setIsOpen(true);
                }}
                placeholder="Ketik nama kota (min. 3 huruf), contoh: Jakarta"
                className="pl-10 h-12 bg-neutral-50 border-neutral-200"
            />
            {isSearching && (
                <div className="absolute right-4 top-1/2 -translate-y-1/2">
                    <Loader2 className="w-4 h-4 animate-spin text-primary-500" />
                </div>
            )}
        </div>

        {isOpen && results.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-neutral-100 max-h-60 overflow-y-auto z-50">
                {results.map((city) => (
                    <button
                        key={city.id}
                        onClick={() => handleSelect(city)}
                        className="w-full text-left px-4 py-3 hover:bg-neutral-50 transition-colors border-b border-neutral-50 last:border-0 text-sm font-medium text-neutral-700"
                    >
                        {city.lokasi}
                    </button>
                ))}
            </div>
        )}
        
        {isOpen && results.length === 0 && keyword.length >= 3 && !isSearching && (
             <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-neutral-100 p-4 text-center text-sm text-neutral-500 z-50">
                Tidak ditemukan kota dengan nama "{keyword}"
             </div>
        )}
      </div>
    </div>
  );
}
