import { JadwalShalatClientView } from '@/components/shalat/JadwalShalatClientView';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Jadwal Shalat Lengkap | NurRamadhan',
  description: 'Jadwal shalat hari ini untuk seluruh kota dan kabupaten di Indonesia. Akurat dan mudah digunakan.',
};

export default function JadwalShalatPage() {
  return <JadwalShalatClientView />;
}
