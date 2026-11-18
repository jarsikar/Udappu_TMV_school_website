import { NextRequest, NextResponse } from 'next/server';

interface TranslateContext {
  documentType?: string;
  category?: string;
  date?: string;
  sourceFields?: Record<string, string>;
}

interface TranslateRequestBody {
  fields?: Record<string, string>;
  direction?: 'ta-to-en' | 'en-to-ta';
  context?: TranslateContext;
  // Legacy / single-text support
  text?: string;
  from?: 'ta' | 'en' | string;
  to?: 'ta' | 'en' | string;
}

/**
 * Free Google Translate fallback using GTX endpoint (ONLY used when GEMINI_API_KEY is missing)
 */
async function translateWithGtx(text: string, from: string, to: string): Promise<string> {
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(
    from
  )}&tl=${encodeURIComponent(to)}&dt=t&q=${encodeURIComponent(text)}`;

  const res = await fetch(url, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    },
  });

  if (!res.ok) {
    throw new Error(`GTX translation returned status ${res.status}`);
  }

  const data = await res.json();
  if (Array.isArray(data) && Array.isArray(data[0])) {
    const translated = data[0]
      .map((item: unknown) => (Array.isArray(item) && typeof item[0] === 'string' ? item[0] : ''))
      .join('');
    if (translated.trim()) {
      return translated;
    }
  }

  throw new Error('Unexpected GTX response structure');
}

// In-memory cache of verified working model to eliminate fallback probing delays on subsequent calls
let cachedWorkingModel: string | null = null;
let cachedSupportsThinkingBudget: boolean | null = null;

/**
 * Call Gemini REST API using systemInstruction + thinkingBudget: 512 + temperature: 0.3
 */
async function callGeminiApi(
  systemInstruction: string,
  userPrompt: string,
  apiKey: string
): Promise<string> {
  const candidateModels = [
    'gemini-2.5-flash',
    'gemini-3.5-flash-lite',
    'gemini-3.8-flash',
    'gemini-flash-latest',
  ];
  const models = cachedWorkingModel
    ? [cachedWorkingModel, ...candidateModels.filter((m) => m !== cachedWorkingModel)]
    : candidateModels;

  let lastError: Error | null = null;

  for (const model of models) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

      const makeRequest = async (withThinkingConfig: boolean) => {
        const generationConfig: Record<string, unknown> = {
          responseMimeType: 'application/json',
          temperature: 0.3,
        };
        if (withThinkingConfig) {
          generationConfig.thinkingConfig = { thinkingBudget: 512 };
        }

        return await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: systemInstruction }],
            },
            contents: [{ parts: [{ text: userPrompt }] }],
            generationConfig,
          }),
          signal: AbortSignal.timeout(12000),
        });
      };

      const initialThinking =
        cachedWorkingModel === model && cachedSupportsThinkingBudget !== null
          ? cachedSupportsThinkingBudget
          : true;

      // 1. Use thinkingBudget: 512 for natural contextual understanding
      let res = await makeRequest(initialThinking);
      let supportsThinking = initialThinking;

      // 2. If 400 (model doesn't accept thinkingBudget), retry without thinkingConfig
      if (res.status === 400 && initialThinking) {
        res = await makeRequest(false);
        supportsThinking = false;
      }

      if (!res.ok) {
        if (cachedWorkingModel === model) {
          cachedWorkingModel = null;
          cachedSupportsThinkingBudget = null;
        }
        const errorText = await res.text();
        if (res.status === 404 || res.status === 503) {
          lastError = new Error(`Model ${model} returned ${res.status}: ${errorText}`);
          continue;
        }
        throw new Error(`Gemini ${model} returned status ${res.status}: ${errorText}`);
      }

      const data = await res.json();
      const parts: Array<{ thought?: boolean; text?: string }> =
        data.candidates?.[0]?.content?.parts || [];
      const nonThoughtParts = parts.filter(
        (p) => !p.thought && typeof p.text === 'string' && p.text.trim().length > 0
      );
      const content =
        nonThoughtParts.map((p) => p.text).join('').trim() ||
        (typeof parts[0]?.text === 'string' ? parts[0].text.trim() : '');

      if (content) {
        cachedWorkingModel = model;
        cachedSupportsThinkingBudget = supportsThinking;
        return content;
      }
    } catch (err) {
      if (cachedWorkingModel === model) {
        cachedWorkingModel = null;
        cachedSupportsThinkingBudget = null;
      }
      lastError = err instanceof Error ? err : new Error(String(err));
    }
  }

  throw lastError || new Error('All Gemini models failed');
}

function buildSystemInstruction(direction: 'ta-to-en' | 'en-to-ta'): string {
  const fromLang = direction === 'ta-to-en' ? 'Tamil' : 'English';
  const toLang = direction === 'ta-to-en' ? 'English' : 'Tamil';

  const toneDirective =
    direction === 'ta-to-en'
      ? 'Write in natural, idiomatic, proud Sri Lankan school English (like an official press release or celebratory school magazine article).'
      : 'Write in formal, eloquent, natural literary Sri Lankan Tamil (இலக்கியத் தரம் மிக்க பாடசாலை உத்தியோகபூர்வ தமிழ் நடை).';

  return `You are an expert bilingual (Sri Lankan Tamil & English) school editor and journalist for P/Udappu Tamil Maha Vidyalayam (பு/உடப்பு தமிழ் மகா வித்தியாலயம்), a premier government school in Udappu, Mundel DS, Puttalam District, North Western Province, Sri Lanka.

