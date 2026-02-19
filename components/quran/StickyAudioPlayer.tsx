'use client';

import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface StickyAudioPlayerProps {
  isVisible: boolean;
  isPlaying: boolean;
  suratName: string;
  ayatNomor: number;
  isFullSurah?: boolean;
  onPlayPause: () => void;
  onNext: () => void;
  onPrev: () => void;
  onClose: () => void;
}

export function StickyAudioPlayer({
  isVisible,
  isPlaying,
  suratName,
  ayatNomor,
  isFullSurah = false,
  onPlayPause,
  onNext,
  onPrev,
  onClose,
}: StickyAudioPlayerProps) {
  const [show, setShow] = useState(isVisible);

  useEffect(() => {
    if (isVisible) setShow(true);
  }, [isVisible]);

  if (!show) return null;

  return (
    <div 
      className={cn(
        "fixed bottom-20 md:bottom-6 left-4 right-4 z-40 transition-all duration-500 transform",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-32 opacity-0"
      )}
    >
      <div className="bg-white/90 backdrop-blur-xl border border-primary-100 shadow-2xl rounded-2xl p-4 flex items-center justify-between max-w-2xl mx-auto">
        
        {/* Info */}
        <div className="flex flex-col mr-4">
          <span className="text-[10px] text-neutral-500 uppercase tracking-wider font-medium">Sedang Memutar</span>
          <div className="flex items-baseline gap-1">
            <span className="font-bold text-primary-900 line-clamp-1">{suratName}</span>
            <span className="text-xs text-primary-600 font-medium whitespace-nowrap">
              {isFullSurah ? 'Full Surah' : `Ayat ${ayatNomor}`}
            </span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2 md:gap-4">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onPrev}
            disabled={isFullSurah}
            className="hidden md:flex h-8 w-8 p-0 rounded-full hover:bg-primary-50 text-neutral-500 disabled:opacity-30"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>

          <Button 
            onClick={onPlayPause}
            className={cn(
              "h-10 w-10 rounded-full shadow-lg flex items-center justify-center transition-all active:scale-95",
              isPlaying ? "bg-amber-500 hover:bg-amber-600" : "bg-primary-600 hover:bg-primary-700"
            )}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 text-white" />
            ) : (
              <Play className="w-5 h-5 text-white ml-0.5" />
            )}
          </Button>

          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onNext}
            disabled={isFullSurah}
            className="h-8 w-8 p-0 rounded-full hover:bg-primary-50 text-neutral-500 disabled:opacity-30"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
          
          <div className="w-px h-8 bg-neutral-200 mx-1 hidden md:block"></div>

          <Button 
             variant="ghost" 
             size="sm"
             onClick={onClose}
             className="h-8 w-8 p-0 text-neutral-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
