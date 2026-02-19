'use client';

import { Button } from '@/components/ui/Button';
import { isBookmarked, removeBookmark, saveBookmark } from '@/lib/storage';
import { cn } from '@/lib/utils';
import { Ayat } from '@/types/quran';
import { Bookmark, BookmarkCheck, Pause, Play } from 'lucide-react';
import { useState } from 'react';

interface AyatDisplayProps {
  ayat: Ayat;
  suratNomor: number;
  suratNama: string;
  qariId: string;
  isPlaying: boolean;
  onPlay: (audioUrl: string) => void;
  onStop: () => void;
}

export function AyatDisplay({ 
  ayat, 
  suratNomor, 
  suratNama, 
  qariId, 
  isPlaying, 
  onPlay, 
  onStop 
}: AyatDisplayProps) {
  const [bookmarked, setBookmarked] = useState(isBookmarked(suratNomor, ayat.nomorAyat));

  const toggleBookmark = () => {
    if (bookmarked) {
      removeBookmark(suratNomor, ayat.nomorAyat);
      setBookmarked(false);
    } else {
      saveBookmark({
        suratNomor,
        ayatNomor: ayat.nomorAyat,
        teksArab: ayat.teksArab,
      });
      setBookmarked(true);
    }
  };

  const audioUrl = ayat.audio[qariId];

  return (
    <div className={cn(
      "py-8 border-b border-white/5 transition-colors duration-500",
      isPlaying ? "bg-white/5 -mx-4 px-4 rounded-xl" : ""
    )}>
      {/* Arabic Text */}
      <div className="flex justify-end mb-6">
        <div className="flex items-start gap-4">
          <p className="font-arabic text-3xl md:text-4xl lg:text-5xl leading-[2.5] text-right text-white" dir="rtl">
            {ayat.teksArab}
          </p>
          <div className="flex-shrink-0 w-10 h-10 rounded-full border border-gold-400/30 flex items-center justify-center bg-gold-400/10 text-gold-400 font-display font-medium text-sm">
            {ayat.nomorAyat}
          </div>
        </div>
      </div>

      {/* Translation & Latin */}
      <div className="space-y-3 pl-0 md:pl-4 md:border-l-2 md:border-white/10">
        <p className="text-gold-400 text-sm md:text-base font-medium tracking-wide">
          {ayat.teksLatin}
        </p>
        <p className="text-white/80 leading-relaxed text-sm md:text-base">
          {ayat.teksIndonesia}
        </p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 mt-6">
        <Button 
          variant="ghost" 
          size="sm" 
          className={cn("h-8 px-3 rounded-full text-xs", isPlaying ? "text-primary-400 bg-primary-500/10" : "text-white/40 hover:text-white")}
          onClick={() => isPlaying ? onStop() : onPlay(audioUrl)}
        >
          {isPlaying ? <Pause className="w-3 h-3 mr-2" /> : <Play className="w-3 h-3 mr-2" />}
          {isPlaying ? 'Berhenti' : 'Putar Audio'}
        </Button>

        <Button 
          variant="ghost" 
          size="sm" 
          className={cn("h-8 px-3 rounded-full text-xs", bookmarked ? "text-gold-400" : "text-white/40 hover:text-white")}
          onClick={toggleBookmark}
        >
          {bookmarked ? <BookmarkCheck className="w-3 h-3 mr-2" /> : <Bookmark className="w-3 h-3 mr-2" />}
          {bookmarked ? 'Tersimpan' : 'Simpan'}
        </Button>
      </div>
    </div>
  );
}
