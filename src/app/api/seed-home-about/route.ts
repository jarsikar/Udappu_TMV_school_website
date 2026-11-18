import { NextResponse } from 'next/server';
import { createClient } from 'next-sanity';
import { projectId, dataset, apiVersion } from '@/sanity/env';
import {
  DEFAULT_HOME_PAGE_DATA,
  DEFAULT_ABOUT_PAGE_DATA,
} from '@/sanity/defaultHomeAboutData';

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
        'SANITY_API_TOKEN is not set in environment or .env.local. You can load or edit defaults directly in Sanity Studio (/admin).',
      homeDefaults: DEFAULT_HOME_PAGE_DATA,
      aboutDefaults: DEFAULT_ABOUT_PAGE_DATA,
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
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const existingSettings = await writeClient.fetch<any>(
      `*[_type in ["siteSettings", "schoolSettings"]][0]`
    );

    const legacyPrincipalPhoto = existingSettings?.principalPhoto?.asset
      ? { _type: 'image', asset: existingSettings.principalPhoto.asset }
      : undefined;

    const tx = writeClient.transaction();

    const homeDoc = {
      _id: 'homePage',
      _type: 'homePage',
      heroBadgeTa: DEFAULT_HOME_PAGE_DATA.heroBadgeTa,
      heroBadgeEn: DEFAULT_HOME_PAGE_DATA.heroBadgeEn,
      heroTitleTa: existingSettings?.schoolName_ta || DEFAULT_HOME_PAGE_DATA.heroTitleTa,
      heroTitleEn: existingSettings?.schoolName_en || DEFAULT_HOME_PAGE_DATA.heroTitleEn,
      heroSubtitleTa: DEFAULT_HOME_PAGE_DATA.heroSubtitleTa,
      heroSubtitleEn: DEFAULT_HOME_PAGE_DATA.heroSubtitleEn,
      mottoTa: 'ஓது - உணர் - ஒழுகு',
      mottoEn: 'Learn • Realize • Practice',
      heroCtaPrimaryLabelTa: DEFAULT_HOME_PAGE_DATA.heroCtaPrimaryLabelTa,
      heroCtaPrimaryLabelEn: DEFAULT_HOME_PAGE_DATA.heroCtaPrimaryLabelEn,
      heroCtaPrimaryUrl: DEFAULT_HOME_PAGE_DATA.heroCtaPrimaryUrl,
      heroCtaSecondaryLabelTa: DEFAULT_HOME_PAGE_DATA.heroCtaSecondaryLabelTa,
      heroCtaSecondaryLabelEn: DEFAULT_HOME_PAGE_DATA.heroCtaSecondaryLabelEn,
      heroCtaSecondaryUrl: DEFAULT_HOME_PAGE_DATA.heroCtaSecondaryUrl,
      admissionsEnabled: true,
      admissionsBadgeTa: DEFAULT_HOME_PAGE_DATA.admissionsBadgeTa,
      admissionsBadgeEn: DEFAULT_HOME_PAGE_DATA.admissionsBadgeEn,
      admissionsTitleTa: DEFAULT_HOME_PAGE_DATA.admissionsTitleTa,
      admissionsTitleEn: DEFAULT_HOME_PAGE_DATA.admissionsTitleEn,
      admissionsDescriptionTa: DEFAULT_HOME_PAGE_DATA.admissionsDescriptionTa,
      admissionsDescriptionEn: DEFAULT_HOME_PAGE_DATA.admissionsDescriptionEn,
      admissionsButtonLabelTa: DEFAULT_HOME_PAGE_DATA.admissionsButtonLabelTa,
      admissionsButtonLabelEn: DEFAULT_HOME_PAGE_DATA.admissionsButtonLabelEn,
      admissionsUrl: DEFAULT_HOME_PAGE_DATA.admissionsUrl,
      statCards: DEFAULT_HOME_PAGE_DATA.statCards.map((sc, i) => ({
        _key: `stat-${i + 1}`,
        ...sc,
      })),
      principalBadgeTa: DEFAULT_HOME_PAGE_DATA.principalBadgeTa,
      principalBadgeEn: DEFAULT_HOME_PAGE_DATA.principalBadgeEn,
      principalHeadingTa: DEFAULT_HOME_PAGE_DATA.principalHeadingTa,
      principalHeadingEn: DEFAULT_HOME_PAGE_DATA.principalHeadingEn,
      principalQuoteTa: DEFAULT_HOME_PAGE_DATA.principalQuoteTa,
      principalQuoteEn: DEFAULT_HOME_PAGE_DATA.principalQuoteEn,
      principalMessageTa: existingSettings?.principalMessage_ta || DEFAULT_HOME_PAGE_DATA.principalMessageTa,
      principalMessageEn: existingSettings?.principalMessage_en || DEFAULT_HOME_PAGE_DATA.principalMessageEn,
      principalNameTa: existingSettings?.principalName_ta || DEFAULT_HOME_PAGE_DATA.principalNameTa,
      principalNameEn: existingSettings?.principalName_en || DEFAULT_HOME_PAGE_DATA.principalNameEn,
      principalDesignationTa: DEFAULT_HOME_PAGE_DATA.principalDesignationTa,
      principalDesignationEn: DEFAULT_HOME_PAGE_DATA.principalDesignationEn,
      ...(legacyPrincipalPhoto ? { principalPhoto: legacyPrincipalPhoto } : {}),
      principalCtaLabelTa: DEFAULT_HOME_PAGE_DATA.principalCtaLabelTa,
      principalCtaLabelEn: DEFAULT_HOME_PAGE_DATA.principalCtaLabelEn,
      schoolNameTa: existingSettings?.schoolName_ta || DEFAULT_HOME_PAGE_DATA.schoolNameTa,
      schoolNameEn: existingSettings?.schoolName_en || DEFAULT_HOME_PAGE_DATA.schoolNameEn,
      addressTa: existingSettings?.address_ta || DEFAULT_HOME_PAGE_DATA.addressTa,
      addressEn: existingSettings?.address_en || DEFAULT_HOME_PAGE_DATA.addressEn,
      phone: existingSettings?.phone || DEFAULT_HOME_PAGE_DATA.phone,
      email: existingSettings?.email || DEFAULT_HOME_PAGE_DATA.email,
      censusNo: DEFAULT_HOME_PAGE_DATA.censusNo,
      schoolId: DEFAULT_HOME_PAGE_DATA.schoolId,
      foundedYear: existingSettings?.foundedYear || DEFAULT_HOME_PAGE_DATA.foundedYear,
      urgentTickerTa: existingSettings?.urgentTicker_ta || DEFAULT_HOME_PAGE_DATA.urgentTickerTa,
      urgentTickerEn: existingSettings?.urgentTicker_en || DEFAULT_HOME_PAGE_DATA.urgentTickerEn,
      officeHoursRows: DEFAULT_HOME_PAGE_DATA.officeHoursRows.map((r, i) => ({
        _key: `hours-${i + 1}`,
        ...r,
      })),
    };

    const aboutDoc = {
      _id: 'aboutPage',
      _type: 'aboutPage',
      badgeTa: DEFAULT_ABOUT_PAGE_DATA.badgeTa,
      badgeEn: DEFAULT_ABOUT_PAGE_DATA.badgeEn,
      heroTitleTa: DEFAULT_ABOUT_PAGE_DATA.heroTitleTa,
      heroTitleEn: DEFAULT_ABOUT_PAGE_DATA.heroTitleEn,
      heroSubtitleTa: DEFAULT_ABOUT_PAGE_DATA.heroSubtitleTa,
      heroSubtitleEn: DEFAULT_ABOUT_PAGE_DATA.heroSubtitleEn,
      visionHeadingTa: DEFAULT_ABOUT_PAGE_DATA.visionHeadingTa,
      visionHeadingEn: DEFAULT_ABOUT_PAGE_DATA.visionHeadingEn,
      visionStatementTa: DEFAULT_ABOUT_PAGE_DATA.visionStatementTa,
      visionStatementEn: DEFAULT_ABOUT_PAGE_DATA.visionStatementEn,
      missionHeadingTa: DEFAULT_ABOUT_PAGE_DATA.missionHeadingTa,
      missionHeadingEn: DEFAULT_ABOUT_PAGE_DATA.missionHeadingEn,
      missionStatementTa: DEFAULT_ABOUT_PAGE_DATA.missionStatementTa,
      missionStatementEn: DEFAULT_ABOUT_PAGE_DATA.missionStatementEn,
      messageHeadingTa: DEFAULT_ABOUT_PAGE_DATA.messageHeadingTa,
      messageHeadingEn: DEFAULT_ABOUT_PAGE_DATA.messageHeadingEn,
      messageQuoteTa: DEFAULT_ABOUT_PAGE_DATA.messageQuoteTa,
      messageQuoteEn: DEFAULT_ABOUT_PAGE_DATA.messageQuoteEn,
      fullMessageTa: DEFAULT_ABOUT_PAGE_DATA.fullMessageTa,
      fullMessageEn: DEFAULT_ABOUT_PAGE_DATA.fullMessageEn,
      mottoPillars: DEFAULT_ABOUT_PAGE_DATA.mottoPillars.map((p, i) => ({
        _key: `pillar-${i + 1}`,
        ...p,
      })),
      milestones: DEFAULT_ABOUT_PAGE_DATA.milestones.map((m, i) => ({
        _key: `milestone-${i + 1}`,
        ...m,
      })),
      registryCards: DEFAULT_ABOUT_PAGE_DATA.registryCards.map((rc, i) => ({
        _key: `reg-${i + 1}`,
        titleTa: rc.titleTa,
        titleEn: rc.titleEn,
        subtitleTa: rc.subtitleTa,
        subtitleEn: rc.subtitleEn,
        icon: rc.icon,
        rows: rc.rows.map((row, rIdx) => ({
          _key: `row-${rIdx + 1}`,
          ...row,
        })),
      })),
      anthemTitleTa: DEFAULT_ABOUT_PAGE_DATA.anthemTitleTa,
      anthemTitleEn: DEFAULT_ABOUT_PAGE_DATA.anthemTitleEn,
      anthemSubtitleTa: DEFAULT_ABOUT_PAGE_DATA.anthemSubtitleTa,
      anthemSubtitleEn: DEFAULT_ABOUT_PAGE_DATA.anthemSubtitleEn,
      anthemAuthorTa: DEFAULT_ABOUT_PAGE_DATA.anthemAuthorTa,
      anthemAuthorEn: DEFAULT_ABOUT_PAGE_DATA.anthemAuthorEn,
      lyricsTa: DEFAULT_ABOUT_PAGE_DATA.lyricsTa,
      lyricsEn: DEFAULT_ABOUT_PAGE_DATA.lyricsEn,
      summaryTa: DEFAULT_ABOUT_PAGE_DATA.summaryTa,
      summaryEn: DEFAULT_ABOUT_PAGE_DATA.summaryEn,
    };

    if (forceOverwrite) {
      tx.createOrReplace(homeDoc);
      tx.createOrReplace(aboutDoc);
    } else {
      tx.createIfNotExists(homeDoc);
      tx.createIfNotExists(aboutDoc);
    }

    await tx.commit();

    return NextResponse.json({
      success: true,
      message: 'Successfully seeded homePage & aboutPage documents into Sanity CMS.',
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}
