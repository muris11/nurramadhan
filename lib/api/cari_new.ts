import { SearchMatch } from '@/types/cari';

const BASE_URL = 'https://api.quran.com/api/v4'; // Example API, replace with actual if needed or mock

export async function searchQuran(query: string): Promise<SearchMatch[]> {
  // This is a mock implementation or proxy to a real semantic search
  // For now, we'll simulate a search delay and return mock data or basic filter
  // In a real app, this would call a vector DB or search engine

  // Mock delay
  await new Promise(resolve => setTimeout(resolve, 800));

  console.log('Searching for:', query);

  // Mock results
  return [
    {
       surah: {
           number: 2,
           sequence: 87,
           numberOfVerses: 286,
           name: {
               short: "Al-Baqarah",
               long: "Al-Baqarah",
               transliteration: { en: "Al-Baqarah", id: "Al-Baqarah" },
               translation: { en: "The Cow", id: "Sapi Betina" }
           },
           revelation: { arab: "Madaniyah", en: "Medinan", id: "Madaniyah" },
           tafsir: { id: "kemenag" },
           preBismillah: true
       },
       verse: {
           number: { inQuran: 153, inSurah: 153 },
           text: { 
               arab: "يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
               transliteration: "Ya ayyuhalladzina amanu..."
           },
           translation: { 
               id: "Wahai orang-orang yang beriman! Mohonlah pertolongan (kepada Allah) dengan sabar dan salat. Sungguh, Allah beserta orang-orang yang sabar.",
               en: "O you who have believed, seek help through patience and prayer. Indeed, Allah is with the patient."
           },
           audio: { primary: "" },
           tafsir: { id: { kemenag: { short: "", long: "" } } },
           meta: { juz: 2, page: 23, manzil: 1, ruku: 19, hizbQuarter: 1, sajda: { recommended: false, obligatory: false } }
       },
       similarity: 0.95
    },
    {
        surah: {
            number: 94,
            sequence: 12,
            numberOfVerses: 8,
            name: {
                short: "Al-Insyirah",
                long: "Al-Insyirah",
                transliteration: { en: "Al-Inshirah", id: "Al-Insyirah" },
                translation: { en: "The Relief", id: "Kelapangan" }
            },
            revelation: { arab: "Makkiyah", en: "Meccan", id: "Makkiyah" },
            tafsir: { id: "kemenag" },
            preBismillah: true
        },
        verse: {
            number: { inQuran: 5, inSurah: 5 },
            text: { 
                arab: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا",
                transliteration: "Fa inna ma'al 'usri yusra"
            },
            translation: { 
                id: "Maka sesungguhnya bersama kesulitan ada kemudahan,",
                en: "For indeed, with hardship [will be] ease."
            },
            audio: { primary: "" },
             tafsir: { id: { kemenag: { short: "", long: "" } } },
           meta: { juz: 30, page: 596, manzil: 7, ruku: 1, hizbQuarter: 1, sajda: { recommended: false, obligatory: false } }
        },
        similarity: 0.88
     }
  ];
}
