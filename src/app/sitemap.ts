import type { MetadataRoute } from 'next';
import { createClient } from '@sanity/client';
import { projectId, dataset, apiVersion } from '@/sanity/env';
import {
  generateNoticeSlug,
  generateEventSlug,
  generateAchievementSlug,
} from '@/sanity/slugs';

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.udapputmv.edu.lk'
).replace(/\/+$/, '');

interface SanitySitemapDoc {
  _id: string;
  _type: 'notice' | 'event' | 'achievement';
  _updatedAt?: string;
  slug?: string | null;
  title_ta?: string;
  title_en?: string;
  titleTa?: string;
  titleEn?: string;
  studentOrTeam_ta?: string;
  studentOrTeam_en?: string;
  awardWon_ta?: string;
  awardWon_en?: string;
  date?: string;
  eventDate?: string;
}

const STATIC_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
}> = [
  { path: '', changeFrequency: 'daily', priority: 1.0 },
  { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/academics', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/notices', changeFrequency: 'daily', priority: 0.9 },
  { path: '/events', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/achievements', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/contact', changeFrequency: 'monthly', priority: 0.7 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${siteUrl}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  let dynamicEntries: MetadataRoute.Sitemap = [];

  try {
    const client = createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: false,
    });

    const docs = await client.fetch<SanitySitemapDoc[]>(
      `*[_type in ["notice", "event", "achievement"] && !(_id in path("drafts.**"))] | order(_updatedAt desc) {
        _id,
        _type,
        _updatedAt,
        "slug": slug.current,
        title_ta,
        title_en,
        titleTa,
        titleEn,
        studentOrTeam_ta,
        studentOrTeam_en,
        awardWon_ta,
        awardWon_en,
        date,
        eventDate
      }`
    );

    if (Array.isArray(docs)) {
      dynamicEntries = docs.map((doc) => {
        const lastModified = doc._updatedAt || doc.eventDate || doc.date;

        if (doc._type === 'notice') {
          const slug = generateNoticeSlug(
            doc.title_en || doc.title_ta,
            doc._id,
            doc.slug || undefined
          );
          return {
            url: `${siteUrl}/notices/${encodeURIComponent(slug)}`,
            ...(lastModified ? { lastModified } : {}),
            changeFrequency: 'weekly' as const,
            priority: 0.7,
          };
        }

        if (doc._type === 'event') {
          const slug = generateEventSlug(
            doc.title_en,
            doc._id,
            doc.slug || undefined
          );
          return {
            url: `${siteUrl}/events/${encodeURIComponent(slug)}`,
            ...(lastModified ? { lastModified } : {}),
            changeFrequency: 'monthly' as const,
            priority: 0.7,
          };
        }

        const titleEn =
          doc.titleEn ||
          [doc.studentOrTeam_en, doc.awardWon_en].filter(Boolean).join(' - ') ||
          doc.titleTa ||
          doc.studentOrTeam_ta ||
          '';
        const slug = generateAchievementSlug(titleEn, doc._id);
        return {
          url: `${siteUrl}/achievements/${encodeURIComponent(slug)}`,
          ...(lastModified ? { lastModified } : {}),
          changeFrequency: 'monthly' as const,
          priority: 0.7,
        };
      });
    }
  } catch (error) {
    console.warn('[Sitemap] Failed to fetch dynamic Sanity routes:', error);
  }

  return [...staticEntries, ...dynamicEntries];
}
