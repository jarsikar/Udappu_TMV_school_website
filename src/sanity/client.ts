'use client';

import { createClient } from 'next-sanity';
import { createImageUrlBuilder } from '@sanity/image-url';
import { useState, useEffect } from 'react';
import { projectId, dataset, apiVersion } from './env';
export { projectId, dataset, apiVersion };
import {
  mockSiteSettings,
  Notice,
  SchoolEvent,
  Achievement,
  SiteSettings,
  GalleryItem,
} from '@/data/mockData';
import {
  DEFAULT_ACADEMICS_DATA,
  type AcademicsPageData,
  type AcademicSectionItem,
  type FacilityItem,
  type ClubItem,
  type SportItem,
} from './defaultAcademicsData';

// Set useCdn: false so newly published documents in /admin appear instantly without caching delays
export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
});

const builder = createImageUrlBuilder(client);

export function urlFor(source: Parameters<typeof builder.image>[0]) {
  return builder.image(source);
}

/**
 * Fetch Notices from live Sanity CMS, mapping fields and prepending at top of mockData
 */
export async function getNotices(): Promise<Notice[]> {
  try {
    const rawNotices = await client.fetch<Array<{
      _id: string;
      category?: string;
      title_ta?: string;
      title_en?: string;
      slug?: string | null;
      date?: string;
      summary_ta?: string;
      summary_en?: string;
      pdfUrl?: string | null;
      pdfFilename?: string | null;
      photos?: string[];
      image?: string;
      attachment?: string;
      images?: string[];
      attachments?: string[];
    }>>(
      `*[_type == "notice"] | order(date desc, _createdAt desc) {
        _id,
        "slug": slug.current,
        category,
        title_ta,
        title_en,
        date,
        summary_ta,
        summary_en,
        "pdfUrl": pdfAttachment.asset->url,
        "pdfFilename": pdfAttachment.asset->originalFilename,
        "photos": photos[].asset->url,
        "image": image.asset->url,
        "attachment": attachment.asset->url,
        "images": images[].asset->url,
        "attachments": attachments[].asset->url
      }`
    );

    if (rawNotices && rawNotices.length > 0) {
      const liveNotices: Notice[] = rawNotices.map((n) => {
        let downloadUrl: string | undefined = undefined;
        if (n.pdfUrl && n.pdfUrl.trim() !== '' && n.pdfUrl !== '#') {
          if (n.pdfUrl.includes('cdn.sanity.io')) {
            const param = n.pdfFilename ? `?dl=${encodeURIComponent(n.pdfFilename)}` : '?dl=';
            downloadUrl = n.pdfUrl.includes('?')
              ? `${n.pdfUrl}&dl=${n.pdfFilename ? encodeURIComponent(n.pdfFilename) : ''}`
              : `${n.pdfUrl}${param}`;
          } else {
            downloadUrl = n.pdfUrl;
          }
        }

        const allPhotos: string[] = [
          ...(n.photos || []),
          ...(n.image ? [n.image] : []),
          ...(n.attachment ? [n.attachment] : []),
          ...(n.images || []),
          ...(n.attachments || []),
        ].filter(Boolean);

        const resolvedSlug = generateNoticeSlug(n.title_en || n.title_ta, n._id, n.slug || undefined);

        return {
          id: n._id,
          slug: resolvedSlug,
          category: (n.category as Notice['category']) || 'General',
          title_ta: n.title_ta || n.title_en || '',
          title_en: n.title_en || n.title_ta || '',
          date: n.date || new Date().toISOString().split('T')[0],
          summary_ta: n.summary_ta || n.summary_en || '',
          summary_en: n.summary_en || n.summary_ta || '',
          pdfUrl: downloadUrl,
          pdfFilename: n.pdfFilename || undefined,
          isUrgentTicker: n.category === 'Urgent',
          photos: allPhotos,
          images: allPhotos,
        };
      });

      return liveNotices;
    }
    return [];
  } catch (err) {
    console.warn('Sanity notices fetch error:', err);
    return [];
  }
}

