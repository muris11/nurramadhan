import { ApiResponse, ImsakiyahData } from '@/types/imsakiyah';

const BASE_URL = process.env.NEXT_PUBLIC_EQURAN_API_URL || 'https://equran.id/api/v2';

export async function getProvinsi(): Promise<string[]> {
  try {
    const res = await fetch(`${BASE_URL}/imsakiyah/provinsi`);
    if (!res.ok) throw new Error('Failed to fetch provinces');
    const data: ApiResponse<string[]> = await res.json();
    return data.data;
  } catch (error) {
    console.error('Error fetching provinces:', error);
    return [];
  }
}

export async function getKabKota(provinsi: string): Promise<string[]> {
  try {
    const res = await fetch('/api/imsakiyah/kabkota', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ provinsi }),
    });
    if (!res.ok) throw new Error('Failed to fetch cities');
    const data: ApiResponse<string[]> = await res.json();
    return data.data;
  } catch (error) {
    console.error('Error fetching cities:', error);
    return [];
  }
}

export async function getJadwalImsakiyah(provinsi: string, kabkota: string): Promise<ImsakiyahData | null> {
  try {
    const res = await fetch('/api/imsakiyah/jadwal', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ provinsi, kabkota }),
    });
    if (!res.ok) throw new Error('Failed to fetch schedule');
    const data: ApiResponse<ImsakiyahData> = await res.json();
    return data.data;
  } catch (error) {
    console.error('Error fetching schedule:', error);
    return null;
  }
}
