import { NextRequest, NextResponse } from 'next/server';

const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const description = formData.get('description') as string;
    const imageFile = formData.get('image') as File | null;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
      return NextResponse.json(
        { error: 'Gemini API key not configured. Please add GEMINI_API_KEY to .env.local' },
        { status: 503 }
      );
    }

    // Build parts array
    const parts: object[] = [
      {
        text: buildPrompt(description),
      },
    ];

    // Add image if provided
    if (imageFile) {
      const bytes = await imageFile.arrayBuffer();
      const base64 = Buffer.from(bytes).toString('base64');
      parts.push({
        inlineData: {
          mimeType: imageFile.type,
          data: base64,
        },
      });
    }

    const payload = {
      contents: [{ role: 'user', parts }],
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 1024,
        responseMimeType: 'application/json',
      },
    };

    const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const error = await response.text();
      return NextResponse.json({ error: `Gemini API error: ${error}` }, { status: 500 });
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) {
      return NextResponse.json({ error: 'No response from Gemini' }, { status: 500 });
    }

    try {
      const parsed = JSON.parse(text);
      return NextResponse.json(parsed);
    } catch {
      return NextResponse.json({ error: 'Failed to parse Gemini response', raw: text }, { status: 500 });
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

function buildPrompt(description: string): string {
  return `You are an expert photography instructor. Analyze this scene description and/or image and recommend optimal camera settings.

Scene: "${description}"

Respond with ONLY valid JSON in this exact format:
{
  "settings": {
    "aperture": "f/X.X",
    "shutter_speed": "1/XXX or Xs",
    "iso": number,
    "mode": "M or Av or Tv or P",
    "wb": "setting description",
    "focus": "focus mode description"
  },
  "explanation": "Brief English explanation of why these settings",
  "explanation_fr": "Explication courte en français de pourquoi ces réglages. Commence par 'Pour cette scène : ...'"
}

Rules:
- aperture: "f/1.2" to "f/22"
- shutter_speed: "1/4000" to "30s" 
- iso: 50 to 51200 (integer)
- mode: exactly "M", "Av", "Tv", or "P"
- explanation_fr: 1-2 sentences, practical, friendly tone
- Be specific and technical but explain the why`;
}
