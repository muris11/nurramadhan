'use client';

import { AyatDisplay } from '@/components/quran/AyatDisplay';
import { QariSelector } from '@/components/quran/QariSelector';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { SuratDetail } from '@/types/quran';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

interface QuranDetailProps {
  surat: SuratDetail;
}

export function QuranDetail({ surat }: QuranDetailProps) {
  const [qariId, setQariId] = useState('01'); // Default Abdullah Al-Juhany
  const [playingAyat, setPlayingAyat] = useState<number | null>(null);
  const [audioInstance, setAudioInstance] = useState<HTMLAudioElement | null>(null);

  const handlePlay = (ayatNomor: number, audioUrl: string) => {
    // Stop current audio if playing
    if (audioInstance) {
      audioInstance.pause();
    }

    const audio = new Audio(audioUrl);
    
    audio.onended = () => {
      setPlayingAyat(null);
      // Logic for auto-play next ayat could go here
    };

    audio.play();
    setAudioInstance(audio);
    setPlayingAyat(ayatNomor);
  };

  const handleStop = () => {
    if (audioInstance) {
      audioInstance.pause();
      setPlayingAyat(null);
      setAudioInstance(null);
    }
  };

  return (
    <div className="min-h-screen py-8 pb-24">
      <div className="container mx-auto px-4">
        {/* Header Navigation */}
        <div className="flex items-center justify-between mb-8">
          <Link href="/quran">
            <Button variant="ghost" className="pl-0 hover:pl-2 transition-all">
              <ArrowLeft className="mr-2 w-4 h-4" />
              Kembali ke Daftar Surat
            </Button>
          </Link>
          <QariSelector value={qariId} onChange={setQariId} />
        </div>

        {/* Header Card */}
        <Card glass className="p-8 text-center mb-10 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold-400 to-transparent opacity-50"></div>
          
          <h1 className="font-display font-bold text-4xl text-white mb-2">{surat.namaLatin}</h1>
          <p className="font-arabic text-3xl text-gold-400 mb-4">{surat.nama}</p>
          
          <div className="flex items-center justify-center gap-4 text-white/60 text-sm uppercase tracking-widest">
            <span>{surat.arti}</span>
            <span>•</span>
            <span>{surat.jumlahAyat} Ayat</span>
            <span>•</span>
            <span>{surat.tempatTurun}</span>
          </div>

          {/* Bismillah (except At-Taubah) */}
          {surat.nomor !== 9 && (
            <div className="mt-8 pt-8 border-t border-white/10">
              <p className="font-arabic text-3xl text-white/90">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>
            </div>
          )}
        </Card>

        {/* Ayat List */}
        <div className="max-w-4xl mx-auto">
          {surat.ayat.map((ayat) => (
            <AyatDisplay
              key={ayat.nomorAyat}
              ayat={ayat}
              suratNomor={surat.nomor}
              suratNama={surat.namaLatin}
              qariId={qariId}
              isPlaying={playingAyat === ayat.nomorAyat}
              onPlay={(url) => handlePlay(ayat.nomorAyat, url)}
              onStop={handleStop}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
