import { SURAH_DETAILS } from '@/data/surah-details';
import { QuranApiSearchResult, SearchMatch } from '@/types/cari';

const BASE_URL = 'https://api.quran.com/api/v4';

export async function searchQuran(query: string): Promise<SearchMatch[]> {
  try {
    // Determine language based on query (rudimentary check) or default to ID
    // api.quran.com supports 'en', 'id', etc.
    const language = 'id';
    
    const res = await fetch(`${BASE_URL}/search?q=${encodeURIComponent(query)}&language=${language}`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
      next: { revalidate: 3600 } // Cache for 1 hour
    });

    if (!res.ok) {
        throw new Error(`Search failed: ${res.status}`);
    }

    const data: QuranApiSearchResult = await res.json();

    return data.search.results.map(result => {
        // Parse verse key "2:184"
        const [surahNumStr, verseNumStr] = result.verse_key.split(':');
        const surahNomor = parseInt(surahNumStr);
        const verseNomor = parseInt(verseNumStr);

        // Lookup Surah Metadata
        const surahMeta = SURAH_DETAILS.find(s => s.nomor === surahNomor);

        // Find Indonesian translation
        // api.quran.com usually returns translation in the requested language
        // We filter for resource_id or language_name if multiple are returned
        const translation = result.translations.find(t => t.language_name === 'indonesian' || t.language_name === 'id') 
                            || result.translations[0];

        return {
            surah: {
                nomor: surahNomor,
                nama: surahMeta?.nama || '',
                namaLatin: surahMeta?.namaLatin || '',
                arti: surahMeta?.arti || ''
            },
            verse: {
                key: result.verse_key,
                number: verseNomor,
                text: {
                    arab: result.text
                },
                translation: {
                    id: translation?.text.replace(/<[^>]*>?/gm, '') || '' // Remove HTML tags often found in translations
                }
            },
            score: 1.0 // API doesn't give score, default to 1
        };
    });
  } catch (error) {
    console.error("Search Error:", error);
    return [];
  }
}