/**
 * Automatically generate a URL slug for a Notice from the English Title
 * (title_en) slugified into lowercase words with hyphens + a short suffix from _id,
 * falling back to _id if title is missing.
 */
export function generateNoticeSlug(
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

  return cleanId ? `notice-${cleanId}` : 'notice';
}

export async function getNoticeBySlug(slug: string): Promise<Notice | null> {
  const notices = await getNotices();
  if (!notices || notices.length === 0) return null;

  const decoded = decodeURIComponent(slug).toLowerCase().trim();

  return (
    notices.find((n) => {
      if (n.slug && (n.slug === slug || n.slug.toLowerCase() === decoded)) return true;
      if (n.id === slug || n.id.toLowerCase() === decoded) return true;
      const cleanId = (n.id || '').replace(/^drafts\./, '').toLowerCase();
      if (cleanId === decoded) return true;
      const dynamicSlug = generateNoticeSlug(n.title_en, n.id);
      if (dynamicSlug === decoded) return true;
      const idSuffix = cleanId.replace(/[^a-z0-9]/g, '').slice(-6);
      if (idSuffix && decoded.endsWith(idSuffix)) return true;
      return false;
    }) || null
  );
}

/**
 * Automatically generate a URL slug from the English Title (title_en)
 * slugified into lowercase words with hyphens + a short suffix from _id,
 * falling back to _id if title is missing.
 */
export function generateEventSlug(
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

  return cleanId ? `event-${cleanId}` : 'event';
}

/**
 * Automatically generate a URL slug for an Achievement from the English Title
 * (title_en) slugified into lowercase words with hyphens + a short suffix from _id,
 * falling back to _id if title is missing.
 */
export function generateAchievementSlug(
  titleEn?: string,
  id?: string
): string {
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

  return cleanId ? `achievement-${cleanId}` : 'achievement';
}

/**
 * Fetch Events from live Sanity CMS, mapping fields and prepending at top of mockData
 */
export async function getEvents(): Promise<SchoolEvent[]> {
  try {
    const rawEvents = await client.fetch<Array<{
      _id: string;
      slug?: string;
      title_ta?: string;
      title_en?: string;
      eventDate?: string;
      category?: string;
      location_ta?: string;
      location_en?: string;
      summary_ta?: string;
      summary_en?: string;
      article_ta?: string;
      article_en?: string;
      photos?: string[];
      image?: string;
      coverImage?: string;
      highlightPhotos?: string[];
      galleryPhotos?: string[];
      morePhotosUrl?: string;
    }>>(
      `*[_type == "event"] | order(eventDate desc, _createdAt desc) {
        _id,
        "slug": slug.current,
        title_ta,
        title_en,
        eventDate,
        category,
        location_ta,
        location_en,
        summary_ta,
        summary_en,
        article_ta,
        article_en,
        "photos": photos[].asset->url,
        "image": image.asset->url,
        "coverImage": coverImage.asset->url,
        "highlightPhotos": highlightPhotos[].asset->url,
        "galleryPhotos": galleryPhotos[].asset->url,
        morePhotosUrl
      }`
    );

    if (rawEvents && rawEvents.length > 0) {
      const liveEvents: SchoolEvent[] = rawEvents.map((e) => {
        // Collect all photos deduplicated into a clean images array
        const allPhotos: string[] = Array.from(
          new Set(
            [
              ...(e.coverImage ? [e.coverImage] : []),
              ...(e.image ? [e.image] : []),
              ...(e.photos || []),
              ...(e.highlightPhotos || []),
              ...(e.galleryPhotos || []),
            ].filter((u): u is string => Boolean(u && typeof u === 'string' && u.trim() !== ''))
          )
        );

        const coverImage = allPhotos[0] || e.coverImage || e.image || '';

        const eventSlug = generateEventSlug(e.title_en, e._id, e.slug);

        return {
          id: e._id,
          slug: eventSlug,
          title_ta: e.title_ta || e.title_en || '',
          title_en: e.title_en || e.title_ta || '',
          eventDate: e.eventDate || new Date().toISOString().split('T')[0],
          coverImage,
          image: coverImage,
          summary_ta: e.summary_ta || e.article_ta || '',
          summary_en: e.summary_en || e.article_en || '',
          category: (e.category as SchoolEvent['category']) || 'Academics',
          location_ta: e.location_ta || 'பாடசாலை வளாகம்',
          location_en: e.location_en || 'School Campus',
          article_ta: e.article_ta || e.summary_ta || '',
          article_en: e.article_en || e.summary_en || '',
          photos: allPhotos,
          images: allPhotos,
          highlightPhotos: allPhotos,
          galleryPhotos: allPhotos,
          morePhotosUrl: e.morePhotosUrl?.trim() || undefined,
        };
      });

      return liveEvents;
    }
    return [];
  } catch (err) {
    console.warn('Sanity events fetch error:', err);
    return [];
  }
}

