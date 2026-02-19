import { DoaItem } from '@/types/doa_fixed';

const BASE_URL = process.env.NEXT_PUBLIC_DOA_API_URL || 'https://doa-doa-api-ahmadramadhan.fly.dev/api';

export async function getAllDoa(): Promise<DoaItem[]> {
  try {
    const res = await fetch(`${BASE_URL}`, {
      next: { revalidate: 86400 } // Cache for 24 hours
    });
    
    if (!res.ok) {
      throw new Error('Failed to fetch doa data');
    }

    const data = await res.json();
    
    if (Array.isArray(data)) {
        return data.map((item: any) => ({
            id: item.id || `doa-${Math.random().toString(36).substr(2, 9)}`,
            judul: item.doa,
            arab: item.ayat,
            latin: item.latin,
            terjemah: item.artinya,
            source: 'Doa-Doa API',
            tag: 'Harian' // Default tag as this API doesn't provide tags
        }));
    }

    return [];
  } catch (error) {
    console.error('Error fetching doa:', error);
    return [];
  }
}

export async function getDoaDetail(id: string): Promise<DoaItem | null> {
    const allDoa = await getAllDoa();
    return allDoa.find(d => d.id === id) || null;
}