Translate every value in the provided Input JSON dictionary from ${fromLang} to ${toLang}.

CRITICAL EDITORIAL RULES:
1. CONTEXTUAL & IDIOMATIC TRANSLATION (NEVER LITERAL):
   - NEVER translate word-for-word or literally.
   - Read the entire announcement first (document category, title, summary, and full body together) to understand the celebratory, proud, or official meaning before writing a single word.
   - ${toneDirective}
   - Adapt Tamil cultural expressions, honours, and school sentiments into fluent, natural ${toLang} phrasing.

2. CONTEXTUAL EXAMPLES & SRI LANKAN SCHOOL HIERARCHY:
   - "எமது மண்ணின் கலைத்திறனுக்குக் கிடைத்த அங்கீகாரம்" <-> "A proud recognition of the artistic excellence of Udappu"
   - "மாணவச் செல்வங்களுக்கு வாழ்த்துக்கள்" / "வெற்றி பெற்ற மாணவச் செல்வங்களுக்கு வாழ்த்துகள்" <-> "Heartfelt congratulations to our talented students"
   - "சின்னம் சூட்டும் நிகழ்வு" <-> "Prefect Badge Investiture Ceremony"
   - "புத்தளம் தெற்கு கோட்ட தமிழ்மொழித் தின போட்டி" <-> "Puttalam South Divisional Tamil Language Day Competition"
   - "கோட்ட மட்டம்" <-> "Divisional Level"
   - "வலய மட்டம்" <-> "Zonal Level"
   - "மாகாண மட்டம்" <-> "Provincial Level"
   - "தேசிய மட்டம்" / "அகில இலங்கை" <-> "National Level" / "All-Island"
   - "க.பொ.த (சா/த)" / "க.பொ.த சாதாரண தரம்" <-> "G.C.E. (O/L)" / "G.C.E. Ordinary Level"
   - "க.பொ.த (உ/த)" / "க.பொ.த உயர்தரம்" <-> "G.C.E. (A/L)" / "G.C.E. Advanced Level"
   - "புலமைப்பரிசில் பரீட்சை" <-> "Grade 5 Scholarship Examination"
   - "மாணவர் தலைவர்" / "சிரேஷ்ட மாணவர் தலைவர்" <-> "School Prefect" / "Senior School Prefect"
   - "இல்ல விளையாட்டுப் போட்டி" / "மெய்வல்லுனர் போட்டி" <-> "Inter-House Athletic Meet" / "Sports Meet"
   - "பரிசளிப்பு விழா" <-> "Annual Prize Giving Ceremony"
   - "பாடசாலை இல்லங்கள்" <-> "School Houses" (Valluvar / வள்ளுவர், Bharathi / பாரதி, Kambar / கம்பர்)
   - "அதிபர்" <-> "Principal" (Mr. Poo. Suganthan / திரு. பூ. சுகந்தன்)
   - "முந்தல் பிரதேச செயலகம்" <-> "Mundel Divisional Secretariat"
   - "புத்தளம் கல்வி வலயம்" <-> "Puttalam Education Zone"
   - "Vision" <-> "தொலைநோக்கு"
   - "Mission" <-> "பணிக்கூற்று" (NEVER translate Mission as "தூதுப்பணி"; always use "பணிக்கூற்று")

3. STUDENT & TEACHER NAME TRANSLITERATION:
   - Transliterate Tamil student, teacher, and place names phonetically into standard Sri Lankan English spelling (e.g., "க. திபிஷனா" -> "K. Dibishana", "செல்வன் க. கபிலன்" -> "Master K. Kabilan", "செல்வி" -> "Miss", "திரு." -> "Mr.", "திருமதி" -> "Mrs.").
   - NEVER translate personal names literally into English common nouns.

