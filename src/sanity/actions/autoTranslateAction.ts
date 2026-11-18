import { useState, createElement } from 'react';
import {
  type DocumentActionComponent,
  type DocumentActionProps,
  type DocumentActionDescription,
  useDocumentOperation,
} from 'sanity';
import { Sparkles, Languages } from 'lucide-react';

/**
 * Exact paired Tamil and English fields per schema type
 */
const SCHEMA_FIELD_PAIRS: Record<string, Array<[string, string]>> = {
  notice: [
    ['title_ta', 'title_en'],
    ['summary_ta', 'summary_en'],
  ],
  event: [
    ['title_ta', 'title_en'],
    ['location_ta', 'location_en'],
    ['article_ta', 'article_en'],
  ],
  achievement: [
    ['titleTa', 'titleEn'],
    ['descriptionTa', 'descriptionEn'],
  ],
  siteSettings: [
    ['schoolName_ta', 'schoolName_en'],
    ['motto_ta', 'motto_en'],
    ['address_ta', 'address_en'],
    ['urgentTicker_ta', 'urgentTicker_en'],
    ['principalName_ta', 'principalName_en'],
    ['principalMessage_ta', 'principalMessage_en'],
  ],
  academicsPage: [
    ['heroTitleTa', 'heroTitleEn'],
    ['heroSubtitleTa', 'heroSubtitleEn'],
  ],
  academicDivision: [
    ['titleTa', 'titleEn'],
    ['gradeBadgeTa', 'gradeBadgeEn'],
    ['descriptionTa', 'descriptionEn'],
  ],
  schoolFacility: [
    ['nameTa', 'nameEn'],
    ['tagTa', 'tagEn'],
    ['descriptionTa', 'descriptionEn'],
  ],
  schoolClub: [
    ['nameTa', 'nameEn'],
    ['categoryTa', 'categoryEn'],
    ['descriptionTa', 'descriptionEn'],
  ],
  schoolSport: [
    ['nameTa', 'nameEn'],
    ['descriptionTa', 'descriptionEn'],
    ['achievementsTa', 'achievementsEn'],
  ],
};

const SCHEMA_ARRAY_PAIRS: Record<string, Array<[string, string]>> = {
  academicDivision: [['subjectsTa', 'subjectsEn']],
  schoolFacility: [['featuresTa', 'featuresEn']],
  schoolClub: [['activitiesTa', 'activitiesEn']],
};

/**
 * Returns all paired Tamil <-> English fields for the document,
 * combining predefined schema pairs with auto-detected _ta <-> _en or Ta <-> En pairs.
 */
function getDocumentPairs(schemaType: string, doc: Record<string, unknown>): Array<[string, string]> {
  const pairs = new Map<string, string>();

  // 1. Add configured pairs for this schema type
  const predefined = SCHEMA_FIELD_PAIRS[schemaType] || [];
  for (const [ta, en] of predefined) {
    pairs.set(ta, en);
  }

  // 2. Auto-detect any dynamic fields ending in _ta or Ta
  for (const key of Object.keys(doc)) {
    if (schemaType === 'event' && (key === 'summary_ta' || key === 'summaryTa')) {
      continue;
    }
    if (key.endsWith('_ta')) {
      const enKey = key.replace(/_ta$/, '_en');
      if (!pairs.has(key)) {
        pairs.set(key, enKey);
      }
    } else if (key.endsWith('Ta')) {
      const enKey = key.replace(/Ta$/, 'En');
      if (!pairs.has(key)) {
        pairs.set(key, enKey);
      }
    }
  }

  return Array.from(pairs.entries());
}

const TranslateActionIcon = () =>
  createElement(
    'span',
    {
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '2px',
        marginRight: '3px',
      },
    },
    createElement(Languages, { style: { width: '1.1em', height: '1.1em', strokeWidth: 2.2 } }),
    createElement(Sparkles, { style: { width: '0.9em', height: '0.9em', color: '#D4AF37' } })
  );

