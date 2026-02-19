import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { getDoaDetail } from '@/lib/api/doa_fixed';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const doa = await getDoaDetail(id);

  if (!doa) {
    return {
      title: 'Doa Tidak Ditemukan',
    };
  }

  return {
    title: `${doa.judul} | Doa Harian Ramadhan`,
    description: `Bacaan doa ${doa.judul} lengkap dengan arab, latin, dan terjemahan.`,
  };
}

export default async function DoaDetail({ params }: Props) {
  const { id } = await params;
  const doa = await getDoaDetail(id);

  if (!doa) notFound();

  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="max-w-3xl mx-auto">
        <Link href="/doa">
          <Button variant="ghost" className="pl-0 mb-6 text-neutral-500 hover:text-primary-600">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Kembali ke Daftar Doa
          </Button>
        </Link>
      
        <Card className="bg-white p-8 md:p-12 shadow-xl border-t-4 border-primary-500 relative overflow-hidden">
          {/* Background Decoration */}
          <div className="absolute top-0 right-0 p-8 opacity-5 font-amiri text-9xl text-primary-500 pointer-events-none select-none">
            {doa.arab.charAt(0)}
          </div>

          <div className="flex justify-between items-start gap-4 mb-8 relative z-10">
             <div>
                <span className="inline-block px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
                  {doa.tag || 'Harian'}
                </span>
                <h1 className="font-display font-bold text-3xl md:text-4xl text-primary-900 leading-tight">
                  {doa.judul}
                </h1>
                <p className="text-neutral-500 mt-2 text-sm">Sumber: {doa.source}</p>
             </div>
             
             {/* Share Button (Client Component ideally, simplified here) */}
             <div className="hidden md:block">
               {/* Could add share logic here */}
             </div>
          </div>

          <div className="space-y-8 relative z-10">
             <div className="text-right">
                <p className="font-amiri text-4xl md:text-5xl leading-loose text-primary-950" dir="rtl">
                   {doa.arab}
                </p>
             </div>
             
             <div className="space-y-4">
                <div>
                   <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2">Transliterasi</h3>
                   <p className="text-lg text-primary-800 italic font-medium leading-relaxed">
                      {doa.latin}
                   </p>
                </div>
                
                <div className="pt-4 border-t border-dashed border-neutral-200">
                   <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2">Terjemahan</h3>
                   <p className="text-lg text-neutral-700 leading-relaxed">
                      {doa.terjemah}
                   </p>
                </div>
             </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
