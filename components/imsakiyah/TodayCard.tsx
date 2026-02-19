import { JadwalHarian } from '@/types/imsakiyah';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { MapPin } from 'lucide-react';
import { PrayerTimeCard } from './PrayerTimeCard';

interface TodayCardProps {
  jadwal: JadwalHarian;
  location: { provinsi: string; kabkota: string };
  dateHijri: string;
  dateMasehi: string;
}

export function TodayCard({ jadwal, location, dateHijri, dateMasehi }: TodayCardProps) {
  // Determine active prayer time (simplified logic for now)
  const now = new Date();
  const currentHour = now.getHours();
  // Simple logic to highlight based on approximate time ranges, 
  // accurate logic would require parsing time strings "HH:mm"
  
  const prayerTimes = [
    { name: 'Imsak', time: jadwal.imsak },
    { name: 'Subuh', time: jadwal.subuh },
    { name: 'Terbit', time: jadwal.terbit },
    { name: 'Dhuha', time: jadwal.dhuha },
    { name: 'Dzuhur', time: jadwal.dzuhur },
    { name: 'Ashar', time: jadwal.ashar },
    { name: 'Maghrib', time: jadwal.maghrib },
    { name: 'Isya', time: jadwal.isya },
  ];

  const todayFormatted = format(new Date(), 'EEEE, d MMMM yyyy', { locale: id });

  return (
    <div className="w-full">
      <div className="flex flex-col md:flex-row justify-between items-end mb-6 gap-4">
        <div>
          <h2 className="text-3xl font-bold font-display text-white mb-2">Jadwal Hari Ini</h2>
          <div className="flex items-center text-primary-200">
            <MapPin className="w-4 h-4 mr-2" />
            <span>{location.kabkota}, {location.provinsi}</span>
          </div>
        </div>
        <div className="text-right">
          <p className="text-white font-medium">{todayFormatted}</p>
          <p className="text-white/60 text-sm">Ramadhan {dateHijri} H / {dateMasehi} M</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
        {prayerTimes.map((pt, idx) => (
          <PrayerTimeCard key={idx} name={pt.name} time={pt.time} />
        ))}
      </div>
    </div>
  );
}
