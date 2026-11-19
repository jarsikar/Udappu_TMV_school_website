#!/usr/bin/env node

/**
 * scripts/seed-all-live-data.ts
 *
 * Complete idempotent seed script — populates EVERY section and card list across
 * Home Page, About Us, and Academics in Sanity Studio with our exact live website data.
 *
 * Rules:
 *   - Uses "பணிக்கூற்று" (not "நோக்கு") for Mission in Tamil
 *   - Strictly 3 motto pillars: Learn • Realize • Practice / ஓது - உணர் - ஒழுகு
 *   - Zero "Type 1C" or "7.8 Acres" references anywhere
 *   - createIfNotExists for all card lists (never overwrites existing edits)
 *   - createOrReplace only for singletons that are missing or brand-new
 *
 * Usage:
 *   npx tsx scripts/seed-all-live-data.ts
 */

import { createClient } from '@sanity/client';
import fs from 'fs';
import { DEFAULT_HOME_PAGE_DATA, DEFAULT_ABOUT_PAGE_DATA } from '../src/sanity/defaultHomeAboutData';
import { DEFAULT_ACADEMICS_DATA } from '../src/sanity/defaultAcademicsData';

// ─── Load env from .env.local ────────────────────────────────────────────────
let token = process.env.SANITY_API_TOKEN;
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '2x82k58u';
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

if (!token && fs.existsSync('.env.local')) {
  const envContent = fs.readFileSync('.env.local', 'utf-8');
  for (const line of envContent.split('\n')) {
    const match = line.match(/^\s*SANITY_API_TOKEN\s*=\s*["']?([^"'\r\n]+)["']?/);
    if (match) { token = match[1].trim(); break; }
  }
}

// ─── Helpers ─────────────────────────────────────────────────────────────────
function key(prefix: string, i: number) { return `${prefix}-${i + 1}`; }
function ok(label: string, n?: number) {
  if (n !== undefined) console.log(`  ✅ ${label} (${n} docs)`);
  else console.log(`  ✅ ${label}`);
}

