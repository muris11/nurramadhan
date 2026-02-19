import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { getTafsir } from '@/lib/api/quran';
import { ArrowLeft, BookOpen } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface PageProps {
  params: Promise<{ nomor: string }>;
}

export default async function TafsirPage({ params }: PageProps) {
  const resolvedParams = await params;
  const nomor = parseInt(resolvedParams.nomor);
  
  if (isNaN(nomor)) {
    notFound();
  }

  const tafsir = await getTafsir(nomor);

  if (!tafsir) {
    notFound();
  }

  return (
    <div className="min-h-screen py-8 pb-24">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="flex items-center justify-between mb-8">
          <Link href={`/quran/${nomor}`}>
            <Button variant="ghost" className="pl-0 hover:pl-2 transition-all">
              <ArrowLeft className="mr-2 w-4 h-4" />
              Kembali ke Surat
            </Button>
          </Link>
        </div>

        <Card glass className="p-8 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-full bg-gold-400/20 flex items-center justify-center text-gold-400">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Tafsir {tafsir.namaLatin}</h1>
              <p className="text-white/60">Sumber: Kemenag RI</p>
            </div>
          </div>
          
          <div className="prose prose-invert max-w-none prose-p:leading-relaxed prose-lg">
             <div dangerouslySetInnerHTML={{ __html: tafsir.deskripsi }} />
          </div>
        </Card>

        <div className="space-y-6">
          {tafsir.ayat.map((t) => (
            <Card key={t.ayat} className="p-6 bg-night-400/50 border-white/5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-primary-500/20 flex items-center justify-center text-primary-400 text-sm font-bold">
                  {t.ayat}
                </div>
                <h3 className="font-bold text-white">Ayat {t.ayat}</h3>
              </div>
              <p className="text-white/80 leading-relaxed text-lg">
                {t.teks}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
