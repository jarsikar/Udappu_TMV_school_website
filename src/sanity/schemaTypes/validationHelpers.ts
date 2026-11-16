import type { ValidationContext } from 'sanity';

export const bilingualRequiredError =
  'தமிழ் மற்றும் ஆங்கிலம் ஆகிய இரு மொழிகளிலும் விபரங்களை உள்ளிடவும் (கீழே உள்ள "🌐 Auto-Translate" பொத்தானை அழுத்தவும்) / Please fill this field in both Tamil and English (or click the "🌐 Auto-Translate" button at the bottom right).';

/**
 * Custom cross-field validation rule:
 * If a paired field has content in one language, the counterpart field must also have content.
 */
export function requirePairedField(counterpartFieldName: string, counterpartLanguageLabel: string) {
  return (value: string | undefined, context: ValidationContext) => {
    const doc = context.document as Record<string, unknown> | undefined;
    const counterpartValue = doc?.[counterpartFieldName];

    const hasCurrent = typeof value === 'string' && value.trim().length > 0;
    const hasCounterpart = typeof counterpartValue === 'string' && counterpartValue.trim().length > 0;

    if (hasCounterpart && !hasCurrent) {
      return `இப்பகுதி ${counterpartLanguageLabel} மொழியில் நிரப்பப்பட்டுள்ளது. இந்த மொழியிலும் நிரப்பவும் அல்லது கீழே உள்ள "🌐 Auto-Translate" பொத்தானை அழுத்தவும் / This field is filled in ${counterpartLanguageLabel}. Please fill this counterpart field or click the "🌐 Auto-Translate" button at the bottom right.`;
    }

    return true;
  };
}
