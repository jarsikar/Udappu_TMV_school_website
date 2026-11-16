'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import {
  mockAcademicDivisions,
  mockFacilities,
  mockClubs,
  mockSports,
} from '@/data/mockData';
import {
  GraduationCap,
  BookOpen,
  Cpu,
  Trophy,
  ChevronRight,
  CheckCircle2,
  Users,
  Building,
  Sparkles,
  ArrowRight,
  Download,
} from 'lucide-react';

export default function AcademicsPage() {
  const { language, t, getLocalized } = useLanguage();

  return (
    <div className="w-full bg-white">
      {/* 1. Page Hero Banner */}
      <section className="relative py-20 bg-gradient-to-br from-[#3B000E] via-[#5A0016] to-[#800020] text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1920&q=80"
            alt="School Academics"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-20 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#3B000E] via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav className="inline-flex items-center gap-2 text-xs text-amber-200/80 mb-4 bg-black/30 px-3.5 py-1.5 rounded-full border border-amber-500/20 backdrop-blur-xs">
            <Link href="/" className="hover:text-amber-300">
              {t('navHome')}
            </Link>
            <ChevronRight className="w-3 h-3 text-amber-400" />
            <span className="text-white font-medium">{t('navAcademics')}</span>
          </nav>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 drop-shadow-md">
            {t('academicsHeroTitle')}
          </h1>

          <p className="max-w-3xl mx-auto text-sm sm:text-base text-amber-100/90 leading-relaxed font-normal">
            {t('academicsHeroSubtitle')}
          </p>
        </div>
      </section>

      {/* 2. Grade Divisions & Curriculum */}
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {mockAcademicDivisions.map((div) => {
              const title = getLocalized(div, 'title');
              const grades = getLocalized(div, 'grades');
              const description = getLocalized(div, 'description');
              const subjects = language === 'ta' ? div.subjects_ta : div.subjects_en;

              return (
                <div
                  key={div.id}
                  className="bg-white rounded-3xl p-8 shadow-md border border-slate-200 hover:border-amber-400 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200">
                        {grades}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-maroon-50 text-[#800020] flex items-center justify-center">
                        <BookOpen className="w-5 h-5 text-[#800020]" />
                      </div>
                    </div>

                    <h3 className="text-2xl font-extrabold text-slate-900 mb-3">
                      {title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                      {description}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                      {language === 'ta' ? 'பாடத்திட்டம் & முக்கிய பாடங்கள்:' : 'Key Subjects & Streams:'}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {subjects.map((subj, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg bg-slate-50 text-slate-700 border border-slate-200 font-medium"
                        >
                          <CheckCircle2 className="w-3 h-3 text-amber-600" />
                          <span>{subj}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Campus Facilities */}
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {mockFacilities.map((fac) => {
              const title = getLocalized(fac, 'title');
              const description = getLocalized(fac, 'description');
              const features = language === 'ta' ? fac.features_ta : fac.features_en;

              return (
                <div
                  key={fac.id}
                  className="rounded-3xl border border-slate-200 overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 group flex flex-col bg-white"
                >
                  <div className="relative h-60 w-full overflow-hidden bg-slate-100">
                    <Image
                      src={fac.imageUrl}
                      alt={title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-bold text-lg sm:text-xl drop-shadow-md">
                        {title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                      {description}
                    </p>

                    <div className="space-y-1.5 pt-3 border-t border-slate-100">
                      {features.map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                          <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Student Clubs & Societies */}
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockClubs.map((club) => {
              const name = getLocalized(club, 'name');
              const description = getLocalized(club, 'description');
              const activities = language === 'ta' ? club.activities_ta : club.activities_en;

              return (
                <div
                  key={club.id}
                  className="bg-white rounded-3xl p-6 shadow-md border border-slate-200 hover:border-amber-400 hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 block w-max mb-3">
                      {club.category}
                    </span>

                    <h3 className="text-lg font-bold text-slate-900 mb-2">
                      {name}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed mb-4">
                      {description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 space-y-1">
                    <span className="text-[11px] font-semibold text-slate-500 block mb-1">
                      {language === 'ta' ? 'முக்கிய நடவடிக்கைகள்:' : 'Activities:'}
                    </span>
                    {activities.map((act, idx) => (
                      <div key={idx} className="flex items-center gap-1.5 text-xs text-slate-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                        <span className="truncate">{act}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Sports & Athletics Heritage */}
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockSports.map((sport) => {
              const name = getLocalized(sport, 'name');
              const description = getLocalized(sport, 'description');
              const achievements = getLocalized(sport, 'achievements');

              return (
                <div
                  key={sport.id}
                  className="rounded-3xl border border-slate-200 overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 bg-white flex flex-col group"
                >
                  <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                    <Image
                      src={sport.imageUrl}
                      alt={name}
                      fill
                      sizes="(max-width: 640px) 100vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <h3 className="text-white font-bold text-base drop-shadow-md">
                        {name}
                      </h3>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <p className="text-xs text-slate-600 leading-relaxed mb-3">
                      {description}
                    </p>

                    <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                      <div className="flex items-center gap-1.5">
                        <Trophy className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span className="truncate">{achievements}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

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
