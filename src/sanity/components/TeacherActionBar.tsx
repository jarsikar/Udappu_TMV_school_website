'use client';

/**
 * TeacherActionBar — a prominent top banner injected at the top of every document form
 * via sanity.config.ts → document.components.unstable_layout.
 *
 * Renders 3 large, clear bilingual buttons in plain sight:
 *   1. 🌐 Auto-Translate (தானியங்கி மொழிபெயர்ப்பு) + animated progress bar & success banner
 *   2. 🗑️ Delete Post (பதிவை நீக்கு) + confirmation dialog
 *   3. ➕ Add New Item (புதிய பதிவு சேர்க்க) using Sanity router
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  useClient,
  useDocumentOperation,
  useEditState,
  type DocumentLayoutProps,
} from 'sanity';
import { useRouter } from 'sanity/router';
import { DEFAULT_ACADEMICS_DATA } from '../defaultAcademicsData';

type BarState = 'idle' | 'translating' | 'success' | 'error' | 'deleting' | 'confirm-delete';

const LEGACY_FIELDS_TO_UNSET = [
  'coverImage',
  'highlightPhotos',
  'mainImage',
  'image',
  'images',
  'gallery',
  'galleryPhotos',
  'photo',
  'slug',
  'studentNameTa',
  'studentNameEn',
  'competitionTa',
  'competitionEn',
  'awardTa',
  'awardEn',
  'grade',
  'level',
  'studentOrTeam_ta',
  'studentOrTeam_en',
  'competition_ta',
  'competition_en',
  'awardWon_ta',
  'awardWon_en',
  'year',
  'attachment',
  'attachments',
];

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

const SUPPORTED_TYPES = [
  'homePage',
  'aboutPage',
  'heroSection',
  'statCard',
  'principalSection',
  'contactInfo',
  'aboutHeaderVision',
  'mottoPillar',
  'historicalMilestone',
  'registryCard',
  'schoolAnthem',
  'notice',
  'event',
  'achievement',
  'siteSettings',
  'academicsPage',
  'academicDivision',
  'schoolFacility',
  'schoolClub',
  'schoolSport',
];

const TYPE_LABELS: Record<string, { ta: string; en: string }> = {
  homePage: { ta: 'முகப்புப் பக்கம்', en: 'Home Page' },
  aboutPage: { ta: 'எம்மைப் பற்றி', en: 'About Us Page' },
  heroSection: { ta: 'முகப்பு & சேர்க்கை', en: 'Hero & Admissions' },
  statCard: { ta: 'முக்கிய விபரம்', en: 'Statistics Card' },
  principalSection: { ta: 'அதிபர் உரை', en: "Principal's Message" },
  contactInfo: { ta: 'தொடர்பு & அலுவலகம்', en: 'Contact & Office' },
  aboutHeaderVision: { ta: 'தொலைநோக்கு & பணிக்கூற்று', en: 'Vision & Mission' },
  mottoPillar: { ta: 'வழிகாட்டும் தூண்', en: 'Guiding Pillar' },
  historicalMilestone: { ta: 'வரலாற்று மைல்கல்', en: 'Milestone' },
  registryCard: { ta: 'பதிவு விபரம்', en: 'Registry Card' },
  schoolAnthem: { ta: 'கல்லூரி கீதம்', en: 'School Anthem' },
  contactMessage: { ta: 'தொடர்புச் செய்தி', en: 'Contact Message' },
  notice: { ta: 'அறிவித்தல்', en: 'Notice' },
  event: { ta: 'நிகழ்வு', en: 'Event' },
  achievement: { ta: 'சாதனை', en: 'Achievement' },
  siteSettings: { ta: 'பாடசாலை விபரங்கள்', en: 'School Settings' },
  academicsPage: { ta: 'கல்வி மற்றும் வளாகம்', en: 'Academics & Campus' },
  academicDivision: { ta: 'கல்விப் பிரிவு', en: 'Academic Division' },
  schoolFacility: { ta: 'வளாக வசதி', en: 'School Facility' },
  schoolClub: { ta: 'மன்றம்', en: 'Club & Society' },
  schoolSport: { ta: 'விளையாட்டு', en: 'Sport & Athletics' },
};

function getDocumentPairs(schemaType: string, doc: Record<string, unknown>): Array<[string, string]> {
  const pairs = new Map<string, string>();
  const predefined = SCHEMA_FIELD_PAIRS[schemaType] || [];
  for (const [ta, en] of predefined) {
    pairs.set(ta, en);
  }
  for (const key of Object.keys(doc)) {
    if (schemaType === 'event' && (key === 'summary_ta' || key === 'summaryTa')) {
      continue;
    }
    if (key.endsWith('_ta')) {
      const enKey = key.replace(/_ta$/, '_en');
      if (!pairs.has(key)) pairs.set(key, enKey);
    } else if (key.endsWith('Ta')) {
      const enKey = key.replace(/Ta$/, 'En');
      if (!pairs.has(key)) pairs.set(key, enKey);
    }
  }
  return Array.from(pairs.entries());
}

// ─── Styles ──────────────────────────────────────────────────────────────────

const wrapperStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
  width: '100%',
  overflow: 'hidden',
};

const barStyle: React.CSSProperties = {
  background: 'linear-gradient(135deg, #3B000E 0%, #800020 60%, #5A0016 100%)',
  borderBottom: '3px solid #D4AF37',
  padding: '12px 18px',
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
  flexShrink: 0,
  zIndex: 30,
  boxShadow: '0 4px 14px rgba(0,0,0,0.28)',
};

const headerRowStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  flexWrap: 'wrap',
  gap: '10px',
};

const titleTextStyle: React.CSSProperties = {
  color: '#FDE68A',
  fontWeight: 800,
  fontSize: '12.5px',
  letterSpacing: '0.4px',
};

const btnRowStyle: React.CSSProperties = {
  display: 'flex',
  gap: '8px',
  flexWrap: 'wrap',
  alignItems: 'center',
};

const baseBtn: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  padding: '8px 14px',
  borderRadius: '9px',
  border: 'none',
  cursor: 'pointer',
  fontWeight: 700,
  fontSize: '12.5px',
  fontFamily: 'inherit',
  transition: 'opacity 0.15s, transform 0.1s',
  whiteSpace: 'nowrap',
};

const translateBtnStyle: React.CSSProperties = {
  ...baseBtn,
  background: 'linear-gradient(135deg, #F59E0B, #D4AF37)',
  color: '#1F0007',
  boxShadow: '0 2px 10px rgba(212,175,55,0.4)',
};

const deleteBtnStyle: React.CSSProperties = {
  ...baseBtn,
  background: 'rgba(220, 38, 38, 0.22)',
  color: '#FECACA',
  border: '1.5px solid rgba(248, 113, 113, 0.55)',
};

const createBtnStyle: React.CSSProperties = {
  ...baseBtn,
  background: 'rgba(255, 255, 255, 0.12)',
  color: '#FEF3C7',
  border: '1.5px solid rgba(253, 230, 138, 0.45)',
};

const progressBarOuter: React.CSSProperties = {
  background: 'rgba(0,0,0,0.38)',
  borderRadius: '99px',
  height: '9px',
  overflow: 'hidden',
  border: '1px solid rgba(212,175,55,0.35)',
};

const statusMsgStyle: React.CSSProperties = {
  color: '#FEF3C7',
  fontSize: '12px',
  fontWeight: 600,
};

const successBannerStyle: React.CSSProperties = {
  background: 'rgba(22, 163, 74, 0.25)',
  border: '1.5px solid rgba(74, 222, 128, 0.6)',
  borderRadius: '9px',
  padding: '9px 14px',
  color: '#DCFCE7',
  fontSize: '12.5px',
  fontWeight: 700,
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
};

const errorBannerStyle: React.CSSProperties = {
  background: 'rgba(220, 38, 38, 0.25)',
  border: '1.5px solid rgba(248, 113, 113, 0.6)',
  borderRadius: '9px',
  padding: '9px 14px',
  color: '#FEE2E2',
  fontSize: '12.5px',
  fontWeight: 700,
};

const modalOverlayStyle: React.CSSProperties = {
  position: 'fixed',
  inset: 0,
  background: 'rgba(0,0,0,0.65)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 9999,
  backdropFilter: 'blur(4px)',
};

const modalBoxStyle: React.CSSProperties = {
  background: '#1E080D',
  border: '2px solid #D4AF37',
  borderRadius: '16px',
  padding: '26px 28px',
  maxWidth: '460px',
  width: '90vw',
  boxShadow: '0 20px 60px rgba(0,0,0,0.65)',
  textAlign: 'center',
};

// ─── Component ───────────────────────────────────────────────────────────────

export function TeacherActionBar(props: DocumentLayoutProps) {
  const { documentId, documentType, renderDefault } = props;
  const router = useRouter();
  const client = useClient({ apiVersion: '2025-01-01' });
  const editState = useEditState(documentId, documentType);
  const { patch, delete: deleteOp } = useDocumentOperation(documentId, documentType);

  const [state, setState] = useState<BarState>('idle');
  const [progress, setProgress] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');
  const [overwriteExisting, setOverwriteExisting] = useState(false);
  const [overwriteDirection, setOverwriteDirection] = useState<'ta-to-en' | 'en-to-ta'>('ta-to-en');

  const isSupported = SUPPORTED_TYPES.includes(documentType);
  const typeLabel = TYPE_LABELS[documentType] || { ta: documentType, en: documentType };

  // Animate progress bar smoothly through 15% -> 40% -> 80% while translating
  useEffect(() => {
    if (state !== 'translating') return;
    const t0 = setTimeout(() => setProgress(15), 20);
    const t1 = setTimeout(() => setProgress(40), 300);
    const t2 = setTimeout(() => setProgress(80), 900);
    return () => {
      clearTimeout(t0);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [state]);

  const migratedDocIdRef = useRef<string | null>(null);

  // ─── Automatic Seamless Migration of Legacy Fields & Photos ────────────────
  useEffect(() => {
    if (!['event', 'achievement', 'notice'].includes(documentType)) return;

    const doc = (editState.draft || editState.published) as Record<string, unknown> | null;
    if (!doc) return;

    // Run once per loaded document
    if (migratedDocIdRef.current === documentId) return;

    // Identify which legacy fields are currently present on this document
    const candidateLegacyFields = [...LEGACY_FIELDS_TO_UNSET];
    if (documentType === 'event') {
      candidateLegacyFields.push('summary_ta', 'summary_en', 'summaryTa', 'summaryEn');
    }

    const fieldsToUnset = candidateLegacyFields.filter(
      (field) => field in doc && doc[field] !== undefined
    );

    // If an existing event only had summary_ta / summary_en filled and empty article_ta / article_en,
    // seamlessly copy the summary into the article field before unsetting so zero text is lost!
    const contentUpdates: Record<string, unknown> = {};
    if (documentType === 'event') {
      const artTa = typeof doc.article_ta === 'string' ? doc.article_ta.trim() : '';
      const sumTa =
        typeof doc.summary_ta === 'string'
          ? doc.summary_ta.trim()
          : typeof doc.summaryTa === 'string'
          ? doc.summaryTa.trim()
          : '';
      if (!artTa && sumTa) {
        contentUpdates.article_ta = sumTa;
      }

      const artEn = typeof doc.article_en === 'string' ? doc.article_en.trim() : '';
      const sumEn =
        typeof doc.summary_en === 'string'
          ? doc.summary_en.trim()
          : typeof doc.summaryEn === 'string'
          ? doc.summaryEn.trim()
          : '';
      if (!artEn && sumEn) {
        contentUpdates.article_en = sumEn;
      }
    }

    const existingPhotos = Array.isArray(doc.photos) ? doc.photos : [];
    let migratedPhotos: Array<Record<string, unknown>> = [...existingPhotos];

    // If photos array is empty or undefined, collect images from legacy fields
    if (existingPhotos.length === 0) {
      const rawLegacyImages: Array<Record<string, unknown>> = [];

      // Single image legacy fields
      for (const key of ['coverImage', 'mainImage', 'image', 'photo', 'attachment']) {
        const val = doc[key];
        if (val && typeof val === 'object' && ('asset' in val || '_type' in val)) {
          rawLegacyImages.push(val as Record<string, unknown>);
        }
      }

      // Array image legacy fields
      for (const key of ['highlightPhotos', 'images', 'gallery', 'galleryPhotos', 'attachments']) {
        const arr = doc[key];
        if (Array.isArray(arr)) {
          for (const item of arr) {
            if (item && typeof item === 'object' && ('asset' in item || '_type' in item)) {
              rawLegacyImages.push(item as Record<string, unknown>);
            }
          }
        }
      }

      if (rawLegacyImages.length > 0) {
        migratedPhotos = rawLegacyImages.map((img, idx) => ({
          ...img,
          _type: 'image',
          _key: (img as Record<string, unknown>)._key || `migrated_${Date.now()}_${idx}`,
        }));
      }
    }

    const patches: Array<Record<string, unknown>> = [];

    const setPayload: Record<string, unknown> = { ...contentUpdates };
    if (existingPhotos.length === 0 && migratedPhotos.length > 0) {
      setPayload.photos = migratedPhotos;
    }

    if (Object.keys(setPayload).length > 0) {
      patches.push({ set: setPayload });
    }

    // Unset all obsolete legacy fields found
    if (fieldsToUnset.length > 0) {
      patches.push({ unset: fieldsToUnset });
    }

    if (patches.length > 0 && !patch.disabled) {
      migratedDocIdRef.current = documentId;
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        patch.execute(patches as any);
      } catch (err) {
        console.warn('Auto-migration of legacy fields failed:', err);
      }
    } else {
      migratedDocIdRef.current = documentId;
    }
  }, [documentId, documentType, editState.draft, editState.published, patch]);

  // ─── Automatic Seed for Academics if collections are empty ────────────────
  useEffect(() => {
    const isAcademics = [
      'academicsPage',
      'academicDivision',
      'schoolFacility',
      'schoolClub',
      'schoolSport',
    ].includes(documentType);
    if (!isAcademics) return;
    if (migratedDocIdRef.current === `auto-seeded-${documentType}`) return;

    client
      .fetch<number>('count(*[_type == "academicDivision"])')
      .then(async (count) => {
        if (count === 0) {
          migratedDocIdRef.current = `auto-seeded-${documentType}`;
          try {
            const heroPayload = {
              _id: 'academicsPage',
              _type: 'academicsPage',
              heroTitleTa: DEFAULT_ACADEMICS_DATA.heroTitleTa,
              heroTitleEn: DEFAULT_ACADEMICS_DATA.heroTitleEn,
              heroSubtitleTa: DEFAULT_ACADEMICS_DATA.heroSubtitleTa,
              heroSubtitleEn: DEFAULT_ACADEMICS_DATA.heroSubtitleEn,
            };

            const divisionIds = ['division-primary', 'division-junior', 'division-ol', 'division-al'];
            const divisionDocs = (DEFAULT_ACADEMICS_DATA.sections || []).map((sec, idx) => ({
              _id: divisionIds[idx] || `division-${idx + 1}`,
              _type: 'academicDivision',
              order: idx + 1,
              titleTa: sec.titleTa,
              titleEn: sec.titleEn,
              gradeBadgeTa: sec.gradeBadgeTa,
              gradeBadgeEn: sec.gradeBadgeEn,
              descriptionTa: sec.descriptionTa,
              descriptionEn: sec.descriptionEn,
              subjectsTa: sec.subjectsTa,
              subjectsEn: sec.subjectsEn,
            }));

            const facilityIdMap: Record<string, string> = {
              'fac-science-labs': 'facility-science-lab',
              'fac-ict-center': 'facility-ict',
              'fac-library': 'facility-library',
              'fac-english-unit': 'facility-english-unit',
              'fac-aesthetics': 'facility-aesthetics',
              'fac-main-hall': 'facility-main-hall',
              'fac-two-story': 'facility-two-story',
              'fac-sports': 'facility-sports',
              'fac-children-park': 'facility-children-park',
              'fac-kovil-mandapam': 'facility-kovil',
            };
            const facilityDocs = (DEFAULT_ACADEMICS_DATA.facilities || []).map((fac, idx) => ({
              _id: facilityIdMap[fac._key] || `facility-${idx + 1}`,
              _type: 'schoolFacility',
              order: idx + 1,
              nameTa: fac.nameTa,
              nameEn: fac.nameEn,
              tagTa: fac.tagTa,
              tagEn: fac.tagEn,
              descriptionTa: fac.descriptionTa,
              descriptionEn: fac.descriptionEn,
              featuresTa: fac.featuresTa,
              featuresEn: fac.featuresEn,
            }));

            const clubIdMap: Record<string, string> = {
              'club-kala': 'club-kala',
              'club-social-science': 'club-social-science',
              'club-commerce': 'club-commerce',
              'club-english': 'club-english',
              'club-science': 'club-science',
              'club-maths': 'club-maths',
            };
            const clubDocs = (DEFAULT_ACADEMICS_DATA.clubs || []).map((club, idx) => ({
              _id: clubIdMap[club._key] || `club-${idx + 1}`,
              _type: 'schoolClub',
              order: idx + 1,
              nameTa: club.nameTa,
              nameEn: club.nameEn,
              categoryTa: club.categoryTa,
              categoryEn: club.categoryEn,
              descriptionTa: club.descriptionTa,
              descriptionEn: club.descriptionEn,
              teacherInCharge: club.teacherInCharge,
              activitiesTa: club.activitiesTa,
              activitiesEn: club.activitiesEn,
            }));

            const sportIdMap: Record<string, string> = {
              'sport-football': 'sport-football',
              'sport-athletics': 'sport-athletics',
              'sport-cricket': 'sport-cricket',
              'sport-badminton': 'sport-badminton',
            };
            const sportDocs = (DEFAULT_ACADEMICS_DATA.sports || []).map((sport, idx) => ({
              _id: sportIdMap[sport._key] || `sport-${idx + 1}`,
              _type: 'schoolSport',
              order: idx + 1,
              nameTa: sport.nameTa,
              nameEn: sport.nameEn,
              descriptionTa: sport.descriptionTa,
              descriptionEn: sport.descriptionEn,
              achievementsTa: sport.achievementsTa,
              achievementsEn: sport.achievementsEn,
            }));

            const allDocs = [heroPayload, ...divisionDocs, ...facilityDocs, ...clubDocs, ...sportDocs];
            const tx = client.transaction();
            for (const d of allDocs) {
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              tx.createIfNotExists(d as any);
            }
            await tx.commit();
            console.log('✅ Auto-seeded Academics documents into Sanity');
          } catch (autoErr) {
            console.warn('Auto-seed check failed:', autoErr);
          }
        }
      })
      .catch((err) => {
        console.warn('Could not check academicDivision count:', err);
      });
  }, [client, documentType]);

  const handleSeedAcademics = useCallback(async () => {
    const isAcademics = [
      'academicsPage',
      'academicDivision',
      'schoolFacility',
      'schoolClub',
      'schoolSport',
    ].includes(documentType);
    if (!isAcademics) return;

    if (
      typeof window !== 'undefined' &&
      !window.confirm(
        'தற்போதைய அனைத்து கல்வி விபரங்களையும் (4 கல்விப் பிரிவுகள், 10 வளாக வசதிகள், 6 மன்றங்கள், 4 விளையாட்டுக்கள், மற்றும் முகப்புத் தகவல்கள்) Sanity தளத்தில் சேர்க்க/புதுப்பிக்க விரும்புகிறீர்களா?\n\nLoad and populate all default Academics data into Sanity (4 divisions, 10 facilities, 6 clubs, 4 sports, and hero details)?'
      )
    ) {
      return;
    }

    setState('translating');
    setErrorMsg('');

    try {
      const heroPayload = {
        _id: 'academicsPage',
        _type: 'academicsPage',
        heroTitleTa: DEFAULT_ACADEMICS_DATA.heroTitleTa,
        heroTitleEn: DEFAULT_ACADEMICS_DATA.heroTitleEn,
        heroSubtitleTa: DEFAULT_ACADEMICS_DATA.heroSubtitleTa,
        heroSubtitleEn: DEFAULT_ACADEMICS_DATA.heroSubtitleEn,
      };

      const divisionIds = ['division-primary', 'division-junior', 'division-ol', 'division-al'];
      const divisionDocs = (DEFAULT_ACADEMICS_DATA.sections || []).map((sec, idx) => ({
        _id: divisionIds[idx] || `division-${idx + 1}`,
        _type: 'academicDivision',
        order: idx + 1,
        titleTa: sec.titleTa,
        titleEn: sec.titleEn,
        gradeBadgeTa: sec.gradeBadgeTa,
        gradeBadgeEn: sec.gradeBadgeEn,
        descriptionTa: sec.descriptionTa,
        descriptionEn: sec.descriptionEn,
        subjectsTa: sec.subjectsTa,
        subjectsEn: sec.subjectsEn,
      }));

      const facilityIdMap: Record<string, string> = {
        'fac-science-labs': 'facility-science-lab',
        'fac-ict-center': 'facility-ict',
        'fac-library': 'facility-library',
        'fac-english-unit': 'facility-english-unit',
        'fac-aesthetics': 'facility-aesthetics',
        'fac-main-hall': 'facility-main-hall',
        'fac-two-story': 'facility-two-story',
        'fac-sports': 'facility-sports',
        'fac-children-park': 'facility-children-park',
        'fac-kovil-mandapam': 'facility-kovil',
      };
      const facilityDocs = (DEFAULT_ACADEMICS_DATA.facilities || []).map((fac, idx) => ({
        _id: facilityIdMap[fac._key] || `facility-${idx + 1}`,
        _type: 'schoolFacility',
        order: idx + 1,
        nameTa: fac.nameTa,
        nameEn: fac.nameEn,
        tagTa: fac.tagTa,
        tagEn: fac.tagEn,
        descriptionTa: fac.descriptionTa,
        descriptionEn: fac.descriptionEn,
        featuresTa: fac.featuresTa,
        featuresEn: fac.featuresEn,
      }));

      const clubIdMap: Record<string, string> = {
        'club-kala': 'club-kala',
        'club-social-science': 'club-social-science',
        'club-commerce': 'club-commerce',
        'club-english': 'club-english',
        'club-science': 'club-science',
        'club-maths': 'club-maths',
      };
      const clubDocs = (DEFAULT_ACADEMICS_DATA.clubs || []).map((club, idx) => ({
        _id: clubIdMap[club._key] || `club-${idx + 1}`,
        _type: 'schoolClub',
        order: idx + 1,
        nameTa: club.nameTa,
        nameEn: club.nameEn,
        categoryTa: club.categoryTa,
        categoryEn: club.categoryEn,
        descriptionTa: club.descriptionTa,
        descriptionEn: club.descriptionEn,
        teacherInCharge: club.teacherInCharge,
        activitiesTa: club.activitiesTa,
        activitiesEn: club.activitiesEn,
      }));

      const sportIdMap: Record<string, string> = {
        'sport-football': 'sport-football',
        'sport-athletics': 'sport-athletics',
        'sport-cricket': 'sport-cricket',
        'sport-badminton': 'sport-badminton',
      };
      const sportDocs = (DEFAULT_ACADEMICS_DATA.sports || []).map((sport, idx) => ({
        _id: sportIdMap[sport._key] || `sport-${idx + 1}`,
        _type: 'schoolSport',
        order: idx + 1,
        nameTa: sport.nameTa,
        nameEn: sport.nameEn,
        descriptionTa: sport.descriptionTa,
        descriptionEn: sport.descriptionEn,
        achievementsTa: sport.achievementsTa,
        achievementsEn: sport.achievementsEn,
      }));

      const allDocs = [heroPayload, ...divisionDocs, ...facilityDocs, ...clubDocs, ...sportDocs];

      const tx = client.transaction();
      for (const d of allDocs) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        tx.createOrReplace(d as any);
      }
      await tx.commit();

      if (documentType === 'academicsPage' && !patch.disabled) {
        patch.execute([{ set: heroPayload }]);
      }

      setState('success');
      setTimeout(() => setState('idle'), 5000);
    } catch (err: unknown) {
      console.error('Error seeding Academics data:', err);
      setErrorMsg(err instanceof Error ? err.message : String(err));
      setState('error');
      setTimeout(() => setState('idle'), 7000);
    }
  }, [client, documentType, patch]);

  const handleTranslate = useCallback(async () => {
    const doc = ((editState.draft || editState.published || {}) as Record<string, unknown>);
    const pairs = getDocumentPairs(documentType, doc);

    const taToEnFields: Record<string, string> = {};
    const enToTaFields: Record<string, string> = {};
    const taSourceContext: Record<string, string> = {};
    const enSourceContext: Record<string, string> = {};

    for (const [taKey, enKey] of pairs) {
      const taVal = typeof doc[taKey] === 'string' ? (doc[taKey] as string).trim() : '';
      const enVal = typeof doc[enKey] === 'string' ? (doc[enKey] as string).trim() : '';

      if (taVal) taSourceContext[taKey] = taVal;
      if (enVal) enSourceContext[enKey] = enVal;

      if (overwriteExisting) {
        if (overwriteDirection === 'ta-to-en' && taVal) {
          taToEnFields[enKey] = taVal;
        } else if (overwriteDirection === 'en-to-ta' && enVal) {
          enToTaFields[taKey] = enVal;
        }
      } else {
        if (taVal && !enVal) taToEnFields[enKey] = taVal;
        else if (enVal && !taVal) enToTaFields[taKey] = enVal;
      }
    }

    const arrayPairs = SCHEMA_ARRAY_PAIRS[documentType] || [];
    for (const [taKey, enKey] of arrayPairs) {
      const taArr = Array.isArray(doc[taKey]) ? (doc[taKey] as string[]) : [];
      const enArr = Array.isArray(doc[enKey]) ? (doc[enKey] as string[]) : [];
      const taText = taArr.join('\n').trim();
      const enText = enArr.join('\n').trim();

      if (taText) taSourceContext[taKey] = taText;
      if (enText) enSourceContext[enKey] = enText;

      if (overwriteExisting) {
        if (overwriteDirection === 'ta-to-en' && taText) {
          taToEnFields[`__array__${enKey}`] = taText;
        } else if (overwriteDirection === 'en-to-ta' && enText) {
          enToTaFields[`__array__${taKey}`] = enText;
        }
      } else {
        if (taText && !enText) {
          taToEnFields[`__array__${enKey}`] = taText;
        } else if (enText && !taText) {
          enToTaFields[`__array__${taKey}`] = enText;
        }
      }
    }

    // For academicsPage, also traverse sections, facilities, clubs, sports
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const updatedSections: any[] = Array.isArray(doc.sections) ? JSON.parse(JSON.stringify(doc.sections)) : [];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const updatedFacilities: any[] = Array.isArray(doc.facilities) ? JSON.parse(JSON.stringify(doc.facilities)) : [];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const updatedClubs: any[] = Array.isArray(doc.clubs) ? JSON.parse(JSON.stringify(doc.clubs)) : [];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const updatedSports: any[] = Array.isArray(doc.sports) ? JSON.parse(JSON.stringify(doc.sports)) : [];

    if (documentType === 'academicsPage') {
      const arrayConfigs = [
        {
          name: 'sections',
          arr: updatedSections,
          pairs: [
            ['titleTa', 'titleEn'],
            ['gradeBadgeTa', 'gradeBadgeEn'],
            ['descriptionTa', 'descriptionEn'],
          ],
        },
        {
          name: 'facilities',
          arr: updatedFacilities,
          pairs: [
            ['nameTa', 'nameEn'],
            ['tagTa', 'tagEn'],
            ['descriptionTa', 'descriptionEn'],
          ],
        },
        {
          name: 'clubs',
          arr: updatedClubs,
          pairs: [
            ['nameTa', 'nameEn'],
            ['categoryTa', 'categoryEn'],
            ['descriptionTa', 'descriptionEn'],
          ],
        },
        {
          name: 'sports',
          arr: updatedSports,
          pairs: [
            ['nameTa', 'nameEn'],
            ['descriptionTa', 'descriptionEn'],
            ['achievementsTa', 'achievementsEn'],
          ],
        },
      ];

      for (const config of arrayConfigs) {
        config.arr.forEach((item: Record<string, unknown>, idx: number) => {
          for (const [taKey, enKey] of config.pairs) {
            const taVal = typeof item[taKey] === 'string' ? (item[taKey] as string).trim() : '';
            const enVal = typeof item[enKey] === 'string' ? (item[enKey] as string).trim() : '';
            const keyPrefix = `${config.name}__${idx}__`;

            if (taVal) taSourceContext[`${keyPrefix}${taKey}`] = taVal;
            if (enVal) enSourceContext[`${keyPrefix}${enKey}`] = enVal;

            if (overwriteExisting) {
              if (overwriteDirection === 'ta-to-en' && taVal) {
                taToEnFields[`${keyPrefix}${enKey}`] = taVal;
              } else if (overwriteDirection === 'en-to-ta' && enVal) {
                enToTaFields[`${keyPrefix}${taKey}`] = enVal;
              }
            } else {
              if (taVal && !enVal) taToEnFields[`${keyPrefix}${enKey}`] = taVal;
              else if (enVal && !taVal) enToTaFields[`${keyPrefix}${taKey}`] = enVal;
            }
          }
        });
      }
    }

    const total = Object.keys(taToEnFields).length + Object.keys(enToTaFields).length;
    if (total === 0) {
      setErrorMsg(
        overwriteExisting
          ? 'மீண்டும் மொழிபெயர்க்க மூல மொழிப் பகுதிகள் நிரப்பப்பட்டிருக்க வேண்டும். / Please fill in the source language fields first.'
          : 'ஒரு மொழியில் தகவலை நிரப்பிவிட்டு மற்றைய மொழி காலியாக இருந்தால் (அல்லது Re-translate தெரிவு செய்தால்) தானியங்கி மொழிபெயர்ப்பு செய்யப்படும். / Clear target fields (or check "Re-translate existing") and click Auto-Translate.'
      );
      setState('error');
      setTimeout(() => setState('idle'), 6000);
      return;
    }

    const baseContext = {
      documentType,
      category: typeof doc.category === 'string' ? doc.category : undefined,
      date:
        typeof doc.date === 'string'
          ? doc.date
          : typeof doc.eventDate === 'string'
          ? doc.eventDate
          : undefined,
    };

    setState('translating');
    setErrorMsg('');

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
              throw new Error(errData.details || errData.error || `HTTP ${res.status}`);
            }
            const data = (await res.json()) as { translatedFields?: Record<string, string> };
            if (data.translatedFields) Object.assign(mergedUpdates, data.translatedFields);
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
              throw new Error(errData.details || errData.error || `HTTP ${res.status}`);
            }
            const data = (await res.json()) as { translatedFields?: Record<string, string> };
            if (data.translatedFields) Object.assign(mergedUpdates, data.translatedFields);
          })()
        );
      }

      await Promise.all(requests);

      // Immediately patch live Sanity draft inside form UI
      const finalUpdates: Record<string, unknown> = {};
      let hasArrayUpdates = false;

      for (const [key, val] of Object.entries(mergedUpdates)) {
        if (key.startsWith('__array__')) {
          const fieldName = key.replace('__array__', '');
          finalUpdates[fieldName] = val
            .split('\n')
            .map((s) => s.trim().replace(/^[-*•\d.]+\s*/, ''))
            .filter((s) => s.length > 0);
        } else if (key.includes('__')) {
          const [arrName, idxStr, fieldName] = key.split('__');
          const idx = parseInt(idxStr, 10);
          if (!isNaN(idx)) {
            hasArrayUpdates = true;
            if (arrName === 'sections' && updatedSections[idx]) {
              updatedSections[idx][fieldName] = val;
            } else if (arrName === 'facilities' && updatedFacilities[idx]) {
              updatedFacilities[idx][fieldName] = val;
            } else if (arrName === 'clubs' && updatedClubs[idx]) {
              updatedClubs[idx][fieldName] = val;
            } else if (arrName === 'sports' && updatedSports[idx]) {
              updatedSports[idx][fieldName] = val;
            }
          }
        } else {
          finalUpdates[key] = val;
        }
      }

      if (hasArrayUpdates) {
        if (updatedSections.length > 0) finalUpdates.sections = updatedSections;
        if (updatedFacilities.length > 0) finalUpdates.facilities = updatedFacilities;
        if (updatedClubs.length > 0) finalUpdates.clubs = updatedClubs;
        if (updatedSports.length > 0) finalUpdates.sports = updatedSports;
      }

      patch.execute([{ set: finalUpdates }]);

      setProgress(100);
      setState('success');
      setTimeout(() => setState('idle'), 9000);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : String(err));
      setState('error');
    }
  }, [editState.draft, editState.published, documentType, patch, overwriteExisting, overwriteDirection]);

  const handleDeleteConfirmed = useCallback(async () => {
    setState('deleting');
    try {
      const cleanId = documentId.replace(/^drafts\./, '');
      const draftId = `drafts.${cleanId}`;

      if (!deleteOp.disabled) {
        deleteOp.execute();
      } else {
        await client
          .transaction()
          .delete(draftId)
          .delete(cleanId)
          .commit({ visibility: 'async' });
      }

      setState('idle');
      router.navigateIntent('edit', { id: cleanId, type: documentType });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : String(err));
      setState('error');
    }
  }, [documentId, documentType, deleteOp, client, router]);

  const handleCreateNew = useCallback(() => {
    router.navigateIntent('create', { type: documentType });
  }, [router, documentType]);

  if (!isSupported) {
    return renderDefault(props);
  }

  return React.createElement(
    'div',
    { style: wrapperStyle },

    // ─── Prominent Top Teacher Action Bar ─────────────────────────────────
    React.createElement(
      'div',
      { style: barStyle },

      React.createElement(
        'div',
        { style: headerRowStyle },

        React.createElement(
          'div',
          { style: titleTextStyle },
          `📝 ${typeLabel.ta} (${typeLabel.en})`
        ),

        React.createElement(
          'div',
          { style: btnRowStyle },

          // a) Primary Button — Auto-Translate
          React.createElement(
            'button',
            {
              type: 'button',
              className: 'tmv-action-btn',
              style: { ...translateBtnStyle, opacity: state === 'translating' ? 0.7 : 1 },
              disabled: state === 'translating',
              onClick: handleTranslate,
              title: overwriteExisting
                ? 'Re-translate and overwrite target language fields with fresh contextual AI phrasing'
                : 'Fill missing Tamil or English fields automatically with Gemini AI',
            },
            overwriteExisting
              ? '🔄 Re-Translate & Overwrite (மீண்டும் மொழிபெயர்)'
              : '🌐 Auto-Translate (தானியங்கி மொழிபெயர்ப்பு)'
          ),

          // a.2) Load Current Academics Data (for any Academics document)
          [
            'academicsPage',
            'academicDivision',
            'schoolFacility',
            'schoolClub',
            'schoolSport',
          ].includes(documentType) &&
            React.createElement(
              'button',
              {
                type: 'button',
                className: 'tmv-action-btn',
                style: {
                  ...baseBtn,
                  background: 'linear-gradient(135deg, #10B981, #059669)',
                  color: '#FFFFFF',
                  boxShadow: '0 2px 10px rgba(16, 185, 129, 0.4)',
                },
                disabled: state === 'translating',
                onClick: handleSeedAcademics,
                title: 'Populate or restore all default school academic divisions, facilities, clubs, and sports',
              },
              '📥 Load Current Academics Data (தற்போதைய தகவல்களை ஏற்று)'
            ),

          // b) Danger Button — Delete Post (excluded for singletons)
          !['siteSettings', 'academicsPage'].includes(documentType) &&
            React.createElement(
              'button',
              {
                type: 'button',
                className: 'tmv-action-btn',
                style: deleteBtnStyle,
                disabled: state === 'deleting',
                onClick: () => setState('confirm-delete'),
                title: 'Delete this post permanently',
              },
              '🗑️ Delete Post (பதிவை நீக்கு)'
            ),

          // c) Create Button — Add New Item (excluded for singletons)
          !['siteSettings', 'academicsPage'].includes(documentType) &&
            React.createElement(
              'button',
              {
                type: 'button',
                className: 'tmv-action-btn',
                style: createBtnStyle,
                onClick: handleCreateNew,
                title: `Open a new blank ${typeLabel.en}`,
              },
              '➕ Add New Item (புதிய பதிவு சேர்க்க)'
            )
        )
      ),

      // ─── Re-translate / Overwrite Option Row ──────────────────────────────
      React.createElement(
        'div',
        {
          style: {
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '10px',
            paddingTop: '2px',
          },
        },
        React.createElement(
          'label',
          {
            style: {
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              color: '#FDE68A',
              fontSize: '11.5px',
              fontWeight: 600,
              cursor: 'pointer',
              userSelect: 'none',
            },
          },
          React.createElement('input', {
            type: 'checkbox',
            checked: overwriteExisting,
            onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
              setOverwriteExisting(e.target.checked),
            style: { accentColor: '#F59E0B', width: '14px', height: '14px', cursor: 'pointer' },
          }),
          '🔄 Re-translate & overwrite existing fields (ஏற்கனவே உள்ள மொழிபெயர்ப்பையும் புதுப்பி)'
        ),

        overwriteExisting &&
          React.createElement(
            'div',
            {
              style: {
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                background: 'rgba(0,0,0,0.28)',
                padding: '2px',
                borderRadius: '7px',
                border: '1px solid rgba(253, 230, 138, 0.3)',
              },
            },
            React.createElement(
              'button',
              {
                type: 'button',
                onClick: () => setOverwriteDirection('ta-to-en'),
                style: {
                  border: 'none',
                  borderRadius: '5px',
                  padding: '3px 9px',
                  fontSize: '11px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  background:
                    overwriteDirection === 'ta-to-en' ? '#F59E0B' : 'transparent',
                  color: overwriteDirection === 'ta-to-en' ? '#3B000E' : '#FEF3C7',
                },
              },
              'தமிழ் ➔ English'
            ),
            React.createElement(
              'button',
              {
                type: 'button',
                onClick: () => setOverwriteDirection('en-to-ta'),
                style: {
                  border: 'none',
                  borderRadius: '5px',
                  padding: '3px 9px',
                  fontSize: '11px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  background:
                    overwriteDirection === 'en-to-ta' ? '#F59E0B' : 'transparent',
                  color: overwriteDirection === 'en-to-ta' ? '#3B000E' : '#FEF3C7',
                },
              },
              'English ➔ தமிழ்'
            )
          )
      ),

      // Animated Progress Bar while translating (0% -> 40% -> 80% -> 100%)
      state === 'translating' &&
        React.createElement(
          'div',
          { style: { display: 'flex', flexDirection: 'column', gap: '6px' } },
          React.createElement(
            'div',
            { style: statusMsgStyle },
            `AI மூலம் மொழிபெயர்க்கப்படுகிறது... தயவுசெய்து காத்திருக்கவும் / Translating with Gemini AI... Please wait... (${progress}%)`
          ),
          React.createElement(
            'div',
            { style: progressBarOuter },
            React.createElement('div', {
              style: {
                height: '100%',
                width: `${progress}%`,
                background: 'linear-gradient(90deg, #F59E0B, #FDE68A)',
                borderRadius: '99px',
                transition: 'width 0.45s ease',
              },
            })
          )
        ),

      // Green Success Banner
      state === 'success' &&
        React.createElement(
          'div',
          { style: successBannerStyle },
          '✅ மொழிபெயர்ப்பு முடிந்தது! / Translation Complete — Please review & click Publish'
        ),

      // Error Banner
      state === 'error' &&
        React.createElement(
          'div',
          { style: errorBannerStyle },
          `❌ ${errorMsg}`
        ),

      // Deleting status
      state === 'deleting' &&
        React.createElement(
          'div',
          { style: statusMsgStyle },
          '🗑️ பதிவு நீக்கப்படுகிறது... / Deleting document...'
        )
    ),

    // ─── Confirmation Modal for Delete ────────────────────────────────────
    state === 'confirm-delete' &&
      React.createElement(
        'div',
        { style: modalOverlayStyle, onClick: () => setState('idle') },
        React.createElement(
          'div',
          { style: modalBoxStyle, onClick: (e: React.MouseEvent) => e.stopPropagation() },
          React.createElement('div', { style: { fontSize: '34px', marginBottom: '10px' } }, '🗑️'),
          React.createElement(
            'h2',
            { style: { color: '#FECACA', fontWeight: 800, fontSize: '16px', marginBottom: '10px', lineHeight: 1.4 } },
            'Are you sure you want to delete this item? / இந்தப் பதிவை நிச்சயமாக நீக்க விரும்புகிறீர்களா?'
          ),
          React.createElement(
            'p',
            { style: { color: '#E5E7EB', fontSize: '12.5px', marginBottom: '20px', lineHeight: 1.6 } },
            'வெளியிடப்பட்ட பதிவு மற்றும் வரைவு இரண்டும் நிரந்தரமாக நீக்கப்படும். Both draft and published versions will be permanently deleted.'
          ),
          React.createElement(
            'div',
            { style: { display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' } },
            React.createElement(
              'button',
              {
                type: 'button',
                style: { ...baseBtn, background: '#DC2626', color: '#fff', padding: '10px 20px' },
                onClick: handleDeleteConfirmed,
              },
              '🗑️ ஆம், நீக்குக (Yes, Delete)'
            ),
            React.createElement(
              'button',
              {
                type: 'button',
                style: { ...baseBtn, background: '#374151', color: '#F3F4F6', border: '1px solid #6B7280', padding: '10px 20px' },
                onClick: () => setState('idle'),
              },
              '❌ ரத்து செய்க (Cancel)'
            )
          )
        )
      ),

    // ─── Default Sanity Document Form below ───────────────────────────────
    React.createElement(
      'div',
      { style: { flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden' } },
      renderDefault(props)
    )
  );
}
