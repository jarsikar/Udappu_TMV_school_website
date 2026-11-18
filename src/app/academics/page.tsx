'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useLiveAcademicsPage } from '@/sanity/client';
import { SmartCoverImage } from '@/components/SmartCoverImage';
import { CardImageCarousel } from '@/components/CardImageCarousel';
import { SmartCardGrid } from '@/components/SmartCardGrid';
import { FormattedText, cleanTitle } from '@/components/FormattedText';
import {
  GraduationCap,
  BookOpen,
  Trophy,
  ChevronRight,
  CheckCircle2,
  Users,
  Building,
  Sparkles,
  ArrowRight,
  Download,
  UserCheck,
} from 'lucide-react';

export default function AcademicsPage() {
  const { language, t } = useLanguage();
  const { data: academics } = useLiveAcademicsPage();

  const heroTitle = cleanTitle(
    language === 'ta'
      ? academics.heroTitleTa || t('academicsHeroTitle')
      : academics.heroTitleEn || t('academicsHeroTitle')
  );

  const heroSubtitle =
    language === 'ta'
      ? academics.heroSubtitleTa || t('academicsHeroSubtitle')
      : academics.heroSubtitleEn || t('academicsHeroSubtitle');

  const sections = academics.sections || [];
  const facilities = academics.facilities || [];
  const clubs = academics.clubs || [];
  const sports = academics.sports || [];

  return (
    <div className="w-full bg-white overflow-x-hidden">
      {/* 1. Page Hero Banner */}
      <section className="relative py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-[#3B000E] via-[#5A0016] to-[#800020] text-white overflow-hidden">
        {academics.coverImage ? (
          <div className="absolute inset-0 z-0">
            <Image
              src={academics.coverImage}
              alt="School Academics"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-30 mix-blend-overlay"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#3B000E] via-black/40 to-black/60" />
          </div>
        ) : (
          <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-amber-500/30 rounded-full blur-3xl" />
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#800020] rounded-full blur-3xl" />
          </div>
        )}

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav className="inline-flex items-center gap-2 text-xs text-amber-200/80 mb-4 bg-black/30 px-3.5 py-1.5 rounded-full border border-amber-500/20 backdrop-blur-xs">
            <Link href="/" className="hover:text-amber-300">
              {t('navHome')}
            </Link>
            <ChevronRight className="w-3 h-3 text-amber-400" />
            <span className="text-white font-medium">{t('navAcademics')}</span>
          </nav>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 drop-shadow-md">
            {heroTitle}
          </h1>

          <p className="max-w-3xl mx-auto text-sm sm:text-base text-amber-100/90 leading-relaxed font-normal">
            {heroSubtitle}
          </p>
        </div>
      </section>

      {/* 2. Grade Divisions & Curriculum */}
      {sections.length > 0 && (
        <section className="py-20 bg-[#FAF8F5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-maroon-100 text-[#800020] text-xs font-bold uppercase tracking-wider mb-2">
                <GraduationCap className="w-3.5 h-3.5 text-amber-600" />
                <span>Curriculum Hierarchy</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#800020] tracking-tight">
                {t('gradeDivisionsTitle')}
              </h2>
            </div>

            <SmartCardGrid count={sections.length} variant="standard">
              {sections.map((div, idx) => {
                const title = cleanTitle(language === 'ta' ? div.titleTa : div.titleEn);
                const grades =
                  language === 'ta'
                    ? div.gradeBadgeTa || div.gradeBadgeEn || ''
                    : div.gradeBadgeEn || div.gradeBadgeTa || '';
                const description =
                  language === 'ta'
                    ? div.descriptionTa || div.descriptionEn || ''
                    : div.descriptionEn || div.descriptionTa || '';
                const subjects =
                  language === 'ta'
                    ? div.subjectsTa || div.subjectsEn || []
                    : div.subjectsEn || div.subjectsTa || [];

                return (
                  <div
                    key={div._key || idx}
                    className="bg-white rounded-3xl p-8 shadow-md border border-slate-200 hover:border-amber-400 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      {((div.images && div.images.length > 0) || div.image) && (
                        <div className="mb-5">
                          <CardImageCarousel
                            images={div.images && div.images.length > 0 ? div.images : (div.image ? [div.image] : [])}
                            alt={title}
                            className="relative h-48 w-full rounded-2xl overflow-hidden bg-slate-100"
                            imageClassName="object-cover"
                            sizes="(max-width: 768px) 100vw, 50vw"
                          />
                        </div>
                      )}

                      <div className="flex items-center justify-between mb-4">
                        {grades && (
                          <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200">
                            {grades}
                          </span>
                        )}
                        <div className="w-10 h-10 rounded-xl bg-maroon-50 text-[#800020] flex items-center justify-center">
                          <BookOpen className="w-5 h-5 text-[#800020]" />
                        </div>
                      </div>

                      <h3 className="text-2xl font-extrabold text-slate-900 mb-3">
                        {title}
                      </h3>

                      <FormattedText
                        text={description}
                        className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6"
                      />
                    </div>

                    {subjects.length > 0 && (
                      <div>
                        <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                          {language === 'ta' ? 'பாடத்திட்டம் & முக்கிய பாடங்கள்:' : 'Key Subjects & Streams:'}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {subjects.map((subj, sIdx) => (
                            <span
                              key={sIdx}
                              className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg bg-slate-50 text-slate-700 border border-slate-200 font-medium"
                            >
                              <CheckCircle2 className="w-3 h-3 text-amber-600" />
                              <span>{subj}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </SmartCardGrid>
          </div>
        </section>
      )}

      {/* 3. Campus Facilities */}
      {facilities.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold uppercase tracking-wider mb-2">
                <Building className="w-3.5 h-3.5 text-amber-600" />
                <span>Campus Infrastructure</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#800020] tracking-tight mb-2">
                {t('facilitiesTitle')}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                {t('facilitiesSubtitle')}
              </p>
            </div>

            <SmartCardGrid count={facilities.length} variant="standard">
              {facilities.map((fac, idx) => {
                const name = cleanTitle(language === 'ta' ? fac.nameTa : fac.nameEn);
                const description =
                  language === 'ta'
                    ? fac.descriptionTa || fac.descriptionEn || ''
                    : fac.descriptionEn || fac.descriptionTa || '';
                const tag =
                  language === 'ta'
                    ? fac.tagTa || fac.tagEn
                    : fac.tagEn || fac.tagTa;
                const features =
                  language === 'ta'
                    ? fac.featuresTa || fac.featuresEn || []
                    : fac.featuresEn || fac.featuresTa || [];

                return (
                  <div
                    key={fac._key || idx}
                    className="rounded-3xl border border-slate-200 overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 group flex flex-col bg-white"
                  >
                    <CardImageCarousel
                      images={fac.images && fac.images.length > 0 ? fac.images : (fac.image ? [fac.image] : [])}
                      alt={name}
                      className="relative h-60 w-full overflow-hidden bg-slate-900"
                      imageClassName="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      fallback={
                        <SmartCoverImage
                          src={fac.image}
                          alt={name}
                          title={name}
                          description={description}
                          category="Academics"
                          searchContext={`${fac.nameTa} ${fac.nameEn} ${fac.descriptionTa} ${fac.descriptionEn}`}
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      }
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none z-30" />
                      <div className="absolute bottom-4 left-4 right-4 z-30 pointer-events-none">
                        {tag && (
                          <span className="inline-block text-[10px] font-bold uppercase tracking-wider bg-amber-500 text-slate-950 px-2 py-0.5 rounded mb-1.5 shadow-sm">
                            {tag}
                          </span>
                        )}
                        <h3 className="text-white font-bold text-lg sm:text-xl drop-shadow-md">
                          {name}
                        </h3>
                      </div>
                    </CardImageCarousel>

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <FormattedText
                        text={description}
                        className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4"
                      />

                      {features.length > 0 && (
                        <div className="space-y-1.5 pt-3 border-t border-slate-100">
                          {features.map((feat, fIdx) => (
                            <div key={fIdx} className="flex items-center gap-2 text-xs text-slate-700">
                              <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </SmartCardGrid>
          </div>
        </section>
      )}

      {/* 4. Student Clubs & Societies */}
      {clubs.length > 0 && (
        <section className="py-20 bg-[#FAF8F5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-maroon-100 text-[#800020] text-xs font-bold uppercase tracking-wider mb-2">
                <Users className="w-3.5 h-3.5 text-amber-600" />
                <span>Co-Curricular Organizations</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#800020] tracking-tight mb-2">
                {t('clubsTitle')}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                {t('clubsSubtitle')}
              </p>
            </div>

            <SmartCardGrid count={clubs.length} variant="standard">
              {clubs.map((club, idx) => {
                const name = cleanTitle(language === 'ta' ? club.nameTa : club.nameEn);
                const category =
                  language === 'ta'
                    ? club.categoryTa || club.categoryEn || 'மன்றம்'
                    : club.categoryEn || club.categoryTa || 'Club';
                const description =
                  language === 'ta'
                    ? club.descriptionTa || club.descriptionEn || ''
                    : club.descriptionEn || club.descriptionTa || '';
                const activities =
                  language === 'ta'
                    ? club.activitiesTa || club.activitiesEn || []
                    : club.activitiesEn || club.activitiesTa || [];

                return (
                  <div
                    key={club._key || idx}
                    className="bg-white rounded-3xl p-6 shadow-md border border-slate-200 hover:border-amber-400 hover:shadow-xl transition-all flex flex-col justify-between"
                  >
                    <div>
                      {((club.images && club.images.length > 0) || club.image) && (
                        <div className="mb-4">
                          <CardImageCarousel
                            images={club.images && club.images.length > 0 ? club.images : (club.image ? [club.image] : [])}
                            alt={name}
                            className="relative h-44 w-full rounded-2xl overflow-hidden bg-slate-100"
                            imageClassName="object-cover"
                            sizes="(max-width: 640px) 100vw, 33vw"
                          />
                        </div>
                      )}

                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 block w-max mb-3">
                        {category}
                      </span>

                      <h3 className="text-lg font-bold text-slate-900 mb-2">
                        {name}
                      </h3>

                      <FormattedText
                        text={description}
                        className="text-xs text-slate-600 leading-relaxed mb-4"
                      />

                      {club.teacherInCharge && (
                        <div className="flex items-center gap-1.5 text-[11px] text-[#800020] font-semibold mb-3 bg-maroon-50 px-2.5 py-1 rounded-lg border border-maroon-100 w-max">
                          <UserCheck className="w-3.5 h-3.5" />
                          <span>{club.teacherInCharge}</span>
                        </div>
                      )}
                    </div>

                    {activities.length > 0 && (
                      <div className="pt-3 border-t border-slate-100 space-y-1">
                        <span className="text-[11px] font-semibold text-slate-500 block mb-1">
                          {language === 'ta' ? 'முக்கிய நடவடிக்கைகள்:' : 'Activities:'}
                        </span>
                        {activities.map((act, aIdx) => (
                          <div key={aIdx} className="flex items-center gap-1.5 text-xs text-slate-700">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                            <span className="truncate">{act}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </SmartCardGrid>
          </div>
        </section>
      )}

      {/* 5. Sports & Athletics Heritage */}
      {sports.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold uppercase tracking-wider mb-2">
                <Trophy className="w-3.5 h-3.5 text-amber-600" />
                <span>Athletics & Games</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#800020] tracking-tight mb-2">
                {t('sportsTitle')}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                {t('sportsSubtitle')}
              </p>
            </div>

            <SmartCardGrid count={sports.length} variant="compact">
              {sports.map((sport, idx) => {
                const name = cleanTitle(language === 'ta' ? sport.nameTa : sport.nameEn);
                const description =
                  language === 'ta'
                    ? sport.descriptionTa || sport.descriptionEn || ''
                    : sport.descriptionEn || sport.descriptionTa || '';
                const achievements =
                  language === 'ta'
                    ? sport.achievementsTa || sport.achievementsEn || ''
                    : sport.achievementsEn || sport.achievementsTa || '';

                return (
                  <div
                    key={sport._key || idx}
                    className="rounded-3xl border border-slate-200 overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 bg-white flex flex-col group"
                  >
                    <CardImageCarousel
                      images={sport.images && sport.images.length > 0 ? sport.images : (sport.image ? [sport.image] : [])}
                      alt={name}
                      className="relative h-52 w-full overflow-hidden bg-slate-900"
                      imageClassName="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, 25vw"
                      fallback={
                        <SmartCoverImage
                          src={sport.image}
                          alt={name}
                          title={name}
                          description={description}
                          category="Sports"
                          searchContext={`${sport.nameTa} ${sport.nameEn} ${sport.descriptionTa} ${sport.descriptionEn}`}
                          sizes="(max-width: 640px) 100vw, 25vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      }
                    >
                      <div className="absolute inset-x-0 bottom-0 p-4 z-30 flex flex-col justify-end gap-1.5 bg-gradient-to-t from-black/85 via-black/45 to-transparent pointer-events-none">
                        <span className="inline-block self-start text-[10px] font-bold uppercase tracking-wider bg-amber-500 text-slate-950 px-2 py-0.5 rounded shadow-sm">
                          {language === 'ta' ? 'விளையாட்டுச் சாதனை' : 'Sports Achievement'}
                        </span>
                        <h3 className="text-white font-bold text-base sm:text-lg leading-snug drop-shadow-md">
                          {name}
                        </h3>
                      </div>
                    </CardImageCarousel>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <FormattedText
                        text={description}
                        className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4"
                      />

                      {achievements && (
                        <div className="bg-amber-50 border border-amber-300 text-amber-950 font-semibold text-xs sm:text-sm px-3 py-2.5 rounded-xl flex items-start gap-2 mt-auto">
                          <Trophy className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                          <span className="whitespace-normal break-words leading-snug">{achievements}</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </SmartCardGrid>
          </div>
        </section>
      )}

      {/* 6. Admissions Inquiries Banner */}
      <section className="bg-gradient-to-r from-[#5A0016] via-[#800020] to-[#5A0016] text-white py-14">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h3 className="text-2xl sm:text-3xl font-extrabold mb-3">
            {language === 'ta'
              ? 'பாடசாலை சேர்க்கை மற்றும் கல்வி விபரங்களுக்கு'
              : 'Interested in Joining Our Academic Community?'}
          </h3>
          <p className="text-xs sm:text-sm text-amber-100/90 mb-6">
            {language === 'ta'
              ? 'தரம் 1, தரம் 6 மற்றும் க.பொ.த. உயர்தரப் பிரிவுகளுக்கான சேர்க்கை வழிகாட்டல்களைப் பெற்றுக்கொள்ள எம்மைத் தொடர்பு கொள்ளுங்கள்.'
              : 'Contact our admissions committee for applications, stream prerequisites, and scholarship guidance.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="/grade1-application.pdf"
              download="P_Udappu_TMV_Grade1_Application.pdf"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm shadow-xl transition-all"
            >
              <Download className="w-4 h-4 text-slate-950" />
              <span>
                {language === 'ta'
                  ? 'தரம் 1 விண்ணப்பப் படிவம் (PDF)'
                  : 'Grade 1 Application Form (PDF)'}
              </span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-amber-400/40 backdrop-blur-md transition-all hover:border-amber-300"
            >
              <span>{t('ctaContactBtn')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