/**
 * Fetch Achievements from live Sanity CMS, mapping fields and prepending at top of mockData
 */
export async function getAchievements(): Promise<Achievement[]> {
  try {
    const rawAchievements = await client.fetch<Array<{
      _id: string;
      titleTa?: string;
      titleEn?: string;
      descriptionTa?: string;
      descriptionEn?: string;
      date?: string;
      year?: number;
      photos?: string[];
      photo?: string;
      image?: string;
      coverImage?: string;
      mainImage?: string;
      highlightPhotos?: string[];
      morePhotosUrl?: string;
      // legacy fields
      studentOrTeam_ta?: string;
      studentOrTeam_en?: string;
      competition_ta?: string;
      competition_en?: string;
      awardWon_ta?: string;
      awardWon_en?: string;
      category?: string;
    }>>(
      `*[_type == "achievement"] | order(date desc, year desc, _createdAt desc) {
        _id,
        titleTa,
        titleEn,
        descriptionTa,
        descriptionEn,
        date,
        year,
        studentOrTeam_ta,
        studentOrTeam_en,
        competition_ta,
        competition_en,
        awardWon_ta,
        awardWon_en,
        category,
        "photos": photos[].asset->url,
        "photo": photo.asset->url,
        "image": image.asset->url,
        "coverImage": coverImage.asset->url,
        "mainImage": mainImage.asset->url,
        "highlightPhotos": highlightPhotos[].asset->url,
        morePhotosUrl
      }`
    );

    if (rawAchievements && rawAchievements.length > 0) {
      const liveAchievements: Achievement[] = rawAchievements.map((a) => {
        // Collect all photos deduplicated into a clean images array
        const allPhotos: string[] = Array.from(
          new Set(
            [
              ...(a.photo ? [a.photo] : []),
              ...(a.image ? [a.image] : []),
              ...(a.coverImage ? [a.coverImage] : []),
              ...(a.mainImage ? [a.mainImage] : []),
              ...(a.photos || []),
              ...(a.highlightPhotos || []),
            ].filter((u): u is string => Boolean(u && typeof u === 'string' && u.trim() !== ''))
          )
        );

        const primaryPhoto = allPhotos[0] || '';

        const title_ta =
          a.titleTa ||
          [a.studentOrTeam_ta, a.awardWon_ta].filter(Boolean).join(' - ') ||
          a.titleEn ||
          a.studentOrTeam_en ||
          '';

        const title_en =
          a.titleEn ||
          [a.studentOrTeam_en, a.awardWon_en].filter(Boolean).join(' - ') ||
          a.titleTa ||
          a.studentOrTeam_ta ||
          '';

        const description_ta =
          a.descriptionTa ||
          [a.competition_ta, a.awardWon_ta].filter(Boolean).join(' • ') ||
          a.descriptionEn ||
          '';

        const description_en =
          a.descriptionEn ||
          [a.competition_en, a.awardWon_en].filter(Boolean).join(' • ') ||
          a.descriptionTa ||
          '';

        const date =
          a.date ||
          (a.year ? `${a.year}-01-01` : new Date().toISOString().split('T')[0]);

        return {
          id: a._id,
          slug: generateAchievementSlug(title_en, a._id),
          title_ta,
          title_en,
          description_ta,
          description_en,
          date,
          photos: allPhotos,
          images: allPhotos,
          morePhotosUrl: a.morePhotosUrl?.trim() || undefined,

          // Legacy fields for backwards compatibility
          studentOrTeam_ta: a.studentOrTeam_ta || title_ta,
          studentOrTeam_en: a.studentOrTeam_en || title_en,
          competition_ta: a.competition_ta || description_ta,
          competition_en: a.competition_en || description_en,
          awardWon_ta: a.awardWon_ta || title_ta,
          awardWon_en: a.awardWon_en || title_en,
          category: (a.category as Achievement['category']) || 'academic',
          year: a.year || (a.date ? new Date(a.date).getFullYear() : 2026),
          photo: primaryPhoto,
          image: primaryPhoto,
          highlightPhotos: allPhotos,
        };
      });

      return liveAchievements;
    }
    return [];
  } catch (err) {
    console.warn('Sanity achievements fetch error:', err);
    return [];
  }
}

