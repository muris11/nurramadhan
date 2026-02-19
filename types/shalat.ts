export interface ShalatSchedule {
  tanggal: string; // "Rabu, 11/02/2026"
  imsak: string;
  subuh: string;
  terbit: string;
  dhuha: string;
  dzuhur: string;
  ashar: string;
  maghrib: string;
  isya: string;
  date: string; // "2026-02-11"
}

export interface ShalatData {
  id: string | number;
  lokasi: string;
  daerah: string;
  koordinat?: {
    lat: number;
    lon: number;
    lintang: string;
    bujur: string;
  };
  jadwal: ShalatSchedule[];
}

export interface ApiResponse<T> {
  status: boolean;
  request: {
    path: string;
    year: string;
    month: string;
    date: string;
  };
  data: T;
}
