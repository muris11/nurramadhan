import { getAllSurat } from '@/lib/api/quran';
import { MetadataRoute } from 'next';

const BASE_URL = 'https://nurramadhan.based.my.id';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let suratUrls: MetadataRoute.Sitemap = [];
  try {
    const surat = await getAllSurat();
    suratUrls = surat.map((s) => ({
      url: `${BASE_URL}/quran/${s.nomor}`,
      lastModified: new Date(),
      changeFrequency: 'yearly' as const,
      priority: 0.8,
    }));
  } catch (e) {
    console.error("Failed to generate surat sitemap", e);
  }

  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${BASE_URL}/imsakiyah`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/quran`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/doa`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/cari`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...suratUrls,
  ];
}
