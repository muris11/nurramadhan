import { ApiResponse, Surat, SuratDetail, Tafsir } from '@/types/quran';

const BASE_URL = 'https://equran.id/api/v2';

export async function getAllSurat(): Promise<Surat[]> {
  try {
    const res = await fetch(`${BASE_URL}/surat`, { next: { revalidate: 86400 } });
    if (!res.ok) throw new Error('Failed to fetch surat list');
    const data: ApiResponse<Surat[]> = await res.json();
    return data.data;
  } catch (error) {
    console.error('Error fetching surat list:', error);
    return [];
  }
}

export async function getSuratDetail(nomor: number): Promise<SuratDetail | null> {
  try {
    const res = await fetch(`${BASE_URL}/surat/${nomor}`, { next: { revalidate: 86400 } });
    if (!res.ok) throw new Error('Failed to fetch surat detail');
    const data: ApiResponse<SuratDetail> = await res.json();
    return data.data;
  } catch (error) {
    console.error('Error fetching surat detail:', error);
    return null;
  }
}

export async function getTafsir(nomor: number): Promise<Tafsir | null> {
  try {
    const res = await fetch(`${BASE_URL}/tafsir/${nomor}`, { next: { revalidate: 86400 } });
    if (!res.ok) throw new Error('Failed to fetch tafsir');
    const data: ApiResponse<Tafsir> = await res.json();
    return data.data;
  } catch (error) {
    console.error('Error fetching tafsir:', error);
    return null;
  }
}
