'use client';

import { cn } from '@/lib/utils';
import { Menu, Moon, Search, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { PrayerTimesWidget } from './PrayerTimesWidget';

const navItems = [
  { name: 'Beranda', href: '/' },
  { name: 'Jadwal Shalat', href: '/jadwal-shalat' },
  { name: 'Imsakiyah', href: '/imsakiyah' },
  { name: 'Al-Quran', href: '/quran' },
  { name: 'Doa', href: '/doa' },
  { name: 'Cari', href: '/cari' },
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/20 bg-cream-50/80 backdrop-blur-xl shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative w-9 h-9 flex items-center justify-center bg-gradient-to-br from-primary-600 to-primary-800 rounded-xl shadow-md group-hover:shadow-lg transition-all duration-300 group-hover:scale-105">
             <Moon className="w-5 h-5 text-gold-300 fill-gold-300" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-xl tracking-tight leading-none text-primary-900 group-hover:text-primary-700 transition-colors">
              NurRamadhan
            </span>
            <span className="text-[10px] uppercase tracking-widest text-gold-600 font-medium">Ramadhan 1447 H</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-full group',
                  isActive 
                    ? 'text-primary-700 bg-primary-50' 
                    : 'text-neutral-600 hover:text-primary-600 hover:bg-white/50'
                )}
              >
                {item.name === 'Cari' && (
                  <Search className="w-3 h-3 inline-block mr-1.5 -mt-0.5 opacity-70" />
                )}
                {item.name}
                {isActive && (
                  <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-gold-400 rounded-full"></span>
                )}
              </Link>
            );
          })}
          
          <div className="ml-2 pl-2 border-l border-neutral-200">
             <PrayerTimesWidget />
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex md:hidden items-center gap-4">
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="p-2 text-primary-900 hover:bg-primary-50 rounded-lg transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Dropdown */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-cream-50/95 backdrop-blur-xl border-b border-primary-100 shadow-xl animate-in slide-in-from-top-2">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  'px-4 py-3 rounded-xl text-sm font-medium transition-all flex items-center justify-between',
                  pathname === item.href 
                    ? 'bg-primary-50 text-primary-800' 
                    : 'text-neutral-600 hover:bg-white/50 hover:text-primary-600'
                )}
              >
                <div className="flex items-center gap-2">
                  {item.name === 'Cari' && <Search className="w-4 h-4" />}
                  {item.name}
                </div>
                {pathname === item.href && <div className="w-1.5 h-1.5 rounded-full bg-gold-500"></div>}
              </Link>
            ))}
            
            <div className="px-4 py-2 border-t border-neutral-100 mt-2">
                <PrayerTimesWidget />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
