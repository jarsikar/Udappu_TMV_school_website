'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { mockSiteSettings } from '@/data/mockData';
import { useLiveSiteSettings } from '@/sanity/client';
import { Quote, ArrowRight, Award, CheckCircle } from 'lucide-react';

export function PrincipalsWelcome() {
  const { language, t } = useLanguage();
  const { settings } = useLiveSiteSettings();

  const principalPhoto = settings.principalPhoto?.trim() ? settings.principalPhoto : mockSiteSettings.principalPhoto;
  const principalName_en = settings.principalName_en?.trim() ? settings.principalName_en : mockSiteSettings.principalName_en;
  const principalName_ta = settings.principalName_ta?.trim() ? settings.principalName_ta : mockSiteSettings.principalName_ta;
  const principalMessage_ta = settings.principalMessage_ta?.trim() ? settings.principalMessage_ta : mockSiteSettings.principalMessage_ta;
  const principalMessage_en = settings.principalMessage_en?.trim() ? settings.principalMessage_en : mockSiteSettings.principalMessage_en;
  const principalDesignation_ta = settings.principalDesignation_ta?.trim() ? settings.principalDesignation_ta : mockSiteSettings.principalDesignation_ta;
  const principalDesignation_en = settings.principalDesignation_en?.trim() ? settings.principalDesignation_en : mockSiteSettings.principalDesignation_en;

  return (
    <section className="py-20 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200/80 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            
            {/* Principal Photo Column */}
            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col items-center justify-center bg-gradient-to-b from-maroon-50 to-white relative">
              <div className="relative w-60 h-72 sm:w-72 sm:h-84 rounded-2xl overflow-hidden shadow-2xl border-4 border-amber-400/80 group bg-gradient-to-br from-[#3B000E] via-[#5A0016] to-[#800020]">
                {principalPhoto ? (
                  <Image
                    src={principalPhoto}
                    alt={principalName_en}
                    fill
                    sizes="(max-width: 768px) 280px, 320px"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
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
                      {language === 'ta' ? 'அதிபர் அலுவலகம்' : 'Office of the Principal'}
                    </p>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#5A0016]/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 right-3 text-center bg-black/40 backdrop-blur-xs py-1.5 px-3 rounded-lg border border-white/20">
                  <span className="text-xs font-semibold text-amber-300">
                    {language === 'ta' ? 'அதிபர்' : 'Principal'}
                  </span>
                </div>
              </div>

              {/* Verified Badge */}
              <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-[#800020] bg-maroon-100/60 px-3 py-1 rounded-full border border-maroon-200">
                <CheckCircle className="w-3.5 h-3.5 text-amber-600" />
                <span>{language === 'ta' ? 'இலங்கை அதிபர் சேவை (SLPS III)' : 'Sri Lanka Principals\' Service (SLPS III)'}</span>
              </div>
            </div>

            {/* Principal Message Column */}
            <div className="lg:col-span-7 p-8 sm:p-12 space-y-6">
              
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-maroon-100 text-[#800020] text-xs font-bold uppercase tracking-wider">
                <Award className="w-3.5 h-3.5 text-amber-600" />
                <span>{t('principalSectionBadge')}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#800020] tracking-tight">
                {t('principalTitle')}
              </h2>

              {/* Quote Box */}
              <div className="relative pl-6 border-l-4 border-amber-500 py-1 italic text-slate-700 text-sm sm:text-base font-serif bg-amber-50/50 p-4 rounded-r-xl">
                <Quote className="w-8 h-8 text-amber-400/40 absolute -top-3 -left-3" />
                <p className="leading-relaxed">
                  &ldquo;{t('principalQuote')}&rdquo;
                </p>
              </div>

              {/* Message Content */}
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {language === 'ta' ? principalMessage_ta : principalMessage_en}
              </p>

              {/* Signature & Designation */}
              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-bold text-slate-900 text-base sm:text-lg">
                    {language === 'ta' ? principalName_ta : principalName_en}
                  </h3>
                  <p className="text-xs font-semibold text-amber-700">
                    {language === 'ta' ? principalDesignation_ta : principalDesignation_en}
                  </p>
                </div>

                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#800020] hover:bg-[#5A0016] text-white text-xs font-bold shadow-md hover:shadow-lg transition-all"
                >
                  <span>{t('principalReadMore')}</span>
                  <ArrowRight className="w-4 h-4 text-amber-400" />
                </Link>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
