#!/usr/bin/env node

/**
 * scripts/seed-sidebar-sections.ts
 *
 * One-time idempotent seed script that seeds all individual section singletons:
 *   - heroSection (documentId: 'heroSection')
 *   - statCard (documents: statCard-1 .. statCard-4)
 *   - principalSection (documentId: 'principalSection')
 *   - contactInfo (documentId: 'contactInfo')
 *   - aboutHeaderVision (documentId: 'aboutHeaderVision')
 *   - mottoPillar (documents: mottoPillar-1 .. mottoPillar-3)
 *   - historicalMilestone (documents: milestone-1903 .. milestone-2026)
 *   - registryCard (documents: registryCard-1 .. registryCard-4)
 *   - schoolAnthem (documentId: 'schoolAnthem')
 *
 * Ensures:
 *   - Strictly using "பணிக்கூற்று" for Tamil Mission
 *   - Zero "Type 1C" or "7.8 Acres" text anywhere
 *   - Official 3 Pillars: Learn • Realize • Practice / ஓது - உணர் - ஒழுகு
 *
 * Usage:
 *   npx tsx scripts/seed-sidebar-sections.ts
 *   SANITY_API_TOKEN="your-write-token" npx tsx scripts/seed-sidebar-sections.ts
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

async function seedSidebarSections() {
  console.log('🚀 Starting Sidebar Sections Sanity Seeding...');
  console.log(`   Project ID: ${projectId} | Dataset: ${dataset}`);

  if (!token) {
    console.log('⚠️  SANITY_API_TOKEN not found in .env.local or environment.');
    console.log('ℹ️  All 9 section schemas and fallback values are active on the website.');
    console.log('   When you open Sanity Studio (/admin), clicking any section lets you edit or publish directly.\n');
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
    // Check existing homePage or siteSettings for existing principal photo asset
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const existing = await client.fetch<any>(
      `{
        "home": *[_type == "homePage"][0],
        "about": *[_type == "aboutPage"][0],
        "settings": *[_type in ["siteSettings", "schoolSettings"]][0]
      }`
    );

    const principalPhotoAsset =
      existing?.home?.principalPhoto?.asset ||
      existing?.about?.principalPhotoOverride?.asset ||
      existing?.settings?.principalPhoto?.asset;

    const principalPhoto = principalPhotoAsset
      ? { _type: 'image', asset: principalPhotoAsset }
      : undefined;

    // 1. Seed heroSection singleton
    console.log('📝 Seeding Hero & Admissions Banner (heroSection)...');
    await client.createOrReplace({
      _id: 'heroSection',
      _type: 'heroSection',
      heroBadgeTa: DEFAULT_HOME_PAGE_DATA.heroBadgeTa,
      heroBadgeEn: DEFAULT_HOME_PAGE_DATA.heroBadgeEn,
      heroTitleTa: DEFAULT_HOME_PAGE_DATA.heroTitleTa,
      heroTitleEn: DEFAULT_HOME_PAGE_DATA.heroTitleEn,
      heroSubtitleTa: DEFAULT_HOME_PAGE_DATA.heroSubtitleTa,
      heroSubtitleEn: DEFAULT_HOME_PAGE_DATA.heroSubtitleEn,
      mottoTa: DEFAULT_HOME_PAGE_DATA.mottoTa,
      mottoEn: DEFAULT_HOME_PAGE_DATA.mottoEn,
      heroCtaPrimaryLabelTa: DEFAULT_HOME_PAGE_DATA.heroCtaPrimaryLabelTa,
      heroCtaPrimaryLabelEn: DEFAULT_HOME_PAGE_DATA.heroCtaPrimaryLabelEn,
      heroCtaPrimaryUrl: DEFAULT_HOME_PAGE_DATA.heroCtaPrimaryUrl,
      heroCtaSecondaryLabelTa: DEFAULT_HOME_PAGE_DATA.heroCtaSecondaryLabelTa,
      heroCtaSecondaryLabelEn: DEFAULT_HOME_PAGE_DATA.heroCtaSecondaryLabelEn,
      heroCtaSecondaryUrl: DEFAULT_HOME_PAGE_DATA.heroCtaSecondaryUrl,
      admissionsEnabled: DEFAULT_HOME_PAGE_DATA.admissionsEnabled,
      admissionsBadgeTa: DEFAULT_HOME_PAGE_DATA.admissionsBadgeTa,
      admissionsBadgeEn: DEFAULT_HOME_PAGE_DATA.admissionsBadgeEn,
      admissionsTitleTa: DEFAULT_HOME_PAGE_DATA.admissionsTitleTa,
      admissionsTitleEn: DEFAULT_HOME_PAGE_DATA.admissionsTitleEn,
      admissionsDescriptionTa: DEFAULT_HOME_PAGE_DATA.admissionsDescriptionTa,
      admissionsDescriptionEn: DEFAULT_HOME_PAGE_DATA.admissionsDescriptionEn,
      admissionsButtonLabelTa: DEFAULT_HOME_PAGE_DATA.admissionsButtonLabelTa,
      admissionsButtonLabelEn: DEFAULT_HOME_PAGE_DATA.admissionsButtonLabelEn,
      admissionsUrl: DEFAULT_HOME_PAGE_DATA.admissionsUrl,
    });

    // 2. Seed statCard documents
    console.log('📊 Seeding Statistics Cards (statCard)...');
    for (let i = 0; i < DEFAULT_HOME_PAGE_DATA.statCards.length; i++) {
      const card = DEFAULT_HOME_PAGE_DATA.statCards[i];
      await client.createOrReplace({
        _id: `statCard-${i + 1}`,
        _type: 'statCard',
        order: i + 1,
        value: card.value,
        labelTa: card.labelTa,
        labelEn: card.labelEn,
        subtextTa: card.subtextTa,
        subtextEn: card.subtextEn,
        icon: card.icon,
      });
    }

    // 3. Seed principalSection singleton
    console.log("🎓 Seeding Principal's Leadership Message (principalSection)...");
    await client.createOrReplace({
      _id: 'principalSection',
      _type: 'principalSection',
      principalBadgeTa: DEFAULT_HOME_PAGE_DATA.principalBadgeTa,
      principalBadgeEn: DEFAULT_HOME_PAGE_DATA.principalBadgeEn,
      principalHeadingTa: DEFAULT_HOME_PAGE_DATA.principalHeadingTa,
      principalHeadingEn: DEFAULT_HOME_PAGE_DATA.principalHeadingEn,
      principalQuoteTa: DEFAULT_HOME_PAGE_DATA.principalQuoteTa,
      principalQuoteEn: DEFAULT_HOME_PAGE_DATA.principalQuoteEn,
      principalMessageTa: DEFAULT_HOME_PAGE_DATA.principalMessageTa,
      principalMessageEn: DEFAULT_HOME_PAGE_DATA.principalMessageEn,
      fullMessageTa: DEFAULT_ABOUT_PAGE_DATA.fullMessageTa,
      fullMessageEn: DEFAULT_ABOUT_PAGE_DATA.fullMessageEn,
      principalNameTa: DEFAULT_HOME_PAGE_DATA.principalNameTa,
      principalNameEn: DEFAULT_HOME_PAGE_DATA.principalNameEn,
      principalDesignationTa: DEFAULT_HOME_PAGE_DATA.principalDesignationTa,
      principalDesignationEn: DEFAULT_HOME_PAGE_DATA.principalDesignationEn,
      principalPhoto,
      principalCtaLabelTa: DEFAULT_HOME_PAGE_DATA.principalCtaLabelTa,
      principalCtaLabelEn: DEFAULT_HOME_PAGE_DATA.principalCtaLabelEn,
    });

    // 4. Seed contactInfo singleton
    console.log('📞 Seeding School Contact & Office Info (contactInfo)...');
    await client.createOrReplace({
      _id: 'contactInfo',
      _type: 'contactInfo',
      schoolNameTa: DEFAULT_HOME_PAGE_DATA.schoolNameTa,
      schoolNameEn: DEFAULT_HOME_PAGE_DATA.schoolNameEn,
      addressTa: DEFAULT_HOME_PAGE_DATA.addressTa,
      addressEn: DEFAULT_HOME_PAGE_DATA.addressEn,
      phone: DEFAULT_HOME_PAGE_DATA.phone,
      email: DEFAULT_HOME_PAGE_DATA.email,
      censusNo: DEFAULT_HOME_PAGE_DATA.censusNo,
      schoolId: DEFAULT_HOME_PAGE_DATA.schoolId,
      foundedYear: DEFAULT_HOME_PAGE_DATA.foundedYear,
      urgentTickerTa: DEFAULT_HOME_PAGE_DATA.urgentTickerTa,
      urgentTickerEn: DEFAULT_HOME_PAGE_DATA.urgentTickerEn,
      officeHoursRows: DEFAULT_HOME_PAGE_DATA.officeHoursRows.map((row, idx) => ({
        _key: `oh-${idx}`,
        ...row,
      })),
      socialFacebook: 'https://facebook.com/udapputmv',
      socialYoutube: 'https://youtube.com',
      socialWhatsapp: '032-2258658',
    });

    // 5. Seed aboutHeaderVision singleton (Strictly பணிக்கூற்று, ZERO Type 1C / 7.8 Acres)
    console.log('🎯 Seeding Header, Vision & Mission (aboutHeaderVision)...');
    await client.createOrReplace({
      _id: 'aboutHeaderVision',
      _type: 'aboutHeaderVision',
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
    });

    // 6. Seed mottoPillar documents
    console.log('🏛️ Seeding Guiding Pillars of Character (mottoPillar)...');
    for (let i = 0; i < DEFAULT_ABOUT_PAGE_DATA.mottoPillars.length; i++) {
      const p = DEFAULT_ABOUT_PAGE_DATA.mottoPillars[i];
      await client.createOrReplace({
        _id: `mottoPillar-${i + 1}`,
        _type: 'mottoPillar',
        order: p.order,
        titleTa: p.titleTa,
        titleEn: p.titleEn,
        descriptionTa: p.descriptionTa,
        descriptionEn: p.descriptionEn,
        icon: p.icon,
      });
    }

    // 7. Seed historicalMilestone documents
    console.log('⏳ Seeding Historical Milestones (historicalMilestone)...');
    for (let i = 0; i < DEFAULT_ABOUT_PAGE_DATA.milestones.length; i++) {
      const m = DEFAULT_ABOUT_PAGE_DATA.milestones[i];
      await client.createOrReplace({
        _id: `milestone-${m.year}`,
        _type: 'historicalMilestone',
        year: m.year,
        titleTa: m.titleTa,
        titleEn: m.titleEn,
        descriptionTa: m.descriptionTa,
        descriptionEn: m.descriptionEn,
      });
    }

    // 8. Seed registryCard documents (Strictly NO Type 1C / 7.8 Acres)
    console.log('📜 Seeding Official Registry Cards (registryCard)...');
    for (let i = 0; i < DEFAULT_ABOUT_PAGE_DATA.registryCards.length; i++) {
      const r = DEFAULT_ABOUT_PAGE_DATA.registryCards[i];
      await client.createOrReplace({
        _id: `registryCard-${i + 1}`,
        _type: 'registryCard',
        order: i + 1,
        titleTa: r.titleTa,
        titleEn: r.titleEn,
        subtitleTa: r.subtitleTa,
        subtitleEn: r.subtitleEn,
        icon: r.icon,
        rows: r.rows.map((row, rIdx) => ({
          _key: `row-${rIdx}`,
          ...row,
        })),
      });
    }

    // 9. Seed schoolAnthem singleton
    console.log('🎵 Seeding School Anthem (schoolAnthem)...');
    await client.createOrReplace({
      _id: 'schoolAnthem',
      _type: 'schoolAnthem',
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
    });

    console.log('✅ All individual sidebar sections successfully seeded in Sanity CMS!\n');
  } catch (err) {
    console.error('❌ Seeding error:', err);
  }
}

seedSidebarSections();
