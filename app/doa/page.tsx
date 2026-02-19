import { DoaList } from '@/components/doa/DoaListFixed';
import { getAllDoa } from '@/lib/api/doa_fixed';

export const metadata = {
  title: 'Kumpulan Doa Harian | NurRamadhan',
  description: 'Kumpulan doa harian lengkap dengan bahasa Arab, Latin, dan Terjemahan.',
};

export default async function DoaPage() {
  const doas = await getAllDoa();

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="font-display font-bold text-4xl md:text-5xl text-primary-900 mb-4">
          Kumpulan Doa Harian
        </h1>
        <p className="text-neutral-600 max-w-2xl mx-auto text-lg">
          Temukan doa-doa pilihan untuk menemani aktivitas dan ibadah Anda sehari-hari.
        </p>
      </div>

      <DoaList initialData={doas} />
    </div>
  );
}
