'use client';

import { motion } from 'framer-motion';
import { BookOpen, Calendar, Heart, Search, Smartphone } from 'lucide-react';

const features = [
  {
    icon: Calendar,
    title: 'Jadwal Imsakiyah',
    description: 'Jadwal lengkap 30 hari untuk seluruh kota di Indonesia dengan deteksi lokasi otomatis.',
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-100',
  },
  {
    icon: BookOpen,
    title: 'Al-Quran Digital',
    description: 'Baca Al-Quran dengan audio qari pilihan, terjemahan, dan tafsir lengkap.',
    color: 'text-gold-600',
    bg: 'bg-gold-50',
    border: 'border-gold-100',
  },
  {
    icon: Heart,
    title: 'Kumpulan Doa',
    description: 'Koleksi doa harian, doa sholat, dan dzikir lengkap untuk menemani ibadah Anda.',
    color: 'text-rose-600',
    bg: 'bg-rose-50',
    border: 'border-rose-100',
  },
  {
    icon: Search,
    title: 'Pencarian AI',
    description: 'Cari ayat Al-Quran menggunakan bahasa sehari-hari dengan teknologi AI Vector Search.',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-100',
  },
  {
    icon: Smartphone,
    title: 'Akses Offline',
    description: 'Simpan jadwal dan surat favorit Anda untuk akses mudah tanpa koneksi internet.',
    color: 'text-purple-600',
    bg: 'bg-purple-50',
    border: 'border-purple-100',
  },
];

export function FeaturesSection() {
  return (
    <section className="py-24 relative z-10 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-primary-900 mb-4">Fitur Unggulan</h2>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            Nikmati berbagai fitur islami modern yang didesain untuk menyempurnakan ibadah Ramadhan Anda tahun ini.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`p-8 rounded-3xl border border-neutral-100 bg-white shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group`}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${feature.bg} group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className={`w-7 h-7 ${feature.color}`} />
              </div>
              <h3 className="text-xl font-bold text-primary-900 mb-3 group-hover:text-primary-600 transition-colors">{feature.title}</h3>
              <p className="text-neutral-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
