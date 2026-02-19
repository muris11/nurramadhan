export interface Surat {
  nomor: number;
  nama: string;        // Arabic name
  namaLatin: string;   // Latin name
  jumlahAyat: number;
  tempatTurun: string;
  arti: string;        // Indonesian meaning
  deskripsi: string;
  audioFull: Record<string, string>;  // 6 qari
}

export interface Ayat {
  nomorAyat: number;
  teksArab: string;
  teksLatin: string;
  teksIndonesia: string;
  audio: Record<string, string>;  // 6 qari per ayat
}

export interface SuratDetail extends Surat {
  ayat: Ayat[];
  suratSelanjutnya: { nomor: number; nama: string; namaLatin: string; jumlahAyat: number } | false;
  suratSebelumnya: { nomor: number; nama: string; namaLatin: string; jumlahAyat: number } | false;
}

export interface Tafsir {
  nomor: number;
  nama: string;
  namaLatin: string;
  jumlahAyat: number;
  tempatTurun: string;
  arti: string;
  deskripsi: string;
  ayat: { ayat: number; teks: string }[];
}
