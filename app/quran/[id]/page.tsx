import { SuratDetailView } from '@/components/quran/SuratDetailView';
import { getSurahNumberBySlug } from '@/data/quran-data';
import { getSuratDetail } from '@/lib/api/quran';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  let nomor = parseInt(id);

  if (isNaN(nomor)) {
    const found = getSurahNumberBySlug(id);
    if (!found) return { title: 'Surat Tidak Ditemukan' };
    nomor = found;
  }

  const surat = await getSuratDetail(nomor);

  if (!surat) {
    return {
      title: 'Surat Tidak Ditemukan',
    };
  }

  return {
    title: `Surat ${surat.namaLatin} | NurRamadhan`,
    description: `Baca Surat ${surat.namaLatin} (${surat.arti}) lengkap dengan terjemahan Bahasa Indonesia dan audio qari.`,
  };
}

// export async function generateStaticParams() {
//   return QURAN_META.map((surat) => ({
//     id: surat.slug,
//   }));
// }

export default async function SuratDetailPage({ params }: Props) {
  const { id } = await params;
  
  let nomor = parseInt(id);
  
  // If id is a slug (not a number), find the number
  if (isNaN(nomor)) {
    const found = getSurahNumberBySlug(id);
    if (!found) {
        notFound();
    }
    nomor = found;
  }

  const surat = await getSuratDetail(nomor);

  if (!surat) {
    notFound();
  }

  return <SuratDetailView surat={surat} />;
}
