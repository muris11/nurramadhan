'use client';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { SearchInput } from '@/components/ui/SearchInput';
import { searchQuran } from '@/lib/api/cari_fixed';
import { SearchMatch } from '@/types/cari';
import { ArrowRight, BookOpen, Loader2, Search } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export function SearchInterface() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchMatch[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setHasSearched(true);
    try {
      const data = await searchQuran(query);
      setResults(data);
    } catch (error) {
      console.error('Search failed:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      {/* Search Input Section */}
      <Card className="p-8 bg-white border-neutral-100 shadow-xl shadow-primary-900/5 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-50 rounded-full blur-3xl -mr-16 -mt-16 opacity-50"></div>
        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 relative z-10">
          <div className="flex-1 relative">
            <SearchInput
              placeholder="Cari ayat... (Contoh: puasa, sabar, sholat)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-12 h-14 text-lg bg-neutral-50 border-neutral-200 focus:border-primary-500 focus:ring-primary-200 rounded-xl"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-neutral-400 pointer-events-none" />
          </div>
          <Button 
            type="submit" 
            variant="primary" 
            size="lg" 
            disabled={loading || !query.trim()}
            className="md:w-36 h-14 rounded-xl text-lg font-medium shadow-lg shadow-primary-600/20"
          >
            {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : 'Cari'}
          </Button>
        </form>
        <p className="mt-4 text-sm text-neutral-500 text-center md:text-left flex items-center gap-2">
          <span>💡</span> Gunakan kata kunci spesifik untuk hasil yang lebih akurat.
        </p>
      </Card>

      {/* Results Section */}
      <div className="space-y-6">
        {loading ? (
             <div className="text-center py-24">
                <div className="relative w-16 h-16 mx-auto mb-6">
                    <div className="absolute inset-0 border-4 border-neutral-100 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-primary-500 rounded-full border-t-transparent animate-spin"></div>
                </div>
                <h3 className="text-xl font-display font-bold text-neutral-800 mb-2">Sedang Mencari...</h3>
                <p className="text-neutral-500">Menelusuri ayat-ayat suci Al-Quran</p>
             </div>
        ) : hasSearched ? (
            results.length > 0 ? (
                <div className="grid gap-6">
                    <div className="flex items-center justify-between text-sm text-neutral-500 px-2">
                        <span>Ditemukan {results.length} hasil relevan</span>
                    </div>
                {results.map((item, index) => (
                    <Card key={item.verse.key} className="p-6 md:p-8 bg-white border-neutral-100 hover:border-primary-200 hover:shadow-lg transition-all duration-300 group rounded-2xl">
                        <div className="flex flex-col md:flex-row gap-6 justify-between items-start mb-8 pb-6 border-b border-neutral-100">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 flex items-center justify-center bg-primary-50 text-primary-700 rounded-xl font-bold text-lg">
                                    {item.surah.nomor}
                                </div>
                                <div>
                                    <h3 className="font-display font-bold text-lg text-neutral-900 group-hover:text-primary-700 transition-colors">
                                        QS. {item.surah.namaLatin}
                                    </h3>
                                    <p className="text-neutral-500 text-sm">
                                        {item.surah.arti} • Ayat {item.verse.number}
                                    </p>
                                </div>
                            </div>
                            <Link href={`/quran/${item.surah.nomor}#ayat-${item.verse.number}`}>
                                <Button variant="ghost" size="sm" className="text-primary-600 hover:bg-primary-50 group-hover:translate-x-1 transition-all">
                                    Baca Tafsir <ArrowRight className="w-4 h-4 ml-2" />
                                </Button>
                            </Link>
                        </div>

                        <div className="space-y-8">
                            <p className="font-arabic text-3xl md:text-4xl text-right leading-[2.5] text-neutral-800" dir="rtl">
                                {item.verse.text.arab}
                            </p>
                            <div className="bg-neutral-50 p-6 rounded-xl border border-neutral-100">
                                <p className="text-neutral-700 text-lg leading-relaxed font-body">
                                    "{item.verse.translation.id}"
                                </p>
                            </div>
                        </div>
                    </Card>
                ))}
                </div>
            ) : (
                <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-neutral-200">
                    <div className="w-16 h-16 bg-neutral-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Search className="w-8 h-8 text-neutral-400" />
                    </div>
                    <h3 className="text-xl font-display font-bold text-neutral-800 mb-2">Tidak Ditemukan</h3>
                    <p className="text-neutral-500 max-w-sm mx-auto">Kami tidak dapat menemukan ayat yang cocok dengan kata kunci "{query}". Coba gunakan kata yang lebih umum.</p>
                </div>
            )
        ) : (
            <div className="text-center py-20 opacity-50">
                <BookOpen className="w-20 h-20 mx-auto text-neutral-200 mb-6" />
                <p className="text-neutral-400 text-lg">Mulai pencarian untuk menemukan ayat Al-Quran</p>
            </div>
        )}
      </div>
    </div>
  );
}