/**
 * Fetch Site Settings with instant fallback to mockData
 */
export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const settings = await client.fetch<Partial<SiteSettings>>(
      `*[_type == "siteSettings"][0] {
        schoolName_ta,
        schoolName_en,
        motto_ta,
        motto_en,
        principalName_ta,
        principalName_en,
        "principalPhoto": principalPhoto.asset->url,
        principalMessage_ta,
        principalMessage_en,
        phone,
        email,
        address_ta,
        address_en,
        urgentTicker_ta,
        urgentTicker_en,
        totalStudents,
        totalTeachers,
        foundedYear,
        awardsCount
      }`
    );
    if (settings) {
      const cleaned: Partial<SiteSettings> = {};
      (Object.keys(settings) as Array<keyof SiteSettings>).forEach((key) => {
        const val = settings[key];
        if (typeof val === 'string') {
          if (val.trim() !== '') {
            (cleaned as Record<string, unknown>)[key] = val.trim();
          }
        } else if (typeof val === 'number') {
          if (val > 0) {
            (cleaned as Record<string, unknown>)[key] = val;
          }
        } else if (val !== null && val !== undefined) {
          (cleaned as Record<string, unknown>)[key] = val;
        }
      });

      return {
        ...mockSiteSettings,
        ...cleaned,
      } as SiteSettings;
    }
  } catch (err) {
    console.warn('Sanity siteSettings fetch fallback to mockData:', err);
  }
  return mockSiteSettings;
}

/**
 * Fetch Gallery Albums from live Sanity CMS, incorporating event photos
 */
export async function getGallery(): Promise<GalleryItem[]> {
  try {
    const rawEvents = await client.fetch<Array<{
      _id: string;
      title_ta?: string;
      title_en?: string;
      category?: string;
      photos?: string[];
      coverImage?: string;
      highlightPhotos?: string[];
      galleryPhotos?: string[];
    }>>(
      `*[_type == "event" && (defined(photos) || defined(coverImage))] | order(eventDate desc) {
        _id,
        title_ta,
        title_en,
        category,
        "photos": photos[].asset->url,
        "coverImage": coverImage.asset->url,
        "highlightPhotos": highlightPhotos[].asset->url,
        "galleryPhotos": galleryPhotos[].asset->url
      }`
    );

    if (rawEvents && rawEvents.length > 0) {
      const liveAlbums: GalleryItem[] = [];
      for (const e of rawEvents) {
        const photos = [
          ...(e.photos || []),
          ...(e.coverImage ? [e.coverImage] : []),
          ...(e.highlightPhotos && e.highlightPhotos.length > 0
            ? e.highlightPhotos
            : e.galleryPhotos || []),
        ].filter(Boolean);

        if (photos.length === 0) continue;

        liveAlbums.push({
          id: e._id,
          title_ta: e.title_ta || e.title_en || '',
          title_en: e.title_en || e.title_ta || '',
          category:
            e.category === 'Sports'
              ? 'Sports'
              : e.category === 'Co-Curricular'
              ? 'Culture'
              : 'Academics',
          imageUrl: photos[0],
          photosCount: photos.length,
          photos: photos,
        });
      }

      return liveAlbums;
    }
    return [];
  } catch (err) {
    console.warn('Sanity gallery fetch error:', err);
    return [];
  }
}

