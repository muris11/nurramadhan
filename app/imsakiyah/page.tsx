import { ImsakiyahClientView } from '@/components/imsakiyah/ImsakiyahClientView';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Jadwal Imsakiyah Ramadhan 1447 H | NurRamadhan',
  description: 'Jadwal Imsakiyah dan Buka Puasa Ramadhan 1447 H / 2026 M untuk seluruh wilayah Indonesia.',
};

export default function ImsakiyahPage() {
  return <ImsakiyahClientView />;
}
