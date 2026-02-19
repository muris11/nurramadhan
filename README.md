# 🌙 NurRamadhan - Aplikasi Islam Terlengkap 2026

![NurRamadhan Banner](/public/og-image.svg)

**NurRamadhan** adalah platform web modern yang didedikasikan untuk menemani ibadah umat Islam, khususnya menyambut bulan suci Ramadhan 1447 H / 2026 M. Aplikasi ini mengintegrasikan teknologi web terkini untuk menyajikan informasi jadwal ibadah yang akurat, akses Al-Quran digital yang nyaman, dan kumpulan doa harian dalam satu antarmuka yang elegan, responsif, dan bebas iklan.

## ✨ Fitur Utama

### 1. 🕌 Jadwal Shalat & Imsakiyah Real-time
*   **Akurasi Tinggi**: Menggunakan data koordinat dan perhitungan resmi dari Kemenag RI.
*   **Deteksi Lokasi Otomatis**: Menyesuaikan jadwal berdasarkan lokasi pengguna (Kota/Kabupaten) di seluruh Indonesia.
*   **Countdown Waktu Shalat**: Penanda waktu menuju waktu shalat berikutnya.
*   **Jadwal Imsakiyah 1447 H**: Tabel jadwal imsakiyah sebulan penuh yang dapat dicetak atau disimpan.

### 2. 📖 Al-Quran Digital Interaktif
*   **Lengkap 30 Juz**: Tersedia seluruh surat dan ayat dengan teks Arab yang jelas (Font Amiri/Uthmani).
*   **Terjemahan Bahasa Indonesia**: Referensi terjemahan resmi Kemenag RI.
*   **Audio Murottal**: Pemutaran audio per ayat atau per surat oleh Qari ternama (Mishary Rashid Alafasy).
*   **Mode Baca (Reading Mode)**: Tampilan fokus tanpa gangguan untuk kenyamanan membaca.
*   **Bookmark Otomatis**: Menyimpan posisi bacaan terakhir secara otomatis di *local storage*.
*   **Tafsir**: Penjelasan mendalam untuk setiap ayat.

### 3. 🔍 Pencarian Cerdas (Smart Search)
*   **Pencarian Semantik**: Temukan ayat tidak hanya berdasarkan kata kunci, tapi juga topik (misal: "ketenangan", "hukum waris", "kisah nabi").
*   **Navigasi Cepat**: Loncat ke surat atau ayat tertentu dengan mudah.

### 4. 🤲 Kumpulan Doa
*   **Doa Harian**: Kumpulan doa untuk aktivitas sehari-hari (bangun tidur, makan, bepergian).
*   **Doa Khusus Ramadhan**: Niat puasa, doa berbuka, dan doa-doa shalat tarawih/witir.

### 5. 🎨 UI/UX Premium
*   **Modern & Bersih**: Desain minimalis dengan palet warna yang menenangkan (Deep Emerald & Gold).
*   **Fully Responsive**: Tampilan optimal di Ponsel, Tablet, dan Desktop.
*   **Fast Loading**: Dioptimalkan dengan Next.js untuk performa maksimal.

---

## 🛠️ Teknologi & Arsitektur

Proyek ini dibangun dengan *stack* teknologi modern untuk menjamin performa, skalabilitas, dan kemudahan pengembangan (DX).

