import { DoaItem } from '@/types/doa_new';

const BASE_URL = 'https://equran.id/api/v2';

export async function getAllDoa(): Promise<DoaItem[]> {
  try {
    const res = await fetch(`${BASE_URL}/doa`, {
      next: { revalidate: 86400 } // Cache for 24 hours
    });
    
    if (!res.ok) {
      throw new Error('Failed to fetch doa data');
    }

    const response = await res.json();
    
    // The API structure from equran.id v2 for /doa might return { code: 200, message: "...", data: [...] }
    if (response.code === 200 && Array.isArray(response.data)) {
        return response.data.map((item: any) => ({
            id: item.id || `doa-${Math.random().toString(36).substr(2, 9)}`,
            judul: item.judul,
            arab: item.arab,
            latin: item.latin,
            terjemah: item.artinya, // mapped from 'artinya' to 'terjemah' based on common API response
            source: 'Equran.id',
            tag: item.tag || 'Harian' // default tag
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
