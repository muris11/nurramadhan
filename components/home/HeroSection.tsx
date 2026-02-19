'use client';

import { IslamicPattern } from '@/components/decorative/IslamicPattern';
import { Lanterns } from '@/components/decorative/Lanterns';
import { MoonStars } from '@/components/decorative/MoonStars';
import { Button } from '@/components/ui/Button';
import { differenceInDays, differenceInHours, differenceInMinutes, differenceInSeconds } from 'date-fns';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

export function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const yBackground = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const yContent = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacityContent = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Target date: Ramadhan 1447H (Approx Feb 17, 2026)
  const [timeLeft, setTimeLeft] = useState<{ days: number; hours: number; minutes: number; seconds: number } | null>(null);

  useEffect(() => {
    // ... existing timer code ...
    const ramadhanDate = new Date('2026-02-17T00:00:00'); // Estimated

    const calcTime = () => {
      const now = new Date();
      if (now < ramadhanDate) {
        setTimeLeft({
          days: differenceInDays(ramadhanDate, now),
          hours: differenceInHours(ramadhanDate, now) % 24,
          minutes: differenceInMinutes(ramadhanDate, now) % 60,
          seconds: differenceInSeconds(ramadhanDate, now) % 60,
        });
      } else {
        setTimeLeft(null);
      }
    };

    calcTime();
    const interval = setInterval(calcTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={ref} className="relative min-h-[92vh] flex items-center justify-center overflow-hidden pt-16 bg-gradient-to-b from-cream-100 via-cream-50 to-white perspective-1000">
      <MoonStars />
      <Lanterns />
      
      {/* Background Pattern - Parallax Layer 1 */}
      <motion.div style={{ y: yBackground }} className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
        <IslamicPattern className="w-[1000px] h-[1000px] text-primary-900 animate-spin-slow" />
      </motion.div>

      <motion.div style={{ y: yContent, opacity: opacityContent }} className="container mx-auto px-4 z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block py-1.5 px-4 rounded-full bg-white/60 border border-primary-100 backdrop-blur-md text-primary-700 text-sm font-bold tracking-wide mb-8 shadow-sm">
            RAMADHAN 1447 H / 2026 M
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display font-bold text-6xl md:text-8xl lg:text-9xl text-primary-900 mb-6 leading-tight drop-shadow-sm"
        >
          Marhaban<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-gold-600">
            Ya Ramadhan
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-neutral-600 max-w-2xl mb-12 leading-relaxed"
        >
          Sambut bulan suci dengan penuh persiapan. Dapatkan jadwal imsakiyah akurat, baca Al-Quran digital, dan kumpulan doa harian.
        </motion.p>

        {/* Countdown */}
        {timeLeft && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-4 gap-3 md:gap-6 mb-12"
          >
            {[
              { value: timeLeft.days, label: 'Hari' },
              { value: timeLeft.hours, label: 'Jam' },
              { value: timeLeft.minutes, label: 'Menit' },
              { value: timeLeft.seconds, label: 'Detik' },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="w-16 h-16 md:w-24 md:h-24 rounded-2xl bg-white border border-neutral-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex items-center justify-center text-2xl md:text-4xl font-bold text-primary-800">
                  {item.value}
                </div>
                <span className="text-xs md:text-sm text-neutral-500 mt-3 uppercase tracking-widest font-medium">{item.label}</span>
              </div>
            ))}
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <Link href="/imsakiyah" className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:min-w-[180px] shadow-primary-500/20">
              Lihat Jadwal
            </Button>
          </Link>
          <Link href="/quran" className="w-full sm:w-auto">
            <Button variant="secondary" size="lg" className="w-full sm:min-w-[180px]">
              Baca Al-Quran
            </Button>
          </Link>
        </motion.div>
      </motion.div>
      
      {/* Bottom fade to white */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none" />
    </section>
  );
}
