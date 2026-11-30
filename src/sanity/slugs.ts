/**
 * Pure slug generation helpers shared between client Sanity hooks and server routes (e.g. sitemap.ts).
 */

function buildSlug(
  prefix: 'notice' | 'event' | 'achievement',
  titleEn?: string,
  id?: string,
  legacySlug?: string
): string {
  if (legacySlug && legacySlug.trim()) {
    return legacySlug.trim().toLowerCase();
  }

  const cleanId = (id || '').replace(/^drafts\./, '').replace(/[^a-zA-Z0-9]/g, '');
  const idSuffix = cleanId ? cleanId.slice(-6).toLowerCase() : '';

  if (titleEn && titleEn.trim()) {
    const slugified = titleEn
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-+|-+$/g, '');

    if (slugified) {
      return idSuffix ? `${slugified}-${idSuffix}` : slugified;
    }
  }

  return cleanId ? `${prefix}-${cleanId}` : prefix;
}

/**
 * Automatically generate a URL slug for a Notice from the English Title (or ID fallback).
 */
export function generateNoticeSlug(
  titleEn?: string,
  id?: string,
  legacySlug?: string
): string {
  return buildSlug('notice', titleEn, id, legacySlug);
}

/**
 * Automatically generate a URL slug for an Event from the English Title (or ID fallback).
 */
export function generateEventSlug(
  titleEn?: string,
  id?: string,
  legacySlug?: string
): string {
  return buildSlug('event', titleEn, id, legacySlug);
}

/**
 * Automatically generate a URL slug for an Achievement from the English Title (or ID fallback).
 */
export function generateAchievementSlug(titleEn?: string, id?: string): string {
  return buildSlug('achievement', titleEn, id);
}