/* =========================================================================
   React Hooks for dynamic Client-Side rendering and immediate live updates
   ========================================================================= */

export function useLiveNotices() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    getNotices()
      .then((data) => {
        if (mounted) {
          setNotices(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  return { notices, loading };
}

export function useLiveNotice(slug: string) {
  const { notices, loading } = useLiveNotices();
  const decoded = decodeURIComponent(slug).toLowerCase().trim();

  const notice =
    notices.find((n) => {
      if (n.slug && (n.slug === slug || n.slug.toLowerCase() === decoded)) return true;
      if (n.id === slug || n.id.toLowerCase() === decoded) return true;
      const cleanId = (n.id || '').replace(/^drafts\./, '').toLowerCase();
      if (cleanId === decoded) return true;
      const dynamicSlug = generateNoticeSlug(n.title_en, n.id);
      if (dynamicSlug === decoded) return true;
      const idSuffix = cleanId.replace(/[^a-z0-9]/g, '').slice(-6);
      if (idSuffix && decoded.endsWith(idSuffix)) return true;
      return false;
    }) || null;

  return { notice, loading };
}

export function useLiveEvents() {
  const [events, setEvents] = useState<SchoolEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    getEvents()
      .then((data) => {
        if (mounted) {
          setEvents(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  return { events, loading };
}

export function useLiveAchievements() {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    getAchievements()
      .then((data) => {
        if (mounted) {
          setAchievements(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  return { achievements, loading };
}

export function useLiveSiteSettings() {
  const [settings, setSettings] = useState<SiteSettings>(mockSiteSettings);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    getSiteSettings()
      .then((data) => {
        if (mounted) {
          setSettings(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  return { settings, loading };
}

export function useLiveGallery() {
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    getGallery()
      .then((data) => {
        if (mounted) {
          setGallery(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  return { gallery, loading };
}

/**
 * Helper to combine image, photos[], and existing images into a clean, deduplicated URL array.
 */
function combineImages(image?: string, photos?: string[], existingImages?: string[]): string[] {
  const combined = [
    ...(image ? [image] : []),
    ...(photos || []),
    ...(existingImages || []),
  ];
  return Array.from(
    new Set(combined.filter((u): u is string => Boolean(u && typeof u === 'string' && u.trim().length > 0)))
  );
}

/**
 * Fetch Academics Page data: hero singleton + 4 separate document types
 * ordered by `order asc` so the /academics page renders all Sanity edits seamlessly.
 */
export async function getAcademicsPage(): Promise<AcademicsPageData> {
  try {
    const [hero, sections, facilities, clubs, sports] = await Promise.all([
      client.fetch<AcademicsPageData>(
        `*[_type == "academicsPage" && _id == "academicsPage"][0] {
          _id,
          "coverImage": coalesce(coverImage.asset->url, photos[0].asset->url),
          "photos": photos[].asset->url,
          heroTitleTa,
          heroTitleEn,
          heroSubtitleTa,
          heroSubtitleEn
        }`,
        {},
        { next: { revalidate: 10 } }
      ),
      client.fetch<AcademicSectionItem[]>(
        `*[_type == "academicDivision"] | order(order asc) {
          "id": _id,
          "_key": _id,
          order,
          titleTa,
          titleEn,
          gradeBadgeTa,
          gradeBadgeEn,
          descriptionTa,
          descriptionEn,
          subjectsTa,
          subjectsEn,
          "image": coalesce(image.asset->url, photos[0].asset->url),
          "photos": photos[].asset->url
        }`,
        {},
        { next: { revalidate: 10 } }
      ),
      client.fetch<FacilityItem[]>(
        `*[_type == "schoolFacility"] | order(order asc) {
          "id": _id,
          "_key": _id,
          order,
          nameTa,
          nameEn,
          tagTa,
          tagEn,
          descriptionTa,
          descriptionEn,
          featuresTa,
          featuresEn,
          "image": coalesce(image.asset->url, photos[0].asset->url),
          "photos": photos[].asset->url
        }`,
        {},
        { next: { revalidate: 10 } }
      ),
      client.fetch<ClubItem[]>(
        `*[_type == "schoolClub"] | order(order asc) {
          "id": _id,
          "_key": _id,
          order,
          nameTa,
          nameEn,
          categoryTa,
          categoryEn,
          descriptionTa,
          descriptionEn,
          teacherInCharge,
          activitiesTa,
          activitiesEn,
          "image": coalesce(image.asset->url, photos[0].asset->url),
          "photos": photos[].asset->url
        }`,
        {},
        { next: { revalidate: 10 } }
      ),
      client.fetch<SportItem[]>(
        `*[_type == "schoolSport"] | order(order asc) {
          "id": _id,
          "_key": _id,
          order,
          nameTa,
          nameEn,
          descriptionTa,
          descriptionEn,
          achievementsTa,
          achievementsEn,
          "image": coalesce(image.asset->url, photos[0].asset->url),
          "photos": photos[].asset->url
        }`,
        {},
        { next: { revalidate: 10 } }
      ),
    ]);

    const heroPhotos = combineImages(hero?.coverImage, hero?.photos);

    const mappedSections = (sections && sections.length > 0 ? sections : DEFAULT_ACADEMICS_DATA.sections || []).map((s) => {
      const allImgs = combineImages(s.image, s.photos, s.images);
      return {
        ...s,
        image: allImgs[0] || s.image,
        images: allImgs,
      };
    });

    const mappedFacilities = (facilities && facilities.length > 0 ? facilities : DEFAULT_ACADEMICS_DATA.facilities || []).map((f) => {
      const allImgs = combineImages(f.image, f.photos, f.images);
      return {
        ...f,
        image: allImgs[0] || f.image,
        images: allImgs,
      };
    });

    const mappedClubs = (clubs && clubs.length > 0 ? clubs : DEFAULT_ACADEMICS_DATA.clubs || []).map((c) => {
      const allImgs = combineImages(c.image, c.photos, c.images);
      return {
        ...c,
        image: allImgs[0] || c.image,
        images: allImgs,
      };
    });

    const mappedSports = (sports && sports.length > 0 ? sports : DEFAULT_ACADEMICS_DATA.sports || []).map((sp) => {
      const allImgs = combineImages(sp.image, sp.photos, sp.images);
      return {
        ...sp,
        image: allImgs[0] || sp.image,
        images: allImgs,
      };
    });

    return {
      _id: hero?._id,
      coverImage: heroPhotos[0] || hero?.coverImage || undefined,
      photos: heroPhotos,
      images: heroPhotos,
      heroTitleTa: hero?.heroTitleTa?.trim() || DEFAULT_ACADEMICS_DATA.heroTitleTa,
      heroTitleEn: hero?.heroTitleEn?.trim() || DEFAULT_ACADEMICS_DATA.heroTitleEn,
      heroSubtitleTa: hero?.heroSubtitleTa?.trim() || DEFAULT_ACADEMICS_DATA.heroSubtitleTa,
      heroSubtitleEn: hero?.heroSubtitleEn?.trim() || DEFAULT_ACADEMICS_DATA.heroSubtitleEn,
      sections: mappedSections,
      facilities: mappedFacilities,
      clubs: mappedClubs,
      sports: mappedSports,
    };
  } catch (err) {
    console.warn('Sanity academicsPage fetch error, falling back to defaults:', err);
  }

  return DEFAULT_ACADEMICS_DATA;
}

export function useLiveAcademicsPage() {
  const [data, setData] = useState<AcademicsPageData>(DEFAULT_ACADEMICS_DATA);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    getAcademicsPage()
      .then((res) => {
        if (mounted) {
          setData(res);
          setLoading(false);
        }
      })
      .catch(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  return { data, loading };
}

