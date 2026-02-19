export interface QuranApiSearchResult {
  search: {
    query: string;
    total_results: number;
    current_page: number;
    total_pages: number;
    results: Array<{
      verse_key: string; // "2:184"
      verse_id: number;
      text: string; // Arabic text
      translations: Array<{
        text: string;
        resource_id: number;
        name: string;
        language_name: string;
      }>;
      words: Array<{
        char_type: string;
        text: string;
        translation?: { text: string };
      }>;
    }>;
  };
}

export interface SearchMatch {
  surah: {
    nomor: number;
    nama: string; // Arabic
    namaLatin: string; // Latin
    arti: string; // Indonesian meaning
  };
  verse: {
    key: string; // "2:184"
    number: number; // 184
    text: {
      arab: string;
    };
    translation: {
      id: string; // Indonesian translation
    };
  };
  score: number; // relevance score (mocked for now as API doesn't return it directly)
}