4. FORMATTING, NEWLINES & JSON OUTPUT INTEGRITY:
   - Strictly preserve EVERY newline character (\\n and \\n\\n) and paragraph break exactly as structured in the original text. Never collapse or merge separate lines or paragraphs.
   - Strictly preserve all WhatsApp/social-media bold markers (*bold text*), emojis (📢, 🎓, 🏆, ✅, 💙💛, etc.), bullet points (•, -, 🔹), numbered lists (1., 2.), and hashtags (#hashtag).
   - Output MUST be a flat valid JSON object whose top-level keys match the Input JSON keys identically.`;
}

/**
 * Translate a batch of fields using Gemini API with full document context
 */
async function translateFieldsWithGemini(
  fields: Record<string, string>,
  direction: 'ta-to-en' | 'en-to-ta',
  apiKey: string,
  context?: TranslateContext
): Promise<Record<string, string>> {
  const systemInstruction = buildSystemInstruction(direction);

  const contextSections: string[] = [];
  if (context?.documentType || context?.category || context?.date) {
    const meta = [
      context.documentType ? `Document Type: ${context.documentType}` : null,
      context.category ? `Category: ${context.category}` : null,
      context.date ? `Date: ${context.date}` : null,
    ]
      .filter(Boolean)
      .join(' | ');
    contextSections.push(`Document Metadata: ${meta}`);
  }

  if (context?.sourceFields && Object.keys(context.sourceFields).length > 0) {
    contextSections.push(
      `Full Source Document Context (read this to understand the full story/tone, do NOT add extra keys from it to the output):\n${JSON.stringify(
        context.sourceFields,
        null,
        2
      )}`
    );
  }

  const userPrompt = `${
    contextSections.length > 0 ? `${contextSections.join('\n\n')}\n\n` : ''
  }Input JSON to translate (return a flat JSON object with these EXACT top-level keys):\n${JSON.stringify(
    fields,
    null,
    2
  )}`;

  const rawJson = await callGeminiApi(systemInstruction, userPrompt, apiKey);
  const cleanedJson = rawJson
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  try {
    const parsed = JSON.parse(cleanedJson);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      const candidateObj =
        parsed.fields_to_translate && typeof parsed.fields_to_translate === 'object'
          ? parsed.fields_to_translate
          : parsed.translatedFields && typeof parsed.translatedFields === 'object'
          ? parsed.translatedFields
          : parsed;

      const result: Record<string, string> = {};
      for (const key of Object.keys(fields)) {
        if (typeof candidateObj[key] === 'string') {
          result[key] = candidateObj[key];
        }
      }
      if (Object.keys(result).length > 0) {
        return result;
      }
    }
  } catch (parseError) {
    console.warn('Failed to parse Gemini JSON output:', parseError, rawJson);
  }

  throw new Error('Gemini did not return valid JSON dictionary');
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as TranslateRequestBody;
    const apiKey = process.env.GEMINI_API_KEY?.trim();

    // 1. Batch fields translation
    if (body.fields && typeof body.fields === 'object') {
      const from = body.from || (body.direction === 'en-to-ta' ? 'en' : 'ta');
      const to = body.to || (body.direction === 'en-to-ta' ? 'ta' : 'en');
      const direction: 'ta-to-en' | 'en-to-ta' = from === 'en' ? 'en-to-ta' : 'ta-to-en';

      const fieldsToTranslate: Record<string, string> = {};
      for (const [key, value] of Object.entries(body.fields)) {
        if (typeof value === 'string' && value.trim()) {
          fieldsToTranslate[key] = value.trim();
        }
      }

      if (Object.keys(fieldsToTranslate).length === 0) {
        return NextResponse.json({ translatedFields: {} });
      }

      // Always use Gemini whenever GEMINI_API_KEY is defined;
      // never fall back to translate.googleapis.com unless the key is missing.
      if (apiKey) {
        const translated = await translateFieldsWithGemini(
          fieldsToTranslate,
          direction,
          apiKey,
          body.context
        );
        return NextResponse.json({ translatedFields: translated });
      }

      // Fallback ONLY when GEMINI_API_KEY is completely missing
      const fallbackResults: Record<string, string> = {};
      await Promise.all(
        Object.entries(fieldsToTranslate).map(async ([key, val]) => {
          try {
            fallbackResults[key] = await translateWithGtx(val, from, to);
          } catch (err) {
            console.error(`GTX fallback error for key ${key}:`, err);
            fallbackResults[key] = val;
          }
        })
      );

      return NextResponse.json({ translatedFields: fallbackResults });
    }

    // 2. Single text translation ({ text: string, from?: string, to?: string })
    const text = body.text?.trim() || '';
    if (!text) {
      return NextResponse.json({ translatedText: '', translatedFields: {} });
    }

    const direction = body.direction || (body.from === 'en' ? 'en-to-ta' : 'ta-to-en');
    const from = body.from || (direction === 'ta-to-en' ? 'ta' : 'en');
    const to = body.to || (direction === 'ta-to-en' ? 'en' : 'ta');

    if (apiKey) {
      const batch = await translateFieldsWithGemini({ text }, direction, apiKey, body.context);
      const translatedText = batch.text || '';
      return NextResponse.json({
        translatedText,
        translatedFields: { text: translatedText },
      });
    }

    const translatedText = await translateWithGtx(text, from, to);
    return NextResponse.json({
      translatedText,
      translatedFields: { text: translatedText },
    });
  } catch (error) {
    console.error('Translation route error:', error);
    return NextResponse.json(
      {
        error: 'Translation failed',
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}
