'use client';

import { LocationSelector } from '@/components/shalat/LocationSelector';
import { ShalatTable } from '@/components/shalat/ShalatTable';
import { getJadwalShalat } from '@/lib/api/shalat';
import { ShalatData } from '@/types/shalat';
import { Loader2 } from 'lucide-react';
import { useState } from 'react';

export function JadwalShalatClientView() {
  const [scheduleData, setScheduleData] = useState<ShalatData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLocationChange = async (cityId: string, cityName: string) => {
    setLoading(true);
    setError(null);
    try {
      // Save logic (Optimistic)
      if (typeof window !== 'undefined') {
        localStorage.setItem('prayer-location-v2', JSON.stringify({ id: cityId, name: cityName }));
      }

      const data = await getJadwalShalat(cityId);
      if (data) {
        setScheduleData(data);
      } else {
        setError('Gagal memuat jadwal shalat. Silakan coba lagi.');
      }
    } catch (err) {
      setError('Terjadi kesalahan saat memuat data.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Auto-load from local storage on mount
  useState(() => {
     if (typeof window !== 'undefined') {
         const saved = localStorage.getItem('prayer-location-v2');
         if (saved) {
             const { id } = JSON.parse(saved);
             getJadwalShalat(id).then(data => {
                 if (data) setScheduleData(data);
             });
         }
     }
  });

  return (
    <div className="min-h-screen bg-slate-50/50">
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="text-center mb-16 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary-100/50 rounded-full blur-[100px] -z-10"></div>
          
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-primary-950 mb-6 tracking-tight">
            Jadwal <span className="text-primary-600">Shalat</span>
          </h1>
          <p className="text-neutral-600 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed">
            Jadwal shalat lengkap untuk seluruh kota dan kabupaten di Indonesia.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
            {/* Location Selector */}
            <LocationSelector onLocationChange={handleLocationChange} loading={loading} />

            {/* Content Area */}
            {loading ? (
                <div className="text-center py-24">
                    <Loader2 className="w-10 h-10 text-primary-500 animate-spin mx-auto mb-4" />
                    <p className="text-neutral-500">Mengambil data jadwal shalat...</p>
                </div>
            ) : error ? (
                <div className="bg-red-50 text-red-600 p-6 rounded-2xl text-center border border-red-100">
                    <p>{error}</p>
                </div>
            ) : scheduleData ? (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100 flex flex-col md:flex-row justify-between items-center gap-4">
                        <div>
                            <h2 className="text-xl font-bold text-primary-900">{scheduleData.daerah}, {scheduleData.lokasi}</h2>
                            {scheduleData.koordinat && (
                                <p className="text-neutral-500 text-sm">Koordinat: {scheduleData.koordinat.lintang}, {scheduleData.koordinat.bujur}</p>
                            )}
                        </div>
                        <div className="text-right">
                             <span className="inline-flex items-center rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700 ring-1 ring-inset ring-primary-600/20">
                                {new Date().toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}
                             </span>
                        </div>
                    </div>

                    <ShalatTable data={scheduleData.jadwal} />
                    
                    <p className="text-center text-neutral-400 text-xs mt-8">
                        Data disediakan oleh Kemenag RI melalui API equran.id
                    </p>
                </div>
            ) : (
                <div className="text-center py-20 border border-dashed border-neutral-200 rounded-3xl bg-white/50">
                    <p className="text-neutral-400">Silakan pilih lokasi terlebih dahulu</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
}
