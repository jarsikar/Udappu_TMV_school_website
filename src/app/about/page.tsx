'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { mockSiteSettings, mockHouses } from '@/data/mockData';
import { useLiveAboutPage, useLiveHomePage } from '@/sanity/client';
import { DEFAULT_ABOUT_PAGE_DATA } from '@/sanity/defaultHomeAboutData';
import { SmartCardGrid } from '@/components/SmartCardGrid';
import {
  Compass,
  Calendar,
  Eye,
  Target,
  Music,
  Shield,
  Award,
  ChevronRight,
  Quote,
  Landmark,
  Building,
  FileText,
  MapPin,
  Sparkles,
  BookOpen,
} from 'lucide-react';

const PILLAR_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  bookOpen: BookOpen,
  eye: Eye,
  target: Target,
  sparkles: Sparkles,
  award: Award,
  heart: Shield,
};

const REGISTRY_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  fileText: FileText,
  building: Building,
  mapPin: MapPin,
  sparkles: Sparkles,
  shield: Shield,
  compass: Compass,
};

export default function AboutPage() {
  const { language, t } = useLanguage();
  const isTa = language === 'ta';
  const { aboutPage } = useLiveAboutPage();
  const { homePage } = useLiveHomePage();

  const principalPhoto =
    aboutPage.principalPhotoOverride ||
    homePage.principalPhoto ||
    mockSiteSettings.principalPhoto;

  const principalName = isTa
    ? aboutPage.principalNameOverrideTa || homePage.principalNameTa || mockSiteSettings.principalName_ta
    : aboutPage.principalNameOverrideEn || homePage.principalNameEn || mockSiteSettings.principalName_en;

  const principalDesignation = isTa
    ? aboutPage.principalDesignationOverrideTa || homePage.principalDesignationTa || mockSiteSettings.principalDesignation_ta
    : aboutPage.principalDesignationOverrideEn || homePage.principalDesignationEn || mockSiteSettings.principalDesignation_en;

  const heroBadge = isTa ? aboutPage.badgeTa : aboutPage.badgeEn;
  const heroTitle = isTa ? aboutPage.heroTitleTa : aboutPage.heroTitleEn;
  const heroSubtitle = isTa ? aboutPage.heroSubtitleTa : aboutPage.heroSubtitleEn;
  const coverImage = aboutPage.coverImage || 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=1920&q=80';

  const visionHeading = isTa ? aboutPage.visionHeadingTa : aboutPage.visionHeadingEn;
  const visionStatement = isTa ? aboutPage.visionStatementTa : aboutPage.visionStatementEn;
  const missionHeading = isTa ? (aboutPage.missionHeadingTa || 'எமது பணிக்கூற்று (Mission)') : (aboutPage.missionHeadingEn || 'Our Mission');
  const missionStatement = isTa ? aboutPage.missionStatementTa : aboutPage.missionStatementEn;

  const mottoPillars =
    aboutPage.mottoPillars && aboutPage.mottoPillars.length > 0
      ? aboutPage.mottoPillars
      : DEFAULT_ABOUT_PAGE_DATA.mottoPillars;

  const registryCards =
    aboutPage.registryCards && aboutPage.registryCards.length > 0
      ? aboutPage.registryCards
      : DEFAULT_ABOUT_PAGE_DATA.registryCards;

  const milestones =
    aboutPage.milestones && aboutPage.milestones.length > 0
      ? aboutPage.milestones
      : DEFAULT_ABOUT_PAGE_DATA.milestones;

  const anthemTitle = isTa ? aboutPage.anthemTitleTa : aboutPage.anthemTitleEn;
  const anthemSubtitle = isTa ? aboutPage.anthemSubtitleTa : aboutPage.anthemSubtitleEn;
  const anthemAuthor = isTa ? aboutPage.anthemAuthorTa : aboutPage.anthemAuthorEn;
  const anthemSummary = isTa ? (aboutPage.summaryTa || aboutPage.summaryEn) : aboutPage.summaryEn;
  const rawLyrics = isTa ? aboutPage.lyricsTa : (aboutPage.lyricsEn || aboutPage.lyricsTa);
  const lyricsLines = rawLyrics ? rawLyrics.split('\n') : [];

  return (
    <div className="w-full bg-white overflow-x-hidden">
      {/* 1. Page Hero Banner */}
      <section className="relative py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-[#3B000E] via-[#5A0016] to-[#800020] text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={coverImage}
            alt="School Heritage"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-20 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#3B000E] via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Breadcrumb */}
          <nav className="inline-flex items-center gap-2 text-xs text-amber-200/80 mb-4 bg-black/30 px-3.5 py-1.5 rounded-full border border-amber-500/20 backdrop-blur-xs">
            <Link href="/" className="hover:text-amber-300">
              {t('navHome')}
            </Link>
            <ChevronRight className="w-3 h-3 text-amber-400" />
            <span className="text-white font-medium">{t('navAbout')}</span>
          </nav>

          {heroBadge && (
            <div className="mb-2">
              <span className="inline-block px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs font-bold uppercase tracking-wider">
                {heroBadge}
              </span>
            </div>
          )}

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 drop-shadow-md">
            {heroTitle}
          </h1>

          <p className="max-w-3xl mx-auto text-sm sm:text-base text-amber-100/90 leading-relaxed font-normal">
            {heroSubtitle}
          </p>
        </div>
      </section>

      {/* 2. Vision, Mission & Core Values */}
      <section className="py-20 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* Vision */}
            <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-lg border-t-4 border-[#800020] relative group hover:shadow-xl transition-all">
              <div className="w-14 h-14 rounded-2xl bg-maroon-100 text-[#800020] flex items-center justify-center mb-6 shadow-xs">
                <Eye className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-extrabold text-[#800020] mb-3">
                {visionHeading}
              </h2>
              <p className="text-slate-700 leading-relaxed text-sm sm:text-base whitespace-pre-line">
                {visionStatement}
              </p>
            </div>

            {/* Mission — strictly using பணிக்கூற்று */}
            <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-lg border-t-4 border-amber-500 relative group hover:shadow-xl transition-all">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mb-6 shadow-xs">
                <Target className="w-7 h-7 text-amber-700" />
              </div>
              <h2 className="text-2xl font-extrabold text-amber-900 mb-3">
                {missionHeading}
              </h2>
              <p className="text-slate-700 leading-relaxed text-sm sm:text-base whitespace-pre-line">
                {missionStatement}
              </p>
            </div>
          </div>

          {/* Guiding Pillars of Character (Add / Edit / Remove) */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-md border border-slate-200">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold text-amber-700 uppercase tracking-wider block mb-1">
                {isTa ? 'அடிப்படை விழுமியங்கள்' : 'Core Ideals'}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#800020]">
                {isTa ? 'பாடசாலையின் தாரக மந்திர விழுமியங்கள்' : 'Guiding Pillars of Character'}
              </h3>
            </div>

            <SmartCardGrid count={mottoPillars.length} variant="standard">
              {mottoPillars.map((val, idx) => {
                const Icon = PILLAR_ICON_MAP[val.icon] || BookOpen;
                const title = isTa ? val.titleTa : val.titleEn;
                const desc = isTa ? val.descriptionTa : val.descriptionEn;

                return (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-amber-50/50 border border-amber-200/60 hover:bg-amber-100/60 transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-8 h-8 rounded-lg bg-[#800020] text-amber-300 font-bold text-sm flex items-center justify-center">
                          {val.order || `0${idx + 1}`}
                        </div>
                        <Icon className="w-5 h-5 text-amber-600" />
                      </div>
                      <h4 className="font-bold text-slate-900 text-base mb-1">
                        {title}
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </SmartCardGrid>
          </div>

        </div>
      </section>

      {/* 2.5 Official School Registry & Administration Profile (Add / Edit / Remove) */}
      <section className="py-16 bg-white border-y border-amber-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-maroon-50 text-[#800020] border border-maroon-200 text-xs font-bold uppercase tracking-wider mb-2">
              <Landmark className="w-3.5 h-3.5 text-amber-600" />
              <span>{isTa ? 'உத்தியோகபூர்வ பதிவு & நிர்வாகத் தரவுகள்' : 'Official School Registry & Administration'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#800020] tracking-tight">
              {isTa ? 'பாடசாலை அடையாள இலக்கங்கள் & நிர்வாக கட்டமைப்பு' : 'Institutional Credentials & Administrative Profile'}
            </h2>
          </div>

          <SmartCardGrid count={registryCards.length} variant="standard" className="gap-5">
            {registryCards.map((card, idx) => {
              const Icon = REGISTRY_ICON_MAP[card.icon] || FileText;
              const title = isTa ? card.titleTa : card.titleEn;
              const subtitle = isTa ? card.subtitleTa : card.subtitleEn;

              return (
                <div
                  key={idx}
                  className="bg-[#FAF8F5] p-6 rounded-2xl border border-amber-200/70 hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-[#800020] text-amber-300 flex items-center justify-center font-bold shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-extrabold text-[#800020] text-sm leading-snug">
                          {title}
                        </h4>
                        {subtitle && <p className="text-[11px] text-slate-500">{subtitle}</p>}
                      </div>
                    </div>

                    <div className="space-y-1.5 text-xs text-slate-700 pt-2 border-t border-amber-200/40">
                      {card.rows &&
                        card.rows.map((row, rIdx) => (
                          <div key={rIdx} className="flex justify-between gap-2 py-0.5">
                            <span className="font-semibold text-slate-500 shrink-0">
                              {isTa ? row.labelTa : row.labelEn}
                            </span>
                            <span className="font-bold text-slate-900 text-right">
                              {isTa ? row.valueTa : row.valueEn}
                            </span>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </SmartCardGrid>
        </div>
      </section>

      {/* 3. School History Timeline (Add / Edit / Remove) */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-maroon-100 text-[#800020] text-xs font-bold uppercase tracking-wider mb-2">
              <Calendar className="w-3.5 h-3.5 text-amber-600" />
              <span>{t('historyTitle')}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#800020] tracking-tight">
              {t('historySubtitle')}
            </h2>
          </div>

          {/* Timeline Vertical Track */}
          <div className="relative border-l-2 border-amber-400/60 ml-4 sm:ml-32 space-y-12">
            {milestones.map((item, idx) => {
              const title = isTa ? item.titleTa : item.titleEn;
              const description = isTa ? item.descriptionTa : item.descriptionEn;

              return (
                <div key={idx} className="relative pl-6 sm:pl-10 group">
                  {/* Timeline Node Point */}
                  <div className="absolute -left-3 top-1 w-6 h-6 rounded-full bg-white border-4 border-[#800020] group-hover:border-amber-500 group-hover:scale-125 transition-all shadow-md" />

                  {/* Year Tag on Left (Desktop) */}
                  <div className="hidden sm:block absolute -left-32 top-0.5 w-24 text-right">
                    <span className="text-base font-extrabold text-[#800020] bg-maroon-50 px-2.5 py-1 rounded-md border border-maroon-200">
                      {item.year}
                    </span>
                  </div>

                  {/* Year Tag (Mobile) */}
                  <span className="sm:hidden inline-block text-xs font-extrabold text-[#800020] bg-maroon-50 px-2 py-0.5 rounded border border-maroon-200 mb-1">
                    {item.year}
                  </span>

                  {/* Milestone Card */}
                  <div className="bg-[#FAF8F5] p-6 rounded-2xl border border-slate-200 hover:border-amber-400 hover:shadow-lg transition-all">
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#800020] transition-colors mb-2">
                      {title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                      {description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. School Anthem Section (பாடசாலைக் கீதம்) */}
      <section className="py-20 bg-gradient-to-br from-[#4A0012] via-[#5A0016] to-[#3B000E] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/10 border border-amber-400/40 text-amber-300 text-xs font-semibold mb-3">
              <Music className="w-4 h-4 text-amber-400" />
              <span>{anthemSubtitle}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2">
              {anthemTitle}
            </h2>
            <p className="text-xs sm:text-sm text-amber-200/90 font-medium">
              {anthemAuthor}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start bg-black/25 backdrop-blur-md p-8 sm:p-12 rounded-3xl border border-amber-400/30 shadow-2xl">
            {/* Lyrics Column */}
            <div className="md:col-span-7 space-y-3 font-serif text-center md:text-left border-b md:border-b-0 md:border-r border-amber-400/20 pb-8 md:pb-0 md:pr-8">
              <div className="text-xs uppercase tracking-wider text-amber-300 font-sans font-bold mb-3">
                {isTa ? 'பாடசாலைக் கீத வரிகள்' : 'Phonetic Transliteration (English Letters)'}
              </div>
              {lyricsLines.map((line, idx) => (
                <p
                  key={idx}
                  className={`text-sm sm:text-base leading-relaxed ${
                    line.trim() === '' ? 'h-3' : 'text-amber-100 font-medium tracking-wide'
                  }`}
                >
                  {line}
                </p>
              ))}
            </div>

            {/* Meaning & Poetic Summary */}
            <div className="md:col-span-5 space-y-4 text-xs sm:text-sm text-slate-200 leading-relaxed">
              <div className="p-4 rounded-xl bg-white/10 border border-white/15">
                <h4 className="text-amber-400 font-bold mb-2 uppercase tracking-wider text-xs">
                  {isTa ? 'கீதத்தின் தாற்பரியம்' : 'Poetic Meaning & Translation'}
                </h4>
                <p className="italic text-amber-100/90 leading-relaxed whitespace-pre-line">
                  &ldquo;{anthemSummary}&rdquo;
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-400/30 text-amber-200">
                <span className="font-semibold block text-xs text-amber-300 mb-0.5">
                  {isTa ? 'பாடல் ஆசிரியர் விபரம்:' : 'Lyricist Credit:'}
                </span>
                <span className="text-xs">{anthemAuthor}</span>
              </div>

              <div className="flex items-center gap-2 text-xs text-amber-300/80 pt-2">
                <Award className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{t('anthemSubtitle')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Principal's Full Message & Qualifications */}
      <section className="py-10 sm:py-16 lg:py-20 bg-[#FAF8F5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              
              {/* Photo & Identity Side — Desktop only */}
              <div className="hidden lg:flex lg:col-span-5 p-8 sm:p-10 bg-gradient-to-b from-maroon-50 to-white flex-col items-center justify-center text-center border-r border-slate-200">
                <div className="relative w-64 h-76 rounded-2xl overflow-hidden shadow-xl border-4 border-amber-400 mb-5 bg-gradient-to-br from-[#3B000E] via-[#5A0016] to-[#800020]">
                  {principalPhoto ? (
                    <Image
                      src={principalPhoto}
                      alt={principalName}
                      fill
                      sizes="300px"
                      className="object-cover object-[center_35%]"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                      <div className="w-28 h-28 rounded-full bg-white/95 p-2 shadow-xl ring-2 ring-amber-400/90 mb-4 relative">
                        <Image
                          src="/logo.png"
                          alt="School Crest"
                          fill
                          sizes="112px"
                          className="object-contain p-1.5"
                        />
                      </div>
                      <p className="text-xs font-bold text-amber-300 tracking-wider uppercase">
                        {isTa ? 'அதிபர் அலுவலகம்' : 'Office of the Principal'}
                      </p>
                    </div>
                  )}
                </div>

                <h3 className="text-xl font-extrabold text-[#800020]">
                  {principalName}
                </h3>
                <p className="text-xs font-bold text-amber-700 mt-1">
                  {principalDesignation}
                </p>
              </div>

              {/* Message Details */}
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-12 space-y-6">
                <div>
                  <span className="text-xs font-bold text-amber-700 uppercase tracking-wider block mb-1">
                    {t('principalSectionBadge')}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#800020]">
                    {isTa ? (aboutPage.messageHeadingTa || t('principalTitle')) : (aboutPage.messageHeadingEn || t('principalTitle'))}
                  </h2>
                </div>

                <div className="relative pl-6 border-l-4 border-amber-500 py-1 italic text-slate-700 text-sm sm:text-base font-serif bg-amber-50/50 p-4 rounded-r-xl">
                  <Quote className="w-8 h-8 text-amber-400/40 absolute -top-3 -left-3" />
                  <p className="leading-relaxed">
                    &ldquo;{isTa ? (aboutPage.messageQuoteTa || t('principalQuote')) : (aboutPage.messageQuoteEn || t('principalQuote'))}&rdquo;
                  </p>
                </div>

                <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                  {isTa ? aboutPage.fullMessageTa : aboutPage.fullMessageEn}
                </div>

                {/* Mobile Principal Portrait & Signature (Positioned directly above name on mobile, hidden on desktop) */}
                <div className="lg:hidden pt-4 border-t border-slate-200">
                  <div className="my-6 mx-auto w-52 h-64 sm:w-64 sm:h-76 max-w-[240px] sm:max-w-[260px] rounded-2xl overflow-hidden shadow-xl border-4 border-amber-400/80 bg-gradient-to-br from-[#3B000E] via-[#5A0016] to-[#800020] relative">
                    {principalPhoto ? (
                      <Image
                        src={principalPhoto}
                        alt={principalName}
                        fill
                        sizes="(max-width: 768px) 260px, 300px"
                        className="object-cover object-[center_35%]"
                      />
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                        <div className="w-24 h-24 rounded-full bg-white/95 p-2 shadow-xl ring-2 ring-amber-400/90 mb-3 relative">
                          <Image
                            src="/logo.png"
                            alt="School Crest"
                            fill
                            sizes="96px"
                            className="object-contain p-1.5"
                          />
                        </div>
                        <p className="text-xs font-bold text-amber-300 tracking-wider uppercase">
                          {isTa ? 'அதிபர் அலுவலகம்' : 'Office of the Principal'}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="text-center">
                    <h3 className="text-xl font-extrabold text-[#800020]">
                      {principalName}
                    </h3>
                    <p className="text-xs font-bold text-amber-700 mt-1">
                      {principalDesignation}
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 6. School Houses (Illams) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold uppercase tracking-wider mb-2">
              <Shield className="w-3.5 h-3.5 text-amber-600" />
              <span>{t('housesTitle')}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#800020] tracking-tight">
              {t('housesSubtitle')}
            </h2>
          </div>

          <SmartCardGrid count={mockHouses.length} variant="standard" className="max-w-5xl mx-auto">
            {mockHouses.map((house) => {
              const name = isTa ? house.name_ta : house.name_en;
              const colorName = isTa ? house.colorName_ta : house.colorName_en;
              const motto = isTa ? house.motto_ta : house.motto_en;
              const master = isTa ? house.master_ta : house.master_en;

              return (
                <div
                  key={house.name_en}
                  className="rounded-3xl p-6 shadow-md border hover:shadow-xl transition-all duration-300 flex flex-col justify-between bg-white group hover:-translate-y-1"
                  style={{ borderTop: `6px solid ${house.colorHex}` }}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-md font-extrabold text-sm"
                        style={{ backgroundColor: house.colorHex }}
                      >
                        {house.name_en.charAt(0)}
                      </span>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                        {colorName}
                      </span>
                    </div>

                    <h3 className="text-xl font-extrabold text-slate-900 mb-2">
                      {name}
                    </h3>

                    <p
                      className="text-xs font-semibold italic p-2.5 rounded-xl mb-4 leading-relaxed"
                      style={{ backgroundColor: `${house.colorHex}15`, color: house.colorHex }}
                    >
                      &ldquo;{motto}&rdquo;
                    </p>
                  </div>

                  {master && (
                    <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-500">
                      <span className="font-semibold block text-slate-700">
                        {isTa ? 'இல்ல ஆசிரியர்:' : 'House Master:'}
                      </span>
                      <span>{master}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </SmartCardGrid>
        </div>
      </section>
    </div>
  );
}
