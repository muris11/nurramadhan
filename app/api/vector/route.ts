import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    // In a real implementation, this would forward the request to equran.id/api/vector
    // For now, we return mock data to match the client-side behavior and ensure the route exists.
    
    // const body = await request.json();
    // const { query } = body;

    // Mock response
    const mockData = [
      {
        surah: {
          number: 2,
          name: {
            transliteration: { id: "Al-Baqarah", en: "Al-Baqarah" },
            translation: { id: "Sapi Betina", en: "The Cow" }
          },
        },
        verse: {
          number: { inSurah: 183 },
          text: {
            arab: "يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ...",
            transliteration: "Ya ayyuhalladzina amanu kutiba 'alaikumus-siyam..."
          },
          translation: {
            id: "Wahai orang-orang yang beriman! Diwajibkan atas kamu berpuasa...",
            en: "O you who have believed, decreed upon you is fasting..."
          }
        },
        similarity: 0.95
      }
    ];

    return NextResponse.json({
      code: 200,
      message: "Success (Mock)",
      data: mockData
    });

  } catch (error) {
    return NextResponse.json(
      { code: 500, message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
