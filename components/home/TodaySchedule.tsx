'use client';

import { Button } from '@/components/ui/Button';
import { getJadwalShalat } from '@/lib/api/shalat';
import { ShalatData } from '@/types/shalat';
import { ArrowRight, Clock, MapPin } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export function TodaySchedule() {
  const [schedule, setSchedule] = useState<ShalatData | null>(null);
  const [loading, setLoading] = useState(true);

  // Default to stored location or Jakarta
  useEffect(() => {
    const fetchDefaultSchedule = async () => {
      let cityId = '1301'; // Default Jakarta Pusat
      
      if (typeof window !== 'undefined') {
          const saved = localStorage.getItem('prayer-location-v2');
          if (saved) {
              try {
                  const parsed = JSON.parse(saved);
                  if (parsed.id) cityId = parsed.id;
              } catch (e) {
                  console.error("Failed to parse saved location", e);
              }
          }
      }

      try {
        const data = await getJadwalShalat(cityId);
        setSchedule(data);
      } catch (error) {
        console.error('Failed to fetch default schedule:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDefaultSchedule();
  }, []);

  const todayDate = new Date().toISOString().split('T')[0];
  const todaySchedule = schedule?.jadwal.find(s => s.date === todayDate);

  const todayFormatted = new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <section className="py-16 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="relative overflow-hidden border border-neutral-100 shadow-xl bg-white rounded-3xl p-8 md:p-12">
          {/* Decorative Background */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-60"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold-50 rounded-full blur-2xl translate-y-1/3 -translate-x-1/3 opacity-60"></div>

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            
            {/* Left Content */}
            <div className="flex-1 text-center lg:text-left space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 text-primary-700 text-sm font-medium">
                <Clock className="w-4 h-4" />
                <span>{todayFormatted}</span>
              </div>
              
              <div>
                <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-primary-950 mb-4">
                    Jadwal Shalat
                </h2>
                <p className="text-neutral-600 text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
                    Jangan lewatkan waktu shalat. Berikut adalah jadwal untuk wilayah <span className="font-semibold text-primary-700">{schedule ? schedule.lokasi : 'DKI Jakarta'}</span> hari ini.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/jadwal-shalat">
                  <Button size="lg" className="w-full sm:w-auto shadow-lg shadow-primary-900/10 rounded-xl h-12">
                    <MapPin className="w-4 h-4 mr-2" />
                    Lihat Kota Lain
                  </Button>
                </Link>
                <Link href="/imsakiyah">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto rounded-xl h-12 border-primary-200 text-primary-700 hover:bg-primary-50">
                    Jadwal Imsakiyah <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right Content - Schedule Card */}
            <div className="flex-1 w-full max-w-md">
               <div className="bg-white/80 backdrop-blur-sm border border-white/60 rounded-2xl shadow-sm p-6 relative group hover:shadow-md transition-shadow duration-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-transparent opacity-50 rounded-2xl -z-10"></div>
                  
                  <div className="flex justify-between items-center mb-6">
                      <h3 className="font-bold text-primary-900 flex items-center gap-2">
                          <MapPin className="w-5 h-5 text-primary-600" />
                          {schedule ? schedule.lokasi : 'Jakarta Pusat'}
                      </h3>
                      <span className="text-xs text-neutral-400 font-medium bg-white px-2 py-1 rounded-md border border-neutral-100">{schedule ? 'Terpilih' : 'Default'}</span>
                  </div>

                  <div className="space-y-3">
                    {loading ? (
                        [1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="h-12 bg-neutral-100 rounded-xl animate-pulse"></div>
                        ))
                    ) : todaySchedule ? (
                        <>
                            {[
                                { name: 'Subuh', time: todaySchedule.subuh },
                                { name: 'Dzuhur', time: todaySchedule.dzuhur },
                                { name: 'Ashar', time: todaySchedule.ashar },
                                { name: 'Maghrib', time: todaySchedule.maghrib },
                                { name: 'Isya', time: todaySchedule.isya },
                            ].map((item) => (
                                <div key={item.name} className="flex justify-between items-center p-3 rounded-xl bg-white border border-neutral-100 hover:border-primary-200 hover:bg-primary-50/30 transition-colors">
                                    <span className="font-medium text-neutral-600">{item.name}</span>
                                    <span className="font-bold text-primary-800 font-mono text-lg">{item.time}</span>
                                </div>
                            ))}
                        </>
                    ) : (
                        <p className="text-center text-red-500">Gagal memuat jadwal.</p>
                    )}
                  </div>
                  
                  <div className="mt-6 text-center">
                    <p className="text-xs text-neutral-400">
                        *Waktu Indonesia Barat (WIB)
                    </p>
                  </div>
               </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