export const AutoTranslateAction: DocumentActionComponent = (
  props: DocumentActionProps
): DocumentActionDescription | null => {
  const { id, type, draft, published, onComplete } = props;
  const { patch } = useDocumentOperation(id, type);

  const [isTranslating, setIsTranslating] = useState(false);
  const [dialog, setDialog] = useState<DocumentActionDescription['dialog']>(null);

  // Only active for our supported school content documents
  const isSupportedType = [
    'notice',
    'event',
    'achievement',
    'siteSettings',
    'academicsPage',
    'academicDivision',
    'schoolFacility',
    'schoolClub',
    'schoolSport',
  ].includes(type);
  if (!isSupportedType) {
    return null;
  }

  const executeTranslation = async (
    taToEnFields: Record<string, string>,
    enToTaFields: Record<string, string>,
    doc: Record<string, unknown>,
    taSourceContext: Record<string, string>,
    enSourceContext: Record<string, string>
  ) => {
    setIsTranslating(true);

    const baseContext = {
      documentType: type,
      category: typeof doc.category === 'string' ? doc.category : undefined,
      date:
        typeof doc.date === 'string'
          ? doc.date
          : typeof doc.eventDate === 'string'
          ? doc.eventDate
          : undefined,
    };

    try {
      const mergedUpdates: Record<string, string> = {};
      const requests: Promise<void>[] = [];

      // 1. Batch all Tamil -> English fields into a single POST /api/translate request
      if (Object.keys(taToEnFields).length > 0) {
        requests.push(
          (async () => {
            const res = await fetch('/api/translate', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                fields: taToEnFields,
                from: 'ta',
                to: 'en',
                direction: 'ta-to-en',
                context: {
                  ...baseContext,
                  sourceFields: taSourceContext,
                },
              }),
            });

            if (!res.ok) {
              const errData = await res.json().catch(() => ({}));
              throw new Error(
                errData.details || errData.error || `HTTP ${res.status} translation error`
              );
            }

            const data = (await res.json()) as { translatedFields?: Record<string, string> };
            if (data.translatedFields) {
              Object.assign(mergedUpdates, data.translatedFields);
            }
          })()
        );
      }

      // 2. Batch all English -> Tamil fields into a single POST /api/translate request
      if (Object.keys(enToTaFields).length > 0) {
        requests.push(
          (async () => {
            const res = await fetch('/api/translate', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                fields: enToTaFields,
                from: 'en',
                to: 'ta',
                direction: 'en-to-ta',
                context: {
                  ...baseContext,
                  sourceFields: enSourceContext,
                },
              }),
            });

            if (!res.ok) {
              const errData = await res.json().catch(() => ({}));
              throw new Error(
                errData.details || errData.error || `HTTP ${res.status} translation error`
              );
            }

            const data = (await res.json()) as { translatedFields?: Record<string, string> };
            if (data.translatedFields) {
              Object.assign(mergedUpdates, data.translatedFields);
            }
          })()
        );
      }

      await Promise.all(requests);

      // Patch translated fields directly into Sanity draft document
      const finalUpdates: Record<string, unknown> = {};
      for (const [key, val] of Object.entries(mergedUpdates)) {
        if (key.startsWith('__array__')) {
          const fieldName = key.replace('__array__', '');
          finalUpdates[fieldName] = val
            .split('\n')
            .map((s) => s.trim().replace(/^[-*•\d.]+\s*/, ''))
            .filter((s) => s.length > 0);
        } else {
          finalUpdates[key] = val;
        }
      }
      patch.execute([{ set: finalUpdates }]);

      const count = Object.keys(mergedUpdates).length;
      setDialog({
        type: 'confirm',
        tone: 'positive',
        message: `வெற்றிகரமாக ${count} பகுதி(கள்) AI மூலம் மொழிபெயர்க்கப்பட்டு சேர்க்கப்பட்டன! நீங்கள் மாற்றங்களை மதிப்பாய்வு செய்துவிட்டு Publish செய்யலாம்.\n\nSuccessfully translated ${count} field(s) with AI! All translated text is now populated in your form — you can freely review and edit before publishing.`,
        confirmButtonText: 'சரி (OK)',
        onConfirm: () => {
          setDialog(null);
          onComplete();
        },
        onCancel: () => {
          setDialog(null);
          onComplete();
        },
      });
    } catch (err) {
      console.error('Auto-translate error:', err);
      setDialog({
        type: 'confirm',
        tone: 'critical',
        message: `மொழிபெயர்ப்பு பிழை ஏற்பட்டது (Translation Error):\n${
          err instanceof Error ? err.message : String(err)
        }`,
        confirmButtonText: 'சரி (OK)',
        onConfirm: () => setDialog(null),
        onCancel: () => setDialog(null),
      });
    } finally {
      setIsTranslating(false);
    }
  };

  const handleAutoTranslate = async () => {
    const doc = (draft || published || {}) as Record<string, unknown>;
    const pairs = getDocumentPairs(type, doc);

    const taToEnFields: Record<string, string> = {};
    const enToTaFields: Record<string, string> = {};
    const taSourceContext: Record<string, string> = {};
    const enSourceContext: Record<string, string> = {};

    for (const [taKey, enKey] of pairs) {
      const taRaw = doc[taKey];
      const enRaw = doc[enKey];

      const taVal = typeof taRaw === 'string' ? taRaw.trim() : '';
      const enVal = typeof enRaw === 'string' ? enRaw.trim() : '';

      if (taVal) taSourceContext[taKey] = taVal;
      if (enVal) enSourceContext[enKey] = enVal;

      // If Tamil is filled and English is blank -> translate Tamil to English
      if (taVal && !enVal) {
        taToEnFields[enKey] = taVal;
      }
      // If English is filled and Tamil is blank -> translate English to Tamil
      else if (enVal && !taVal) {
        enToTaFields[taKey] = enVal;
      }
    }

    const arrayPairs = SCHEMA_ARRAY_PAIRS[type] || [];
    for (const [taKey, enKey] of arrayPairs) {
      const taArr = Array.isArray(doc[taKey]) ? (doc[taKey] as string[]) : [];
      const enArr = Array.isArray(doc[enKey]) ? (doc[enKey] as string[]) : [];
      const taText = taArr.join('\n').trim();
      const enText = enArr.join('\n').trim();

      if (taText) taSourceContext[taKey] = taText;
      if (enText) enSourceContext[enKey] = enText;

      if (taText && !enText) {
        taToEnFields[`__array__${enKey}`] = taText;
      } else if (enText && !taText) {
        enToTaFields[`__array__${taKey}`] = enText;
      }
    }

    const totalFieldsCount = Object.keys(taToEnFields).length + Object.keys(enToTaFields).length;

    if (totalFieldsCount === 0) {
      // Offer one-click overwrite if Tamil fields already exist
      const overwriteTargets: Record<string, string> = {};
      for (const [taKey, enKey] of pairs) {
        const taVal = typeof doc[taKey] === 'string' ? (doc[taKey] as string).trim() : '';
        if (taVal) overwriteTargets[enKey] = taVal;
      }

      if (Object.keys(overwriteTargets).length > 0) {
        setDialog({
          type: 'confirm',
          tone: 'caution',
          message:
            'தமிழ் மற்றும் ஆங்கிலப் பகுதிகள் இரண்டும் ஏற்கனவே நிரப்பப்பட்டுள்ளன.\nதமிழில் உள்ளதை அடிப்படையாகக் கொண்டு ஆங்கிலப் பகுதிகளைப் புதிதாக மீண்டும் மொழிபெயர்க்க வேண்டுமா?\n\nAll fields are already filled. Re-translate from Tamil and overwrite existing English fields?',
          confirmButtonText: 'ஆம், மீண்டும் மொழிபெயர் (Re-translate)',
          cancelButtonText: 'ரத்து செய் (Cancel)',
          onConfirm: () => {
            setDialog(null);
            void executeTranslation(overwriteTargets, {}, doc, taSourceContext, enSourceContext);
          },
          onCancel: () => setDialog(null),
        });
        return;
      }

      setDialog({
        type: 'confirm',
        tone: 'caution',
        message:
          'மொழிபெயர்ப்பதற்குரிய பகுதிகள் எதுவும் இல்லை!\nதயவுசெய்து தமிழ் அல்லது ஆங்கிலத்தில் தகவலை நிரப்பவும்.\n\nNo eligible fields to translate! Please fill in either Tamil or English first.',
        confirmButtonText: 'சரி (OK)',
        onConfirm: () => setDialog(null),
        onCancel: () => setDialog(null),
      });
      return;
    }

    await executeTranslation(taToEnFields, enToTaFields, doc, taSourceContext, enSourceContext);
  };

  return {
    label: isTranslating
      ? 'மொழிபெயர்க்கப்படுகிறது... (Translating...)'
      : '🌐 Auto-Translate (தானியங்கி மொழிபெயர்ப்பு)',
    icon: TranslateActionIcon,
    tone: 'primary',
    title: 'Fill missing Tamil or English fields automatically with Gemini AI',
    disabled: isTranslating || Boolean(patch.disabled),
    onHandle: handleAutoTranslate,
    dialog,
  };
};
