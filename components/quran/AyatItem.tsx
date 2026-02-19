'use client';

import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { Ayat } from '@/types/quran';
import { Bookmark, BookOpen, Pause, Play } from 'lucide-react';

interface AyatItemProps {
  ayat: Ayat;
  qariId: string; // e.g., '01', '02', etc. (keys in audio object)
  isPlaying: boolean;
  onPlay: () => void;
  onPause: () => void;
}

export function AyatItem({ ayat, qariId, isPlaying, onPlay, onPause }: AyatItemProps) {
  // We can assume the audio URL is available in ayat.audio[qariId]
  // Ideally, the parent component handles the actual audio object to prevent multiple playing at once
  // But each item needs a visual state
  
  return (
    <div 
      id={`ayat-${ayat.nomorAyat}`}
      className={cn(
        "py-8 border-b border-neutral-100 scroll-mt-24 transition-colors duration-500",
        isPlaying ? "bg-primary-50/50 -mx-4 px-4 rounded-xl" : ""
      )}
    >
      <div className="flex flex-col md:flex-row gap-6 md:gap-8">
        {/* Actions & Number */}
        <div className="flex flex-row md:flex-col items-center justify-between md:justify-start gap-4 md:w-16 flex-shrink-0">
          <div className="relative flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-primary-100 text-primary-700 font-bold rounded-full group-hover:bg-primary-600 group-hover:text-white transition-colors">
            {ayat.nomorAyat}
             <svg className="absolute inset-0 w-full h-full text-primary-200" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 0L24.5 10.5L34 2L28.5 14L41 12L32.5 22L41 32L28.5 30L34 42L24.5 33.5L22 44L19.5 33.5L10 42L15.5 30L3 32L11.5 22L3 12L15.5 14L10 2L19.5 10.5L22 0Z" fill="currentColor" opacity="0.4"/>
            </svg>
          </div>

          <div className="flex flex-row md:flex-col gap-2">
            <Button
              variant="ghost"
              size="icon"
              className={cn("rounded-full", isPlaying ? "text-primary-600 bg-primary-100" : "text-neutral-400 hover:text-primary-600")}
              onClick={isPlaying ? onPause : onPlay}
              aria-label={isPlaying ? "Pause Ayat" : "Play Ayat"}
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              className="text-neutral-400 hover:text-gold-600 rounded-full"
              aria-label="Bookmark Ayat"
            >
              <Bookmark className="w-5 h-5" />
            </Button>

            <Button
               variant="ghost"
               size="icon"
               className="text-neutral-400 hover:text-primary-600 rounded-full"
               aria-label="Read Tafsir"
            >
               <BookOpen className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 space-y-6">
          {/* Arabic */}
          <div className="text-right w-full" dir="rtl">
            <p className={cn(
                "font-arabic text-3xl md:text-5xl leading-[2.5] text-neutral-800",
                isPlaying ? "text-primary-900" : ""
            )}>
              {ayat.teksArab}
            </p>
          </div>

          {/* Translation */}
          <div className="space-y-2">
            <p className="text-primary-700 font-medium text-lg leading-relaxed">
              {ayat.teksLatin}
            </p>
            <p className="text-neutral-600 leading-relaxed">
              {ayat.teksIndonesia}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
