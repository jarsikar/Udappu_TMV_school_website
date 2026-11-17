import { NextResponse } from 'next/server';
import { createClient } from 'next-sanity';
import { projectId, dataset, apiVersion } from '@/sanity/env';
import { DEFAULT_ACADEMICS_DATA } from '@/sanity/defaultAcademicsData';

export async function GET(request: Request) {
  return handleSeed(request);
}

export async function POST(request: Request) {
  return handleSeed(request);
}

async function handleSeed(request: Request) {
  const url = new URL(request.url);
  const forceOverwrite = url.searchParams.get('overwrite') === 'true';

  const token = process.env.SANITY_API_TOKEN;

  if (!token) {
    return NextResponse.json({
      success: false,
      message:
        'SANITY_API_TOKEN is not set. Load defaults directly in Sanity Studio via the Teacher Action Bar.',
      defaultData: DEFAULT_ACADEMICS_DATA,
    });
  }

  const writeClient = createClient({ projectId, dataset, apiVersion, useCdn: false, token });

  try {
    const transaction = writeClient.transaction();

    // ── academicsPage singleton (hero only) ──────────────────────────────
    const heroPayload = {
      _id: 'academicsPage',
      _type: 'academicsPage',
      heroTitleTa: DEFAULT_ACADEMICS_DATA.heroTitleTa,
      heroTitleEn: DEFAULT_ACADEMICS_DATA.heroTitleEn,
      heroSubtitleTa: DEFAULT_ACADEMICS_DATA.heroSubtitleTa,
      heroSubtitleEn: DEFAULT_ACADEMICS_DATA.heroSubtitleEn,
    };
    if (forceOverwrite) {
      transaction.createOrReplace(heroPayload);
    } else {
      transaction.createIfNotExists(heroPayload);
    }

    // ── Academic Divisions ───────────────────────────────────────────────
    const divisionIds = ['division-primary', 'division-junior', 'division-ol', 'division-al'];
    (DEFAULT_ACADEMICS_DATA.sections || []).forEach((sec, idx) => {
      const divDoc = {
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
      };
      if (forceOverwrite) {
        transaction.createOrReplace(divDoc);
      } else {
        transaction.createIfNotExists(divDoc);
      }
    });

    // ── School Facilities ────────────────────────────────────────────────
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
    (DEFAULT_ACADEMICS_DATA.facilities || []).forEach((fac, idx) => {
      const facId = facilityIdMap[fac._key] || `facility-${idx + 1}`;
      const facDoc = {
        _id: facId,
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
      };
      if (forceOverwrite) {
        transaction.createOrReplace(facDoc);
      } else {
        transaction.createIfNotExists(facDoc);
      }
    });

    // ── Clubs & Societies ────────────────────────────────────────────────
    const clubIdMap: Record<string, string> = {
      'club-kala': 'club-kala',
      'club-social-science': 'club-social-science',
      'club-commerce': 'club-commerce',
      'club-english': 'club-english',
      'club-science': 'club-science',
      'club-maths': 'club-maths',
    };
    (DEFAULT_ACADEMICS_DATA.clubs || []).forEach((club, idx) => {
      const clubId = clubIdMap[club._key] || `club-${idx + 1}`;
      const clubDoc = {
        _id: clubId,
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
      };
      if (forceOverwrite) {
        transaction.createOrReplace(clubDoc);
      } else {
        transaction.createIfNotExists(clubDoc);
      }
    });

    // ── Sports & Athletics ───────────────────────────────────────────────
    const sportIdMap: Record<string, string> = {
      'sport-football': 'sport-football',
      'sport-athletics': 'sport-athletics',
      'sport-cricket': 'sport-cricket',
      'sport-badminton': 'sport-badminton',
    };
    (DEFAULT_ACADEMICS_DATA.sports || []).forEach((sport, idx) => {
      const sportId = sportIdMap[sport._key] || `sport-${idx + 1}`;
      const sportDoc = {
        _id: sportId,
        _type: 'schoolSport',
        order: idx + 1,
        nameTa: sport.nameTa,
        nameEn: sport.nameEn,
        descriptionTa: sport.descriptionTa,
        descriptionEn: sport.descriptionEn,
        achievementsTa: sport.achievementsTa,
        achievementsEn: sport.achievementsEn,
      };
      if (forceOverwrite) {
        transaction.createOrReplace(sportDoc);
      } else {
        transaction.createIfNotExists(sportDoc);
      }
    });

    const result = await transaction.commit();

    return NextResponse.json({
      success: true,
      message: `Successfully seeded ${result.results?.length ?? 0} Academics documents into Sanity CMS.`,
    });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    return NextResponse.json(
      { success: false, error: errorMsg },
      { status: 500 }
    );
  }
}
