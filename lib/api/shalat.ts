import { ShalatData } from '@/types/shalat';

export async function searchCity(keyword: string): Promise<{ id: string; lokasi: string }[]> {
  try {
    const res = await fetch('/api/shalat/search', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ keyword }),
    });
    if (!res.ok) throw new Error('Failed to search city');
    const data = await res.json();
    return data.data || [];
  } catch (error) {
    console.error('Error searching city:', error);
    return [];
  }
}

export async function getJadwalShalat(cityId: string): Promise<ShalatData | null> {
  try {
    const res = await fetch('/api/shalat/jadwal', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cityId }),
    });
    if (!res.ok) throw new Error('Failed to fetch schedule');
    const response = await res.json();
    return response.data;
  } catch (error) {
    console.error('Error fetching schedule:', error);
    return null;
  }
}
