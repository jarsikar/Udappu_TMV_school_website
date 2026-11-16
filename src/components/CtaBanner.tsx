'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { GraduationCap, ArrowRight, PhoneCall, Download } from 'lucide-react';

export function CtaBanner() {
  const { t } = useLanguage();

  return (
    <section className="bg-gradient-to-r from-[#5A0016] via-[#800020] to-[#5A0016] text-white py-16 relative overflow-hidden border-y-4 border-amber-500">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider mb-4 shadow-md">
          <GraduationCap className="w-4 h-4 text-slate-950" />
          <span>2026 Admissions</span>
        </div>

        <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-4 text-white drop-shadow-md">
          {t('ctaHeading')}
        </h2>

        <p className="max-w-2xl mx-auto text-sm sm:text-base text-amber-100/90 leading-relaxed mb-8">
          {t('ctaSubtitle')}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm shadow-xl hover:shadow-amber-500/30 transition-all transform hover:-translate-y-0.5"
          >
            <PhoneCall className="w-4 h-4 text-slate-950" />
            <span>{t('ctaContactBtn')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <a
            href="/grade1-application.pdf"
            download="P_Udappu_TMV_Grade1_Application.pdf"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-amber-400/40 backdrop-blur-md transition-all hover:border-amber-300"
          >
            <Download className="w-4 h-4 text-amber-400" />
            <span>{t('ctaProspectusBtn')}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
