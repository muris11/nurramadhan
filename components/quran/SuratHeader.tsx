import { IslamicPattern } from '@/components/decorative/IslamicPattern';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SuratDetail } from '@/types/quran';
import { Pause, Play } from 'lucide-react';

interface SuratHeaderProps {
  surat: SuratDetail;
  onPlay?: () => void;
  isPlaying?: boolean;
  onToggleReadingMode?: () => void;
  isReadingMode?: boolean;
  onBookmark?: () => void;
  isBookmarked?: boolean;
}

export function SuratHeader({ 
  surat, 
  onPlay, 
  isPlaying, 
  onToggleReadingMode, 
  isReadingMode,
  onBookmark,
  isBookmarked
}: SuratHeaderProps) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-900 to-primary-800 text-white p-8 md:p-12 mb-8 shadow-xl">
      {/* Decorative patterns */}
      <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
        <IslamicPattern className="w-64 h-64 translate-x-1/3 -translate-y-1/3 text-white" />
      </div>
      <div className="absolute bottom-0 left-0 opacity-10 pointer-events-none">
        <IslamicPattern className="w-64 h-64 -translate-x-1/3 translate-y-1/3 rotate-90 text-white" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Top Controls */}
        <div className="absolute top-0 right-0 flex gap-2">
            <Button 
                variant="ghost" 
                size="sm" 
                onClick={onBookmark}
                className="text-white/70 hover:text-white hover:bg-white/10 rounded-full"
                title="Tandai Terakhir Dibaca"
            >
                <div className="relative">
                     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill={isBookmarked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bookmark"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>
                </div>
            </Button>
            <Button 
                variant="ghost" 
                size="sm" 
                onClick={onToggleReadingMode}
                className={`text-white/70 hover:text-white hover:bg-white/10 rounded-full ${isReadingMode ? 'bg-white/20 text-white' : ''}`}
                title="Mode Baca (Fokus)"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-book-open"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
            </Button>
        </div>

        <div className="mb-4">
           <Badge className="border-white/30 text-white bg-white/10 backdrop-blur-sm px-4 py-1">
             Surat ke-{surat.nomor} • {surat.tempatTurun} • {surat.jumlahAyat} Ayat
           </Badge>
        </div>

        <h1 className="font-display font-bold text-4xl md:text-6xl mb-2 text-gold-300">
          {surat.namaLatin}
        </h1>
        <p className="text-xl md:text-2xl text-white/80 font-light mb-6">
          {surat.arti}
        </p>

        {onPlay && (
          <Button 
            onClick={onPlay}
            className="mb-8 bg-gold-400 hover:bg-gold-500 text-primary-900 font-bold px-8 py-6 rounded-full shadow-lg hover:shadow-gold-400/20 transition-all transform hover:-translate-y-1"
          >
            {isPlaying ? (
              <>
                <Pause className="w-5 h-5 mr-2" fill="currentColor" /> Jeda Audio
              </>
            ) : (
              <>
                <Play className="w-5 h-5 mr-2" fill="currentColor" /> Putar Full Surat
              </>
            )}
          </Button>
        )}

        <div className="w-full max-w-xs h-px bg-gradient-to-r from-transparent via-white/30 to-transparent mb-8"></div>

        <div className="font-arabic text-4xl md:text-5xl mb-4 leading-loose text-white">
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </div>
      </div>
    </div>
  );
}
