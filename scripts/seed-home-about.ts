#!/usr/bin/env node

/**
 * scripts/seed-home-about.ts
 *
 * One-time idempotent seed script that reads any existing schoolSettings / siteSettings
 * and populates the `homePage` and `aboutPage` singleton documents in Sanity CMS.
 *
 * Ensures:
 *   - Strictly using "பணிக்கூற்று" for Tamil Mission
 *   - Zero "Type 1C" or "7.8 Acres" text anywhere
 *   - Official 3 Pillars: Learn • Realize • Practice / ஓது - உணர் - ஒழுகு
 *
 * Usage:
 *   npx tsx scripts/seed-home-about.ts
 *   SANITY_API_TOKEN="your-write-token" npx tsx scripts/seed-home-about.ts
 */

import { createClient } from '@sanity/client';
import fs from 'fs';
import {
  DEFAULT_HOME_PAGE_DATA,
  DEFAULT_ABOUT_PAGE_DATA,
} from '../src/sanity/defaultHomeAboutData';

let token = process.env.SANITY_API_TOKEN;
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '2x82k58u';
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

if (!token && fs.existsSync('.env.local')) {
  const envContent = fs.readFileSync('.env.local', 'utf-8');
  for (const line of envContent.split('\n')) {
    const match = line.match(/^\s*SANITY_API_TOKEN\s*=\s*["']?([^"'\r\n]+)["']?/);
    if (match) {
      token = match[1].trim();
      break;
    }
  }
}

async function seed() {
  console.log('🚀 Starting Home & About Us page Sanity seeding...');
  console.log(`   Project ID: ${projectId} | Dataset: ${dataset}`);

  if (!token) {
    console.log('⚠️  SANITY_API_TOKEN not found in .env.local or environment.');
    console.log('ℹ️  The schemas, types, and fallback defaults are active on the website.');
    console.log('   When you open Sanity Studio (/admin), you can also seed or publish directly.\n');
    return;
  }

  const client = createClient({
    projectId,
    dataset,
    apiVersion: '2025-01-01',
    useCdn: false,
    token,
  });

  try {
    // 1. Fetch any existing legacy siteSettings / schoolSettings
    console.log('🔍 Checking existing siteSettings in Sanity...');
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const existingSettings = await client.fetch<any>(
      `*[_type in ["siteSettings", "schoolSettings"]][0]`
    );

    const legacyPrincipalPhoto = existingSettings?.principalPhoto?.asset
      ? { _type: 'image', asset: existingSettings.principalPhoto.asset }
      : undefined;

    // 2. Prepare Home Page document payload
    console.log('📦 Preparing homePage singleton payload...');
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

      // Admissions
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

      // Stat Cards
      statCards: DEFAULT_HOME_PAGE_DATA.statCards.map((sc, i) => ({
        _key: `stat-${i + 1}`,
        ...sc,
      })),

      // Principal Message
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

      // School Contact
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

    // 3. Prepare About Page document payload
    console.log('📦 Preparing aboutPage singleton payload...');
    const aboutDoc = {
      _id: 'aboutPage',
      _type: 'aboutPage',
      badgeTa: DEFAULT_ABOUT_PAGE_DATA.badgeTa,
      badgeEn: DEFAULT_ABOUT_PAGE_DATA.badgeEn,
      heroTitleTa: DEFAULT_ABOUT_PAGE_DATA.heroTitleTa,
      heroTitleEn: DEFAULT_ABOUT_PAGE_DATA.heroTitleEn,
      heroSubtitleTa: DEFAULT_ABOUT_PAGE_DATA.heroSubtitleTa,
      heroSubtitleEn: DEFAULT_ABOUT_PAGE_DATA.heroSubtitleEn,

      // Vision
      visionHeadingTa: DEFAULT_ABOUT_PAGE_DATA.visionHeadingTa,
      visionHeadingEn: DEFAULT_ABOUT_PAGE_DATA.visionHeadingEn,
      visionStatementTa: DEFAULT_ABOUT_PAGE_DATA.visionStatementTa,
      visionStatementEn: DEFAULT_ABOUT_PAGE_DATA.visionStatementEn,

      // Mission — strictly பணிக்கூற்று and NO Type 1C or 7.8 Acres
      missionHeadingTa: DEFAULT_ABOUT_PAGE_DATA.missionHeadingTa,
      missionHeadingEn: DEFAULT_ABOUT_PAGE_DATA.missionHeadingEn,
      missionStatementTa: DEFAULT_ABOUT_PAGE_DATA.missionStatementTa,
      missionStatementEn: DEFAULT_ABOUT_PAGE_DATA.missionStatementEn,

      // Principal Full Message
      messageHeadingTa: DEFAULT_ABOUT_PAGE_DATA.messageHeadingTa,
      messageHeadingEn: DEFAULT_ABOUT_PAGE_DATA.messageHeadingEn,
      messageQuoteTa: DEFAULT_ABOUT_PAGE_DATA.messageQuoteTa,
      messageQuoteEn: DEFAULT_ABOUT_PAGE_DATA.messageQuoteEn,
      fullMessageTa: DEFAULT_ABOUT_PAGE_DATA.fullMessageTa,
      fullMessageEn: DEFAULT_ABOUT_PAGE_DATA.fullMessageEn,

      // Motto Pillars (01, 02, 03)
      mottoPillars: DEFAULT_ABOUT_PAGE_DATA.mottoPillars.map((p, i) => ({
        _key: `pillar-${i + 1}`,
        ...p,
      })),

      // Historical Milestones
      milestones: DEFAULT_ABOUT_PAGE_DATA.milestones.map((m, i) => ({
        _key: `milestone-${i + 1}`,
        ...m,
      })),

      // Registry Cards (zero Type 1C or 7.8 Acres)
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

      // School Anthem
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

    console.log('💾 Writing documents to Sanity...');
    const tx = client.transaction();
    tx.createOrReplace(homeDoc);
    tx.createOrReplace(aboutDoc);
    await tx.commit();

    console.log('✅ Successfully seeded homePage & aboutPage documents into Sanity CMS!');
  } catch (err) {
    console.error('❌ Failed to seed Sanity CMS:', err);
  }
}

seed();
