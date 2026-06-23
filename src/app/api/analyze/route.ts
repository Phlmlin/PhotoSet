import { NextRequest, NextResponse } from 'next/server';

const DEEPSEEK_API_URL = 'https://api.deepseek.com/chat/completions';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const description = formData.get('description') as string;
    const imageFile = formData.get('image') as File | null;

    const apiKey = process.env.DEEPSEEK_API_KEY;
    if (!apiKey || apiKey === 'your_deepseek_api_key_here') {
      return NextResponse.json(
        { error: 'DeepSeek API key non configurée. Ajoutez DEEPSEEK_API_KEY dans .env.local' },
        { status: 503 }
      );
    }

    // Build the user message content
    const userContent: object[] = [
      { type: 'text', text: buildPrompt(description) },
    ];

    // Add image if provided (DeepSeek VL2 supports base64 images)
    if (imageFile) {
      const bytes = await imageFile.arrayBuffer();
      const base64 = Buffer.from(bytes).toString('base64');
      userContent.push({
        type: 'image_url',
        image_url: {
          url: `data:${imageFile.type};base64,${base64}`,
        },
      });
    }

    // Choose model: deepseek-chat (text only) or deepseek-vl2 (vision)
    const model = imageFile ? 'deepseek-vl2' : 'deepseek-chat';

    const payload = {
      model,
      messages: [
        {
          role: 'system',
          content:
            'You are an expert professional photography instructor. You analyze scenes and recommend optimal camera settings. Always respond with valid JSON only, no markdown code blocks.',
        },
        {
          role: 'user',
          content: imageFile ? userContent : userContent[0],
        },
      ],
      temperature: 0.3,
      max_tokens: 1024,
      response_format: { type: 'json_object' },
    };

    const response = await fetch(DEEPSEEK_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const error = await response.text();
      return NextResponse.json(
        { error: `DeepSeek API error: ${error}` },
        { status: 500 }
      );
    }

    const data = await response.json();
    const text = data.choices?.[0]?.message?.content;

    if (!text) {
      return NextResponse.json({ error: 'Pas de réponse de DeepSeek' }, { status: 500 });
    }

    try {
      const parsed = JSON.parse(text);
      return NextResponse.json(parsed);
    } catch {
      // Try to extract JSON from text if model added extra text
      const match = text.match(/\{[\s\S]*\}/);
      if (match) {
        return NextResponse.json(JSON.parse(match[0]));
      }
      return NextResponse.json(
        { error: 'Impossible de parser la réponse DeepSeek', raw: text },
        { status: 500 }
      );
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Erreur inconnue';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

function buildPrompt(description: string): string {
  return `Tu es un expert en photographie professionnelle. Analyse cette scène et recommande les réglages optimaux pour un appareil photo.

Scène décrite : "${description || 'Scène générale à analyser'}"

Réponds UNIQUEMENT avec un objet JSON valide dans ce format exact :
{
  "settings": {
    "aperture": "f/X.X",
    "shutter_speed": "1/XXX ou Xs",
    "iso": nombre_entier,
    "mode": "M ou Av ou Tv ou P",
    "wb": "description balance des blancs",
    "focus": "mode de mise au point"
  },
  "explanation": "Brief English explanation of these settings and why",
  "explanation_fr": "Explication courte en français. Commence par le point clé : ex. 'f/1.8 pour un bokeh créatif · 1/500 pour figer le mouvement · ISO 400 pour la lumière dorée du soir.'"
}

Règles strictes :
- aperture : entre "f/1.2" et "f/22"
- shutter_speed : entre "1/8000" et "30s"
- iso : entier entre 50 et 204800
- mode : exactement "M", "Av", "Tv", ou "P"
- explanation_fr : 1 à 2 phrases, pratique, pédagogique, tons chaleureux
- Sois précis et technique mais explique POURQUOI ces réglages`;
}
