import { Moon } from 'lucide-react';
import Link from 'next/link';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-3 group ${className}`}>
        <div className="relative w-10 h-10 flex items-center justify-center bg-gradient-to-br from-primary-600 to-primary-800 rounded-xl shadow-lg shadow-primary-900/20 group-hover:shadow-primary-900/40 transition-all duration-300 group-hover:scale-105">
            <Moon className="w-6 h-6 text-gold-300 fill-gold-300" />
            <div className="absolute inset-0 bg-white/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </div>
        <div className="flex flex-col">
            <span className="font-display font-bold text-xl tracking-tight leading-none text-primary-950 group-hover:text-primary-700 transition-colors">
                NurRamadhan
            </span>
            <span className="text-[10px] uppercase tracking-widest text-gold-600 font-bold mt-0.5">Ramadhan 1447 H</span>
        </div>
    </Link>
  );
}