async function seed() {
  console.log('\n🚀 Starting comprehensive Sanity live-data seed...');
  console.log(`   Project: ${projectId}  |  Dataset: ${dataset}\n`);

  if (!token) {
    console.error('❌  SANITY_API_TOKEN not found. Add it to .env.local or set it as an env var.');
    process.exit(1);
  }

  const client = createClient({ projectId, dataset, apiVersion: '2025-01-01', useCdn: false, token });

  // ══════════════════════════════════════════════════════════════════════════
  // 1. HOME PAGE SINGLETON
  // ══════════════════════════════════════════════════════════════════════════
  console.log('📄 [1/3] HOME PAGE');
  const existingHome = await client.fetch<{ _id: string } | null>(`*[_id == "homePage"][0]{ _id }`);

  const homeDoc = {
    _id: 'homePage',
    _type: 'homePage',

    // Hero
    heroBadgeTa: DEFAULT_HOME_PAGE_DATA.heroBadgeTa,
    heroBadgeEn: DEFAULT_HOME_PAGE_DATA.heroBadgeEn,
    heroTitleTa: DEFAULT_HOME_PAGE_DATA.heroTitleTa,
    heroTitleEn: DEFAULT_HOME_PAGE_DATA.heroTitleEn,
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

    // Stat Cards (embedded array)
    statCards: DEFAULT_HOME_PAGE_DATA.statCards.map((sc, i) => ({
      _key: key('stat', i), ...sc,
    })),

    // Principal
    principalBadgeTa: DEFAULT_HOME_PAGE_DATA.principalBadgeTa,
    principalBadgeEn: DEFAULT_HOME_PAGE_DATA.principalBadgeEn,
    principalHeadingTa: DEFAULT_HOME_PAGE_DATA.principalHeadingTa,
    principalHeadingEn: DEFAULT_HOME_PAGE_DATA.principalHeadingEn,
    principalQuoteTa: DEFAULT_HOME_PAGE_DATA.principalQuoteTa,
    principalQuoteEn: DEFAULT_HOME_PAGE_DATA.principalQuoteEn,
    principalMessageTa: DEFAULT_HOME_PAGE_DATA.principalMessageTa,
    principalMessageEn: DEFAULT_HOME_PAGE_DATA.principalMessageEn,
    principalNameTa: DEFAULT_HOME_PAGE_DATA.principalNameTa,
    principalNameEn: DEFAULT_HOME_PAGE_DATA.principalNameEn,
    principalDesignationTa: DEFAULT_HOME_PAGE_DATA.principalDesignationTa,
    principalDesignationEn: DEFAULT_HOME_PAGE_DATA.principalDesignationEn,
    principalCtaLabelTa: DEFAULT_HOME_PAGE_DATA.principalCtaLabelTa,
    principalCtaLabelEn: DEFAULT_HOME_PAGE_DATA.principalCtaLabelEn,

    // School Contact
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
    officeHoursRows: DEFAULT_HOME_PAGE_DATA.officeHoursRows.map((r, i) => ({
      _key: key('hours', i), ...r,
    })),
  };

  const homeTx = client.transaction();
  if (!existingHome) {
    homeTx.createOrReplace(homeDoc);
  } else {
    // Patch only — do not overwrite any edits the admin may have saved
    homeTx.patch('homePage', (p) => p.setIfMissing({
      mottoTa: 'ஓது - உணர் - ஒழுகு',
      mottoEn: 'Learn • Realize • Practice',
      heroTitleTa: DEFAULT_HOME_PAGE_DATA.heroTitleTa,
      heroTitleEn: DEFAULT_HOME_PAGE_DATA.heroTitleEn,
      admissionsEnabled: true,
      phone: DEFAULT_HOME_PAGE_DATA.phone,
      email: DEFAULT_HOME_PAGE_DATA.email,
      censusNo: DEFAULT_HOME_PAGE_DATA.censusNo,
      schoolId: DEFAULT_HOME_PAGE_DATA.schoolId,
      foundedYear: DEFAULT_HOME_PAGE_DATA.foundedYear,
    }));
  }
  await homeTx.commit();
  ok('homePage singleton', existingHome ? undefined : 1);

  // ── Standalone statCard documents ──────────────────────────────────────────
  const statCount = await client.fetch<number>('count(*[_type == "statCard"])');
  if (statCount === 0) {
    const statTx = client.transaction();
    DEFAULT_HOME_PAGE_DATA.statCards.forEach((sc, i) => {
      statTx.createIfNotExists({
        _id: `stat-card-${i + 1}`,
        _type: 'statCard',
        order: i + 1,
        value: sc.value,
        labelTa: sc.labelTa,
        labelEn: sc.labelEn,
        subtextTa: sc.subtextTa,
        subtextEn: sc.subtextEn,
        icon: sc.icon,
      });
    });
    await statTx.commit();
    ok('statCard documents', DEFAULT_HOME_PAGE_DATA.statCards.length);
  } else {
    ok(`statCard already has ${statCount} docs — skipped`);
  }

  // ── heroSection singleton ──────────────────────────────────────────────────
  const heroSec = await client.fetch<{ _id: string } | null>(`*[_id == "heroSection"][0]{ _id }`);
  if (!heroSec) {
    await client.createIfNotExists({
      _id: 'heroSection',
      _type: 'heroSection',
      heroBadgeTa: DEFAULT_HOME_PAGE_DATA.heroBadgeTa,
      heroBadgeEn: DEFAULT_HOME_PAGE_DATA.heroBadgeEn,
      heroTitleTa: DEFAULT_HOME_PAGE_DATA.heroTitleTa,
      heroTitleEn: DEFAULT_HOME_PAGE_DATA.heroTitleEn,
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
    });
    ok('heroSection singleton');
  } else {
    ok('heroSection already exists — skipped');
  }

  // ── principalSection singleton ─────────────────────────────────────────────
  const principalSec = await client.fetch<{ _id: string } | null>(`*[_id == "principalSection"][0]{ _id }`);
  if (!principalSec) {
    await client.createIfNotExists({
      _id: 'principalSection',
      _type: 'principalSection',
      badgeTa: DEFAULT_HOME_PAGE_DATA.principalBadgeTa,
      badgeEn: DEFAULT_HOME_PAGE_DATA.principalBadgeEn,
      headingTa: DEFAULT_HOME_PAGE_DATA.principalHeadingTa,
      headingEn: DEFAULT_HOME_PAGE_DATA.principalHeadingEn,
      quoteTa: DEFAULT_HOME_PAGE_DATA.principalQuoteTa,
      quoteEn: DEFAULT_HOME_PAGE_DATA.principalQuoteEn,
      messageTa: DEFAULT_HOME_PAGE_DATA.principalMessageTa,
      messageEn: DEFAULT_HOME_PAGE_DATA.principalMessageEn,
      nameTa: DEFAULT_HOME_PAGE_DATA.principalNameTa,
      nameEn: DEFAULT_HOME_PAGE_DATA.principalNameEn,
      designationTa: DEFAULT_HOME_PAGE_DATA.principalDesignationTa,
      designationEn: DEFAULT_HOME_PAGE_DATA.principalDesignationEn,
      ctaLabelTa: DEFAULT_HOME_PAGE_DATA.principalCtaLabelTa,
      ctaLabelEn: DEFAULT_HOME_PAGE_DATA.principalCtaLabelEn,
    });
    ok('principalSection singleton');
  } else {
    ok('principalSection already exists — skipped');
  }

  // ── contactInfo singleton ──────────────────────────────────────────────────
  const contactInfo = await client.fetch<{ _id: string } | null>(`*[_id == "contactInfo"][0]{ _id }`);
  if (!contactInfo) {
    await client.createIfNotExists({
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
      officeHoursRows: DEFAULT_HOME_PAGE_DATA.officeHoursRows.map((r, i) => ({
        _key: key('hours', i), ...r,
      })),
    });
    ok('contactInfo singleton');
  } else {
    ok('contactInfo already exists — skipped');
  }

  // ══════════════════════════════════════════════════════════════════════════
  // 2. ABOUT US PAGE SINGLETON + CARD LISTS
  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n📄 [2/3] ABOUT US PAGE');
  const existingAbout = await client.fetch<{ _id: string } | null>(`*[_id == "aboutPage"][0]{ _id }`);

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

    // Mission — strictly பணிக்கூற்று; zero Type 1C or 7.8 Acres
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

    // Motto Pillars
    mottoPillars: DEFAULT_ABOUT_PAGE_DATA.mottoPillars.map((p, i) => ({
      _key: key('pillar', i), ...p,
    })),

    // Milestones
    milestones: DEFAULT_ABOUT_PAGE_DATA.milestones.map((m, i) => ({
      _key: key('milestone', i), ...m,
    })),

    // Registry Cards (zero Type 1C or 7.8 Acres)
    registryCards: DEFAULT_ABOUT_PAGE_DATA.registryCards.map((rc, i) => ({
      _key: key('reg', i),
      titleTa: rc.titleTa,
      titleEn: rc.titleEn,
      subtitleTa: rc.subtitleTa,
      subtitleEn: rc.subtitleEn,
      icon: rc.icon,
      rows: rc.rows.map((row, rIdx) => ({ _key: key('row', rIdx), ...row })),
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

  const aboutTx = client.transaction();
  if (!existingAbout) {
    aboutTx.createOrReplace(aboutDoc);
  } else {
    aboutTx.patch('aboutPage', (p) => p.setIfMissing({
      visionHeadingTa: DEFAULT_ABOUT_PAGE_DATA.visionHeadingTa,
      visionHeadingEn: DEFAULT_ABOUT_PAGE_DATA.visionHeadingEn,
      missionHeadingTa: DEFAULT_ABOUT_PAGE_DATA.missionHeadingTa,
      missionHeadingEn: DEFAULT_ABOUT_PAGE_DATA.missionHeadingEn,
    }));
  }
  await aboutTx.commit();
  ok('aboutPage singleton', existingAbout ? undefined : 1);

  // ── aboutHeaderVision singleton ───────────────────────────────────────────
  const aboutHeader = await client.fetch<{ _id: string } | null>(`*[_id == "aboutHeaderVision"][0]{ _id }`);
  if (!aboutHeader) {
    await client.createIfNotExists({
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
    ok('aboutHeaderVision singleton');
  } else {
    ok('aboutHeaderVision already exists — skipped');
  }

  // ── Standalone mottoPillar documents ─────────────────────────────────────
  const mottoCount = await client.fetch<number>('count(*[_type == "mottoPillar"])');
  if (mottoCount === 0) {
    const mottoTx = client.transaction();
    DEFAULT_ABOUT_PAGE_DATA.mottoPillars.forEach((p, i) => {
      mottoTx.createIfNotExists({
        _id: `motto-pillar-${i + 1}`,
        _type: 'mottoPillar',
        order: p.order,
        titleTa: p.titleTa,
        titleEn: p.titleEn,
        descriptionTa: p.descriptionTa,
        descriptionEn: p.descriptionEn,
        icon: p.icon,
      });
    });
    await mottoTx.commit();
    ok('mottoPillar documents', DEFAULT_ABOUT_PAGE_DATA.mottoPillars.length);
  } else {
    ok(`mottoPillar already has ${mottoCount} docs — skipped`);
  }

  // ── Standalone historicalMilestone documents ──────────────────────────────
  const milestoneCount = await client.fetch<number>('count(*[_type == "historicalMilestone"])');
  if (milestoneCount === 0) {
    const milestoneTx = client.transaction();
    DEFAULT_ABOUT_PAGE_DATA.milestones.forEach((m, i) => {
      milestoneTx.createIfNotExists({
        _id: `milestone-${i + 1}`,
        _type: 'historicalMilestone',
        order: i + 1,
        year: m.year,
        titleTa: m.titleTa,
        titleEn: m.titleEn,
        descriptionTa: m.descriptionTa,
        descriptionEn: m.descriptionEn,
      });
    });
    await milestoneTx.commit();
    ok('historicalMilestone documents', DEFAULT_ABOUT_PAGE_DATA.milestones.length);
  } else {
    ok(`historicalMilestone already has ${milestoneCount} docs — skipped`);
  }

  // ── Standalone registryCard documents ────────────────────────────────────
  const registryCount = await client.fetch<number>('count(*[_type == "registryCard"])');
  if (registryCount === 0) {
    const registryTx = client.transaction();
    DEFAULT_ABOUT_PAGE_DATA.registryCards.forEach((rc, i) => {
      registryTx.createIfNotExists({
        _id: `registry-card-${i + 1}`,
        _type: 'registryCard',
        order: i + 1,
        titleTa: rc.titleTa,
        titleEn: rc.titleEn,
        subtitleTa: rc.subtitleTa,
        subtitleEn: rc.subtitleEn,
        icon: rc.icon,
        rows: rc.rows.map((row, rIdx) => ({ _key: key('row', rIdx), ...row })),
      });
    });
    await registryTx.commit();
    ok('registryCard documents', DEFAULT_ABOUT_PAGE_DATA.registryCards.length);
  } else {
    ok(`registryCard already has ${registryCount} docs — skipped`);
  }

  // ── schoolAnthem singleton ─────────────────────────────────────────────────
  const anthemDoc = await client.fetch<{ _id: string } | null>(`*[_id == "schoolAnthem"][0]{ _id }`);
  if (!anthemDoc) {
    await client.createIfNotExists({
      _id: 'schoolAnthem',
      _type: 'schoolAnthem',
      titleTa: DEFAULT_ABOUT_PAGE_DATA.anthemTitleTa,
      titleEn: DEFAULT_ABOUT_PAGE_DATA.anthemTitleEn,
      subtitleTa: DEFAULT_ABOUT_PAGE_DATA.anthemSubtitleTa,
      subtitleEn: DEFAULT_ABOUT_PAGE_DATA.anthemSubtitleEn,
      authorTa: DEFAULT_ABOUT_PAGE_DATA.anthemAuthorTa,
      authorEn: DEFAULT_ABOUT_PAGE_DATA.anthemAuthorEn,
      lyricsTa: DEFAULT_ABOUT_PAGE_DATA.lyricsTa,
      lyricsEn: DEFAULT_ABOUT_PAGE_DATA.lyricsEn,
      summaryTa: DEFAULT_ABOUT_PAGE_DATA.summaryTa,
      summaryEn: DEFAULT_ABOUT_PAGE_DATA.summaryEn,
    });
    ok('schoolAnthem singleton');
  } else {
    ok('schoolAnthem already exists — skipped');
  }

  // ══════════════════════════════════════════════════════════════════════════
  // 3. ACADEMICS PAGE + CARD LISTS
  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n📄 [3/3] ACADEMICS PAGE');

  // ── academicsPage singleton ───────────────────────────────────────────────
  const academicsPage = await client.fetch<{ _id: string } | null>(`*[_id == "academicsPage"][0]{ _id }`);
  if (!academicsPage) {
    await client.createIfNotExists({
      _id: 'academicsPage',
      _type: 'academicsPage',
      heroTitleTa: DEFAULT_ACADEMICS_DATA.heroTitleTa,
      heroTitleEn: DEFAULT_ACADEMICS_DATA.heroTitleEn,
      heroSubtitleTa: DEFAULT_ACADEMICS_DATA.heroSubtitleTa,
      heroSubtitleEn: DEFAULT_ACADEMICS_DATA.heroSubtitleEn,
    });
    ok('academicsPage singleton');
  } else {
    ok('academicsPage already exists — skipped');
  }

  // ── academicDivision documents ────────────────────────────────────────────
  const divisionCount = await client.fetch<number>('count(*[_type == "academicDivision"])');
  if (divisionCount === 0) {
    const divisionIds = ['division-primary', 'division-junior', 'division-ol', 'division-al'];
    const divisionTx = client.transaction();
    (DEFAULT_ACADEMICS_DATA.sections || []).forEach((sec, i) => {
      divisionTx.createIfNotExists({
        _id: divisionIds[i] || `division-${i + 1}`,
        _type: 'academicDivision',
        order: i + 1,
        titleTa: sec.titleTa,
        titleEn: sec.titleEn,
        gradeBadgeTa: sec.gradeBadgeTa,
        gradeBadgeEn: sec.gradeBadgeEn,
        descriptionTa: sec.descriptionTa,
        descriptionEn: sec.descriptionEn,
        subjectsTa: sec.subjectsTa,
        subjectsEn: sec.subjectsEn,
      });
    });
    await divisionTx.commit();
    ok('academicDivision documents', (DEFAULT_ACADEMICS_DATA.sections || []).length);
  } else {
    ok(`academicDivision already has ${divisionCount} docs — skipped`);
  }

  // ── schoolFacility documents ──────────────────────────────────────────────
  const facilityCount = await client.fetch<number>('count(*[_type == "schoolFacility"])');
  if (facilityCount === 0) {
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
    const facilityTx = client.transaction();
    (DEFAULT_ACADEMICS_DATA.facilities || []).forEach((fac, i) => {
      facilityTx.createIfNotExists({
        _id: facilityIdMap[fac._key] || `facility-${i + 1}`,
        _type: 'schoolFacility',
        order: i + 1,
        nameTa: fac.nameTa,
        nameEn: fac.nameEn,
        tagTa: fac.tagTa,
        tagEn: fac.tagEn,
        descriptionTa: fac.descriptionTa,
        descriptionEn: fac.descriptionEn,
        featuresTa: fac.featuresTa,
        featuresEn: fac.featuresEn,
      });
    });
    await facilityTx.commit();
    ok('schoolFacility documents', (DEFAULT_ACADEMICS_DATA.facilities || []).length);
  } else {
    ok(`schoolFacility already has ${facilityCount} docs — skipped`);
  }

  // ── schoolClub documents ──────────────────────────────────────────────────
  const clubCount = await client.fetch<number>('count(*[_type == "schoolClub"])');
  if (clubCount === 0) {
    const clubIdMap: Record<string, string> = {
      'club-kala': 'club-kala',
      'club-social-science': 'club-social-science',
      'club-commerce': 'club-commerce',
      'club-english': 'club-english',
      'club-science': 'club-science',
      'club-maths': 'club-maths',
    };
    const clubTx = client.transaction();
    (DEFAULT_ACADEMICS_DATA.clubs || []).forEach((club, i) => {
      clubTx.createIfNotExists({
        _id: clubIdMap[club._key] || `club-${i + 1}`,
        _type: 'schoolClub',
        order: i + 1,
        nameTa: club.nameTa,
        nameEn: club.nameEn,
        categoryTa: club.categoryTa,
        categoryEn: club.categoryEn,
        descriptionTa: club.descriptionTa,
        descriptionEn: club.descriptionEn,
        teacherInCharge: club.teacherInCharge,
        activitiesTa: club.activitiesTa,
        activitiesEn: club.activitiesEn,
      });
    });
    await clubTx.commit();
    ok('schoolClub documents', (DEFAULT_ACADEMICS_DATA.clubs || []).length);
  } else {
    ok(`schoolClub already has ${clubCount} docs — skipped`);
  }

  // ── schoolSport documents ─────────────────────────────────────────────────
  const sportCount = await client.fetch<number>('count(*[_type == "schoolSport"])');
  if (sportCount === 0) {
    const sportIdMap: Record<string, string> = {
      'sport-football': 'sport-football',
      'sport-athletics': 'sport-athletics',
      'sport-cricket': 'sport-cricket',
      'sport-badminton': 'sport-badminton',
    };
    const sportTx = client.transaction();
    (DEFAULT_ACADEMICS_DATA.sports || []).forEach((sport, i) => {
      sportTx.createIfNotExists({
        _id: sportIdMap[sport._key] || `sport-${i + 1}`,
        _type: 'schoolSport',
        order: i + 1,
        nameTa: sport.nameTa,
        nameEn: sport.nameEn,
        descriptionTa: sport.descriptionTa,
        descriptionEn: sport.descriptionEn,
        achievementsTa: sport.achievementsTa,
        achievementsEn: sport.achievementsEn,
      });
    });
    await sportTx.commit();
    ok('schoolSport documents', (DEFAULT_ACADEMICS_DATA.sports || []).length);
  } else {
    ok(`schoolSport already has ${sportCount} docs — skipped`);
  }

  // ══════════════════════════════════════════════════════════════════════════
  // SUMMARY
  // ══════════════════════════════════════════════════════════════════════════
  console.log('\n════════════════════════════════════════════════════════');
  console.log('🎉 Seed complete! Summary:');
  console.log('  Home Page   — homePage, heroSection, principalSection, contactInfo');
  console.log(`  Stat Cards  — ${DEFAULT_HOME_PAGE_DATA.statCards.length} cards`);
  console.log('  About Us    — aboutPage, aboutHeaderVision, schoolAnthem');
  console.log(`  Motto Pillars — ${DEFAULT_ABOUT_PAGE_DATA.mottoPillars.length} (ஓது · உணர் · ஒழுகு)`);
  console.log(`  Milestones    — ${DEFAULT_ABOUT_PAGE_DATA.milestones.length} milestones`);
  console.log(`  Registry Cards — ${DEFAULT_ABOUT_PAGE_DATA.registryCards.length} cards`);
  console.log('  Academics   — academicsPage');
  console.log(`  Divisions   — ${(DEFAULT_ACADEMICS_DATA.sections || []).length}`);
  console.log(`  Facilities  — ${(DEFAULT_ACADEMICS_DATA.facilities || []).length} (no "7.8 Acres")`);
  console.log(`  Clubs       — ${(DEFAULT_ACADEMICS_DATA.clubs || []).length}`);
  console.log(`  Sports      — ${(DEFAULT_ACADEMICS_DATA.sports || []).length}`);
  console.log('════════════════════════════════════════════════════════\n');
}

seed().catch((err) => { console.error('❌ Seed failed:', err); process.exit(1); });
