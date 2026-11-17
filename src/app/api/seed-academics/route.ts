import { NextResponse } from 'next/server';
import { createClient } from 'next-sanity';
import {
  projectId,
  dataset,
  apiVersion,
} from '@/sanity/env';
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
        'SANITY_API_TOKEN is not set in environment variables. You can still load default data directly in Sanity Studio (/admin) using the "📥 Load Default Academics Data" button in the Academics top action bar.',
      defaultData: DEFAULT_ACADEMICS_DATA,
    });
  }

  const writeClient = createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: false,
    token,
  });

  try {
    const existing = await writeClient.getDocument('academicsPage');

    if (existing && !forceOverwrite) {
      // Check if sections, facilities, clubs, sports are empty
      const hasSections = Array.isArray(existing.sections) && existing.sections.length > 0;
      const hasFacilities = Array.isArray(existing.facilities) && existing.facilities.length > 0;
      const hasClubs = Array.isArray(existing.clubs) && existing.clubs.length > 0;
      const hasSports = Array.isArray(existing.sports) && existing.sports.length > 0;

      if (hasSections && hasFacilities && hasClubs && hasSports) {
        return NextResponse.json({
          success: true,
          message:
            'academicsPage document already exists with content in Sanity. Add ?overwrite=true to force reset.',
          document: existing,
        });
      }

      // Fill in only missing fields
      const patchData: Record<string, unknown> = {};
      if (!hasSections) patchData.sections = DEFAULT_ACADEMICS_DATA.sections;
      if (!hasFacilities) patchData.facilities = DEFAULT_ACADEMICS_DATA.facilities;
      if (!hasClubs) patchData.clubs = DEFAULT_ACADEMICS_DATA.clubs;
      if (!hasSports) patchData.sports = DEFAULT_ACADEMICS_DATA.sports;
      if (!existing.heroTitleTa) patchData.heroTitleTa = DEFAULT_ACADEMICS_DATA.heroTitleTa;
      if (!existing.heroTitleEn) patchData.heroTitleEn = DEFAULT_ACADEMICS_DATA.heroTitleEn;
      if (!existing.heroSubtitleTa) patchData.heroSubtitleTa = DEFAULT_ACADEMICS_DATA.heroSubtitleTa;
      if (!existing.heroSubtitleEn) patchData.heroSubtitleEn = DEFAULT_ACADEMICS_DATA.heroSubtitleEn;

      const updated = await writeClient
        .patch('academicsPage')
        .set(patchData)
        .commit();

      return NextResponse.json({
        success: true,
        message: 'Successfully populated missing Academics sections in Sanity.',
        document: updated,
      });
    }

    const payload = {
      _id: 'academicsPage',
      _type: 'academicsPage',
      ...DEFAULT_ACADEMICS_DATA,
    };

    const doc = await writeClient.createOrReplace(payload);

    return NextResponse.json({
      success: true,
      message: 'Successfully seeded academicsPage into Sanity CMS.',
      document: doc,
    });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    return NextResponse.json(
      {
        success: false,
        error: errorMsg,
        message: 'Failed to write academicsPage to Sanity. Check your SANITY_API_TOKEN permissions.',
      },
      { status: 500 }
    );
  }
}
