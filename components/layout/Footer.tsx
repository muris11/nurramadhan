import { IslamicPattern } from '@/components/decorative/IslamicPattern';
import { Logo } from '@/components/ui/Logo';
import Link from 'next/link';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-white pt-20 pb-10 border-t border-neutral-100 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-[0.03]">
        <IslamicPattern className="absolute -top-24 -left-24 w-96 h-96 text-primary-900" />
        <IslamicPattern className="absolute -bottom-24 -right-24 w-96 h-96 text-primary-900" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-6">
            <div className="inline-block">
                <Logo />
            </div>
            <p className="text-neutral-500 leading-relaxed max-w-sm">
              Teman ibadah digital Anda. Menyajikan Jadwal Imsakiyah, Jadwal Shalat, dan Al-Quran Digital dengan antarmuka yang indah dan nyaman.
            </p>
          </div>

          {/* Menu */}
          <div>
            <h4 className="font-bold text-primary-950 mb-6">Menu Utama</h4>
            <ul className="space-y-4">
              {[
                { name: 'Jadwal Imsakiyah', href: '/imsakiyah' },
                { name: 'Jadwal Shalat', href: '/jadwal-shalat' },
                { name: 'Al-Quran Digital', href: '/quran' },
                { name: 'Doa Harian', href: '/doa' },
                { name: 'Cari Ayat (AI)', href: '/cari' },
              ].map((link) => (
                 <li key={link.href}>
                   <Link href={link.href} className="text-neutral-500 hover:text-primary-600 hover:translate-x-1 inline-block transition-all">
                     {link.name}
                   </Link>
                 </li>
              ))}
            </ul>
          </div>

          {/* Social / Credits */}
          <div>
            <h4 className="font-bold text-primary-950 mb-6">Sumber Data</h4>
            <ul className="space-y-4 text-neutral-500">
              <li>
                <a href="https://equran.id" target="_blank" rel="noopener noreferrer" className="hover:text-primary-600 transition-colors">
                  EQuran.id API
                </a>
              </li>
              <li>
                <a href="https://kemenag.go.id" target="_blank" rel="noopener noreferrer" className="hover:text-primary-600 transition-colors">
                  Kemenag RI
                </a>
              </li>
              <li>
                <a href="https://quran.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary-600 transition-colors">
                  Quran.com API
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-neutral-400">
          <p>
            &copy; {currentYear} NurRamadhan. Dibuat untuk umat Islam.
          </p>

          <div className="flex items-center gap-1">
            <span>Development by</span>
            <a 
              href="https://rifqysaputra.my.id" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="font-medium text-primary-700 hover:text-primary-800 hover:underline transition-colors"
            >
              Rifqy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

