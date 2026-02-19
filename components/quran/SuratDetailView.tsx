'use client';

import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { SuratDetail } from '@/types/quran';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { AyatItem } from './AyatItem';
import { QariSelector } from './QariSelector';
import { SuratHeader } from './SuratHeader';

import { useRouter } from 'next/navigation';
import { StickyAudioPlayer } from './StickyAudioPlayer';

interface SuratDetailViewProps {
  surat: SuratDetail;
}

export function SuratDetailView({ surat }: SuratDetailViewProps) {
  const router = useRouter();
  const [selectedQari, setSelectedQari] = useState('05'); // Default to Misyari
  const [currentAyatNomor, setCurrentAyatNomor] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isFullSurahMode, setIsFullSurahMode] = useState(false);
  const [isReadingMode, setIsReadingMode] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  useEffect(() => {
    const lastRead = localStorage.getItem('last-read-surah');
    if (lastRead === surat.nomor.toString()) {
        setIsBookmarked(true);
    }
  }, [surat.nomor]);

  // ... (Swipe Logic) ...

  // Audio Logic
  useEffect(() => {
    if (!audioRef.current) audioRef.current = new Audio();
    
    // Auto-play next (only for per-ayat mode)
    audioRef.current.onended = () => {
      if (isFullSurahMode) {
        setIsPlaying(false);
        setIsFullSurahMode(false);
      } else if (currentAyatNomor !== null && currentAyatNomor < surat.jumlahAyat) {
        setCurrentAyatNomor(prev => (prev ? prev + 1 : null));
        setIsPlaying(true);
      } else {
        setIsPlaying(false);
        setCurrentAyatNomor(null);
      }
    };
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [surat.jumlahAyat, isFullSurahMode]);

  // Sync Audio State
  useEffect(() => {
     if (!audioRef.current) return;
     
     if (isFullSurahMode) {
        // Play Full Surah
        if (surat.audioFull) {
            const audioUrl = surat.audioFull[selectedQari] || surat.audioFull['05'] || Object.values(surat.audioFull)[0];
            if (audioUrl) {
                if (!audioRef.current.src.includes(audioUrl)) {
                   audioRef.current.src = audioUrl;
                   if (isPlaying) audioRef.current.play().catch(e => console.error(e));
                } else {
                   if (isPlaying) audioRef.current.play().catch(e => console.error(e));
                   else audioRef.current.pause();
                }
            }
        }
     } else if (currentAyatNomor !== null) {
       // Play Per Ayat
       const ayat = surat.ayat.find(a => a.nomorAyat === currentAyatNomor);
       if (ayat) {
         const audioUrl = ayat.audio[selectedQari];
         if (!audioRef.current.src.includes(audioUrl)) {
           audioRef.current.src = audioUrl;
           if (isPlaying) audioRef.current.play().catch(e => console.error(e));
         } else {
           if (isPlaying) audioRef.current.play().catch(e => console.error(e));
           else audioRef.current.pause();
         }

          // Auto-scroll
          const element = document.getElementById(`ayat-${currentAyatNomor}`);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
       }
     } else {
       audioRef.current.pause();
     }
  }, [currentAyatNomor, isPlaying, selectedQari, surat.ayat, isFullSurahMode, surat.audioFull]);


  const handlePlayAyat = (nomorAyat: number) => {
    setIsFullSurahMode(false);
    if (currentAyatNomor === nomorAyat) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentAyatNomor(nomorAyat);
      setIsPlaying(true);
    }
  };

  const handlePauseAyat = () => setIsPlaying(false);

  const handlePlayAll = () => {
    // This is "Play Full Surah" button now
    if (isFullSurahMode && isPlaying) {
        setIsPlaying(false);
    } else {
        setIsFullSurahMode(true);
        setCurrentAyatNomor(null); // Reset ayat highlights
        setIsPlaying(true);
    }
  };

  // Swipe Logic
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const minSwipeDistance = 50;

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
    touchEndX.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    
    const distance = touchStartX.current - touchEndX.current;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe && surat.suratSelanjutnya) {
        router.push(`/quran/${surat.suratSelanjutnya.nomor}`);
    } 

    if (isRightSwipe && surat.suratSebelumnya) {
        router.push(`/quran/${surat.suratSebelumnya.nomor}`);
    }
  };

  const handleNextAyat = () => {
    if (isFullSurahMode) return; // Disabled in full mode
    if (currentAyatNomor && currentAyatNomor < surat.jumlahAyat) {
      setCurrentAyatNomor(currentAyatNomor + 1);
    }
  };
  
  const handlePrevAyat = () => {
    if (isFullSurahMode) return; // Disabled in full mode
    if (currentAyatNomor && currentAyatNomor > 1) {
      setCurrentAyatNomor(currentAyatNomor - 1);
    }
  };

  return (
    <div 
      className={cn(
        "container mx-auto px-4 py-8 min-h-screen transition-all duration-500 ease-in-out",
        isReadingMode ? "max-w-3xl pt-20" : ""
      )}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Navigation & Controls */}
      {!isReadingMode && (
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 animate-in fade-in slide-in-from-top-4 duration-500">
          <Link href="/quran">
            <Button variant="ghost" className="pl-0 hover:pl-2 transition-all">
              <ArrowLeft className="w-4 h-4 mr-2" /> Kembali ke Daftar Surat
            </Button>
          </Link>
          <div className="flex items-center gap-4 bg-white p-2 rounded-xl border border-neutral-100 shadow-sm">
             <QariSelector selectedQari={selectedQari} onQariChange={setSelectedQari} />
          </div>
        </div>
      )}

      <div className="mb-6 text-center text-xs text-neutral-400 md:hidden animate-pulse">
        Geser kiri/kanan untuk ganti surat
      </div>

      <SuratHeader 
        surat={surat} 
        onPlay={handlePlayAll}
        isPlaying={isPlaying && isFullSurahMode}
        isReadingMode={isReadingMode}
        onToggleReadingMode={() => setIsReadingMode(!isReadingMode)}
        isBookmarked={isBookmarked}
        onBookmark={() => {
            const newState = !isBookmarked;
            setIsBookmarked(newState);
            if (newState) {
                localStorage.setItem('last-read-surah', surat.nomor.toString());
                // Optional: Show toast
            } else {
                localStorage.removeItem('last-read-surah');
            }
        }}
      />

      <div className="space-y-0 bg-white rounded-3xl shadow-sm border border-neutral-100 overflow-hidden mb-32">
        {surat.ayat.map((ayat) => (
          <div 
             id={`ayat-${ayat.nomorAyat}`}
             key={ayat.nomorAyat} 
             className={`px-6 md:px-10 py-6 transition-all duration-500 border-b border-neutral-50 last:border-0 ${currentAyatNomor === ayat.nomorAyat ? 'bg-primary-50/50' : 'bg-white hover:bg-neutral-50/30'}`}
          >
            <AyatItem 
              ayat={ayat} 
              qariId={selectedQari}
              isPlaying={currentAyatNomor === ayat.nomorAyat && isPlaying}
              onPlay={() => handlePlayAyat(ayat.nomorAyat)}
              onPause={handlePauseAyat}
            />
          </div>
        ))}
      </div>

      <StickyAudioPlayer
        isVisible={isPlaying || currentAyatNomor !== null}
        isPlaying={isPlaying}
        suratName={surat.namaLatin}
        ayatNomor={currentAyatNomor || 1}
        isFullSurah={isFullSurahMode}
        onPlayPause={() => setIsPlaying(!isPlaying)}
        onNext={handleNextAyat}
        onPrev={handlePrevAyat}
        onClose={() => {
           setIsPlaying(false);
           setCurrentAyatNomor(null);
           setIsFullSurahMode(false);
        }}
      />

      {/* Footer Navigation */}
      <div className="flex justify-between items-center mt-12 pt-8 border-t border-neutral-200 pb-24">
        {surat.suratSebelumnya ? (
          <Link href={`/quran/${surat.suratSebelumnya.nomor}`}>
            <Button variant="outline" className="border-primary-100 text-primary-700 hover:bg-primary-50">
              <ArrowLeft className="w-4 h-4 mr-2" />
              <div className="text-left hidden md:block">
                <span className="text-xs text-neutral-400 block">Sebelumnya</span>
                {surat.suratSebelumnya.namaLatin}
              </div>
              <span className="md:hidden">Sebelumnya</span>
            </Button>
          </Link>
        ) : <div></div>}

        {surat.suratSelanjutnya ? (
          <Link href={`/quran/${surat.suratSelanjutnya.nomor}`}>
            <Button variant="outline" className="border-primary-100 text-primary-700 hover:bg-primary-50">
              <div className="text-right hidden md:block">
                <span className="text-xs text-neutral-400 block">Selanjutnya</span>
                {surat.suratSelanjutnya.namaLatin}
              </div>
              <span className="md:hidden">Selanjutnya</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        ) : <div></div>}
      </div>
    </div>
  );
}
