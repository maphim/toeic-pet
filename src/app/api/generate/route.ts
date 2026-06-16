import { NextRequest, NextResponse } from 'next/server';

// Gemini API endpoint for AI content generation
export async function POST(request: NextRequest) {
  try {
    const { theme, type } = await request.json();

    if (!theme) {
      return NextResponse.json({ error: 'Missing theme' }, { status: 400 });
    }

    const API_KEY = process.env.GEMINI_API_KEY || '';

    if (!API_KEY) {
      // Return fallback vocabulary when no API key
      const fallbackWords = getFallbackVocabulary(theme);
      return NextResponse.json({
        theme_name: theme,
        questions: fallbackWords,
        type: 'fallback',
      });
    }

    const prompt = type === 'grammar'
      ? `Tạo 5 câu hỏi ngữ pháp TOEIC chủ đề "${theme}". Trả JSON: {"questions":[{"q":"...","opts":["...","...","...","..."],"a":0,"explain":"..."}]}`
      : `Tạo 6 từ vựng TOEIC chủ đề "${theme}". Trả JSON: {"theme_name":"...","questions":[{"word":"...","ipa":"...","meaning":"...","example":"..."}]}`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: 'application/json',
            temperature: 0.7,
          },
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.status}`);
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) {
      throw new Error('Empty response from Gemini');
    }

    const parsed = JSON.parse(text);
    return NextResponse.json({ ...parsed, type: 'ai' });

  } catch (error) {
    console.error('AI generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate content', type: 'error' },
      { status: 500 }
    );
  }
}

function getFallbackVocabulary(theme: string) {
  const fallbacks: Record<string, any[]> = {
    Technology: [
      { word: 'innovate', ipa: '/ˈɪnəveɪt/', meaning: 'đổi mới', example: 'Companies must innovate to stay competitive.' },
      { word: 'software', ipa: '/ˈsɒftweər/', meaning: 'phần mềm', example: 'We develop custom software solutions.' },
      { word: 'database', ipa: '/ˈdeɪtəbeɪs/', meaning: 'cơ sở dữ liệu', example: 'All records are stored in the database.' },
      { word: 'network', ipa: '/ˈnetwɜːk/', meaning: 'mạng lưới', example: 'The office network is down.' },
      { word: 'algorithm', ipa: '/ˈælɡərɪðəm/', meaning: 'thuật toán', example: 'The algorithm optimizes search results.' },
      { word: 'infrastructure', ipa: '/ˈɪnfrəstrʌktʃər/', meaning: 'cơ sở hạ tầng', example: 'IT infrastructure supports all operations.' },
    ],
    Healthcare: [
      { word: 'diagnosis', ipa: '/ˌdaɪəɡˈnəʊsɪs/', meaning: 'chẩn đoán', example: 'The diagnosis was confirmed by tests.' },
      { word: 'prescription', ipa: '/prɪˈskrɪpʃn/', meaning: 'đơn thuốc', example: 'The doctor wrote a prescription.' },
      { word: 'treatment', ipa: '/ˈtriːtmənt/', meaning: 'điều trị', example: 'The patient responded well to treatment.' },
      { word: 'surgery', ipa: '/ˈsɜːdʒəri/', meaning: 'phẫu thuật', example: 'The surgery was successful.' },
      { word: 'vaccine', ipa: '/ˈvæksiːn/', meaning: 'vắc-xin', example: 'The vaccine is now widely available.' },
      { word: 'therapy', ipa: '/ˈθerəpi/', meaning: 'liệu pháp', example: 'Physical therapy helps recovery.' },
    ],
    Environment: [
      { word: 'sustainable', ipa: '/səˈsteɪnəbl/', meaning: 'bền vững', example: 'Sustainable practices benefit everyone.' },
      { word: 'conservation', ipa: '/ˌkɒnsəˈveɪʃn/', meaning: 'bảo tồn', example: 'Wildlife conservation is critical.' },
      { word: 'emission', ipa: '/ɪˈmɪʃn/', meaning: 'khí thải', example: 'Carbon emissions must be reduced.' },
      { word: 'renewable', ipa: '/rɪˈnjuːəbl/', meaning: 'tái tạo', example: 'Solar energy is a renewable resource.' },
      { word: 'ecosystem', ipa: '/ˈiːkəʊsɪstəm/', meaning: 'hệ sinh thái', example: 'The ecosystem is fragile and diverse.' },
      { word: 'pollution', ipa: '/pəˈluːʃn/', meaning: 'ô nhiễm', example: 'Air pollution affects public health.' },
    ],
  };

  return fallbacks[theme] || fallbacks.Technology;
}