| Komponen | Teknologi | Versi | Deskripsi |
| :--- | :--- | :--- | :--- |
| **Framework** | [Next.js](https://nextjs.org/) | 16.1.6 (Turbopack) | React Framework untuk Production (App Router). |
| **Language** | [TypeScript](https://www.typescriptlang.org/) | 5.x | Superset JavaScript dengan tipe data statis. |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) | 4.x | Utility-first CSS framework untuk styling cepat. |
| **UI Icons** | [Lucide React](https://lucide.dev/) | Latest | Koleksi icon SVG yang ringan dan konsisten. |
| **Animations** | [Framer Motion](https://www.framer.com/motion/) | Latest | Library animasi untuk interaksi UI yang halus. |
| **Fonts** | [Google Fonts](https://fonts.google.com/) | - | **Outfit** (Display), **Inter** (Body), **Amiri** (Arabic). |
| **API Client** | Native Fetch | - | Pengambilan data server-side dan client-side. |

### Sumber Data API (External)
Aplikasi ini bertindak sebagai *client* yang mengonsumsi data dari penyedia API publik terpercaya:
*   **Jadwal Shalat**: `api.myquran.com` (V2)
*   **Al-Quran & Imsakiyah**: `equran.id` (Kemenag RI Unofficial)

---

## 🚀 Panduan Instalasi & Pengembangan

Ikuti langkah ini untuk menjalankan proyek di mesin lokal Anda.

### Prasyarat
*   **Node.js**: Versi 18.17.0 biatas.
*   **Package Manager**: npm, yarn, atau pnpm.
*   **Git**: Untuk manajemen versi.

### Langkah Instalasi

1.  **Clone Repositori**
    ```bash
    git clone https://github.com/muris11/nurramadhan.git
    cd nurramadhan
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    # atau
    yarn install
    ```

3.  **Konfigurasi Environment (Opsional)**
    Buat file `.env.local` jika Anda ingin mengubah endpoint API default (biasanya tidak perlu untuk penggunaan standar).
    ```env
    NEXT_PUBLIC_API_URL=https://equran.id/api/v2
    ```

4.  **Jalankan Development Server**
    ```bash
    npm run dev
    ```
    Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

### Build untuk Production
Untuk membuat versi optimal aplikasi:
```bash
npm run build
npm start
```

---

## 📂 Struktur Direktori Proyek

Berikut adalah gambaran umum struktur kode untuk membantu Anda menavigasi proyek:

```bash
nurramadhan/
├── app/                        # Next.js App Router
│   ├── api/                    # API Route Interceptors (Proxy)
│   ├── cari/                   # Halaman Pencarian
│   ├── doa/                    # Halaman Doa
│   ├── imsakiyah/              # Halaman Jadwal Imsakiyah
│   ├── jadwal-shalat/          # Halaman Jadwal Shalat
│   ├── quran/                  # Halaman Baca Al-Quran
│   │   ├── [id]/               # Halaman Detail Surat
│   ├── favicon.ico             # Favicon
│   ├── globals.css             # Konfigurasi Tailwind & Global CSS
│   ├── icon.tsx                # Generator Dynamic Favicon
│   ├── layout.tsx              # Root Layout (Navbar & Footer Global)
│   ├── page.tsx                # Homepage
│   ├── robots.ts               # SEO: Robots.txt
│   └── sitemap.ts              # SEO: Sitemap.xml
├── components/                 # Komponen UI Reusable
│   ├── cari/                   # Komponen spesifik halaman Cari
│   ├── home/                   # Komponen spesifik Homepage (Hero, Jadwal Hari Ini)
│   ├── imsakiyah/              # Komponen Tabel & Filter Imsakiyah
│   ├── layout/                 # Komponen Layout (Navbar, Footer, Sidebar)
│   ├── quran/                  # Komponen List Surat & Detail Ayat
│   ├── shalat/                 # Komponen Widget & Tabel Shalat
│   └── ui/                     # Komponen Dasar (Button, Card, Input, Modal)
├── lib/                        # Logic & Utilities
│   ├── api/                    # Fungsi Fetcher ke API Eksternal
│   └── utils.ts                # Helper Functions (cn, format date, dll)
├── public/                     # Aset Statis (Images, Vectors)
├── types/                      # Definisi Tipe TypeScript (Interfaces)
├── next.config.ts              # Konfigurasi Next.js
├── tailwind.config.ts          # Konfigurasi Tailwind
└── package.json                # Dependencies & Scripts
```

---

## 🗺️ Roadmap Pengembangan

Rencana fitur yang akan dikembangkan di masa mendatang:

- [ ] **Dark Mode Support**: Tema gelap penuh untuk kenyamanan membaca di malam hari.
- [ ] **Notifikasi Adzan**: Pengingat waktu shalat berbasis browser notification.
- [ ] **Kompas Kiblat**: Penunjuk arah kiblat menggunakan sensor perangkat.
- [ ] **Login Akun**: Simpan bookmark dan riwayat bacaan di cloud.
- [ ] **Tafsir Per Kata**: Analisis mendalam arti per kata dalam ayat.

---

## 🤝 Kontribusi

Kami sangat terbuka untuk kontribusi! Jika Anda ingin membantu mengembangkan aplikasi ini:

1.  **Fork** repositori ini.
2.  Buat **Branch** baru (`git checkout -b fitur-baru`).
3.  **Commit** perubahan Anda (`git commit -m 'Menambahkan fitur XYZ'`).
4.  **Push** ke branch (`git push origin fitur-baru`).
5.  Buat **Pull Request** di GitHub.

---

## � Lisensi

Proyek ini didistribusikan di bawah **MIT License**. Bebas digunakan, dimodifikasi, dan disebarluaskan untuk tujuan pembelajaran maupun komersial, dengan tetap menyertakan kredit kepada pengembang asli.

---

<p align="center">
  Dibuat dengan ❤️ dan ☕ oleh <a href="https://rifqysaputra.my.id" target="_blank"><b>Rifqy</b></a>
  <br>
  <i>"Sebaik-baik manusia adalah yang paling bermanfaat bagi manusia lainnya."</i>
</p>
