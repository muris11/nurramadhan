import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'NurRamadhan - Jadwal Imsakiyah & Al-Quran',
    short_name: 'NurRamadhan',
    description: 'Aplikasi Ramadhan 2026 dengan Jadwal Imsakiyah dan Al-Quran Digital',
    start_url: '/',
    display: 'standalone',
    background_color: '#FFF9F0', // Cream-50
    theme_color: '#0D6B4F', // Primary-600
    icons: [
      {
        src: '/logo.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
