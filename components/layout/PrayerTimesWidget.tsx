'use client';

import { getJadwalShalat } from '@/lib/api/shalat';
import { MapPin } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export function PrayerTimesWidget() {
  const [nextPrayer, setNextPrayer] = useState<{ name: string; time: string } | null>(null);
  const [locationName, setLocationName] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Helper to find next prayer
  const findNextPrayer = (jadwal: any) => {
    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();

    const times = [
      { name: 'Subuh', time: jadwal.subuh },
      { name: 'Dzuhur', time: jadwal.dzuhur },
      { name: 'Ashar', time: jadwal.ashar },
      { name: 'Maghrib', time: jadwal.maghrib },
      { name: 'Isya', time: jadwal.isya },
    ];

    for (const t of times) {
      const [h, m] = t.time.split(':').map(Number);
      const prayerTime = h * 60 + m;
      if (prayerTime > currentTime) {
        return t;
      }
    }
    // If all passed, properly it's Subuh next day, but for now show Subuh
    return times[0];
  };

  useEffect(() => {
    const init = async () => {
      try {
        // 1. Check Local Storage
        const savedLocation = localStorage.getItem('prayer-location-v2');
        let cityId = '1301'; // Default ID for Jakarta Pusat
        let cityName = 'JAKARTA PUSAT';

        if (savedLocation) {
          const parsed = JSON.parse(savedLocation);
          cityId = parsed.id;
          cityName = parsed.name;
        } else {
             // Fallback or attempt legacy migration?
             // For now, default to Jakarta.
        }

        setLocationName(cityName.replace('KOTA ', '').replace('KAB. ', ''));

        // Fetch Data
        const data = await getJadwalShalat(cityId);
        if (data) {
           const today = new Date().toISOString().split('T')[0];
           const todaySchedule = data.jadwal.find(s => s.date === today);
           if (todaySchedule) {
             const next = findNextPrayer(todaySchedule);
             setNextPrayer(next);
           }
        }
      } catch (e) {
        console.error('Widget Error:', e);
      } finally {
        setLoading(false);
      }
    };

    init();
  }, []);

  if (loading) return <div className="h-8 w-24 bg-neutral-100 rounded-lg animate-pulse"></div>;

  return (
    <Link href="/jadwal-shalat" className="flex items-center gap-3 px-3 py-1.5 bg-primary-50/50 hover:bg-primary-50 border border-primary-100/50 rounded-lg transition-colors group">
      <div className="flex flex-col items-end">
        <span className="text-[10px] uppercase font-bold text-primary-600 tracking-wider">
            {nextPrayer?.name || 'Jadwal'}
        </span>
        <span className="text-sm font-bold text-primary-900 leading-none">
            {nextPrayer?.time || '--:--'}
        </span>
      </div>
      <div className="h-8 w-px bg-primary-200/50"></div>
      <div className="flex items-center gap-1.5 text-neutral-500 group-hover:text-primary-700">
         <MapPin className="w-3.5 h-3.5" />
         <span className="text-xs font-medium max-w-[80px] truncate">
            {locationName || 'Lokasi'}
         </span>
      </div>
    </Link>
  );
}
