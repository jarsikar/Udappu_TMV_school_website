'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useLiveHomePage } from '@/sanity/client';
import { ArrowRight, Bell, Sparkles, Compass } from 'lucide-react';
import { playfairDisplay, notoSerifTamil } from '@/app/fonts';

export function HeroBanner() {
  const { language, t } = useLanguage();
  const { homePage } = useLiveHomePage();

  const isTa = language === 'ta';
  const schoolName_ta = homePage.schoolNameTa || homePage.heroTitleTa;
  const schoolName_en = homePage.schoolNameEn || homePage.heroTitleEn;
  const motto_ta = homePage.mottoTa;
  const motto_en = homePage.mottoEn;
  const foundedYear = homePage.foundedYear || 1903;
  const heroBadge = isTa ? homePage.heroBadgeTa : homePage.heroBadgeEn;
  const heroSubtitle = isTa ? homePage.heroSubtitleTa : homePage.heroSubtitleEn;
  const heroBgImage = homePage.heroCoverImage || (homePage.photos && homePage.photos[0]) || '/hero-entrance.png';

  const ctaPrimaryLabel = isTa ? homePage.heroCtaPrimaryLabelTa : homePage.heroCtaPrimaryLabelEn;
  const ctaPrimaryUrl = homePage.heroCtaPrimaryUrl || '#notices-section';
  const ctaSecondaryLabel = isTa ? homePage.heroCtaSecondaryLabelTa : homePage.heroCtaSecondaryLabelEn;
  const ctaSecondaryUrl = homePage.heroCtaSecondaryUrl || '/about';

  const admissionsBadge = isTa ? homePage.admissionsBadgeTa : homePage.admissionsBadgeEn;
  const admissionsBtnLabel = isTa ? homePage.admissionsButtonLabelTa : homePage.admissionsButtonLabelEn;
  const admissionsLink = homePage.admissionsFileUrl || homePage.admissionsUrl || '/grade1-application.pdf';

  return (
    <section className="relative min-h-[calc(100svh-96px)] sm:min-h-[580px] lg:min-h-[640px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#3B000E] via-[#5A0016] to-[#800020] text-white">
      {/* Background Image with Rich Maroon Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroBgImage}
          alt={`${schoolName_ta} - ${schoolName_en}`}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-105 transition-transform duration-1000 ease-out opacity-100"
        />
        {/* Softened Signature Maroon Gradient Overlay (Photo shows through naturally with high legibility) */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#4a0815]/75 via-[#5c0a1a]/62 to-[#2e040c]/80" />
        <div className="absolute inset-0 bg-black/15" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 lg:py-20 text-center flex flex-col items-center">
        
        {/* Academic Heritage Pill */}
        <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-amber-400/40 text-amber-300 text-[11px] sm:text-sm font-semibold mb-5 shadow-lg animate-in fade-in slide-in-from-bottom-2 text-center leading-snug">
          <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 shrink-0" />
          <span>{heroBadge}</span>
          <span className="text-amber-400/60">•</span>
          <span className="text-white/90">Est. {foundedYear}</span>
        </div>

        {/* Dedicated Hero Title Block */}
        <div className="my-3 sm:my-4 px-3 py-3 rounded-2xl bg-black/25 backdrop-blur-[2px] border-y border-amber-400/30 w-full max-w-4xl mx-auto">
          {/* Primary School Title */}
          <h1
            style={{ fontFamily: isTa ? notoSerifTamil.style.fontFamily : playfairDisplay.style.fontFamily }}
            className={`text-[34px] xs:text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.2] tracking-tight text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)] ${
              isTa ? notoSerifTamil.className : playfairDisplay.className
            }`}
          >
            {isTa ? schoolName_ta : schoolName_en}
          </h1>

          {/* Secondary Bilingual School Name */}
          <div className="flex items-center justify-center gap-2.5 mt-2">
            <span className="h-[1.5px] w-7 sm:w-12 bg-amber-400/70 shrink-0" />
            <h2
              style={!isTa ? { fontFamily: notoSerifTamil.style.fontFamily } : undefined}
              className={
                isTa
                  ? 'text-xs sm:text-base font-bold tracking-[0.14em] uppercase text-white/95 text-center'
                  : `text-sm sm:text-lg font-bold text-white/95 text-center ${notoSerifTamil.className}`
              }
            >
              {isTa ? schoolName_en : schoolName_ta}
            </h2>
            <span className="h-[1.5px] w-7 sm:w-12 bg-amber-400/70 shrink-0" />
          </div>
        </div>

        {/* Motto Ribbon */}
        <div className="inline-block bg-gradient-to-r from-amber-500/20 via-amber-500/30 to-amber-500/20 border-y border-amber-400/50 py-2 px-3.5 sm:px-6 rounded-md mb-5 backdrop-blur-xs max-w-md mx-auto">
          <p className="text-amber-300 font-bold text-xs sm:text-base tracking-wide italic leading-relaxed">
            <span className="text-amber-200/70 mr-1.5">{t('heroMottoPrefix')}</span>
            {isTa ? motto_ta : motto_en}
          </p>
        </div>

        {/* Vision / Subtitle */}
        <p className="text-xs sm:text-base font-normal text-white/75 leading-relaxed max-w-xl mx-auto mb-7 drop-shadow-xs px-1">
          {heroSubtitle}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8 w-full max-w-xs sm:max-w-none">
          <a
            href={ctaPrimaryUrl}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 sm:py-3.5 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm shadow-xl hover:shadow-amber-500/20 transition-all transform hover:-translate-y-0.5 cursor-pointer"
          >
            <Bell className="w-4 h-4 text-slate-900" />
            <span>{ctaPrimaryLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <Link
            href={ctaSecondaryUrl}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 sm:py-3.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/25 backdrop-blur-md transition-all hover:border-amber-400"
          >
            <Compass className="w-4 h-4 text-amber-400" />
            <span>{ctaSecondaryLabel}</span>
          </Link>
        </div>

        {/* Admissions Alert Strip */}
        {homePage.admissionsEnabled && (
          <div className="w-full max-w-xl mx-auto bg-black/40 backdrop-blur-md border border-amber-400/30 rounded-xl p-3 sm:p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <span className="flex h-3 w-3 relative shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
              </span>
              <span className="text-xs sm:text-sm font-semibold text-amber-100">
                {admissionsBadge}
              </span>
            </div>
            <a
              href={admissionsLink}
              download="P_Udappu_TMV_Grade1_Application.pdf"
              className="shrink-0 text-xs font-bold text-amber-400 hover:text-amber-300 underline flex items-center gap-1"
            >
              <span>{admissionsBtnLabel}</span>
              <ArrowRight className="w-3 h-3" />
            </a>
          </div>
        )}

      </div>
    </section>
  );
}
