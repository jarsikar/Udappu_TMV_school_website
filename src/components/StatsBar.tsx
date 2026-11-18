'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useLiveHomePage } from '@/sanity/client';
import { DEFAULT_HOME_PAGE_DATA } from '@/sanity/defaultHomeAboutData';
import { SmartCardGrid } from '@/components/SmartCardGrid';
import {
  Calendar,
  Users,
  GraduationCap,
  Trophy,
  Award,
  BookOpen,
  Building,
  Sparkles,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  calendar: Calendar,
  users: Users,
  graduationCap: GraduationCap,
  trophy: Trophy,
  award: Award,
  bookOpen: BookOpen,
  building: Building,
  sparkles: Sparkles,
};

export function StatsBar() {
  const { language } = useLanguage();
  const isTa = language === 'ta';
  const { homePage } = useLiveHomePage();

  const cards =
    homePage.statCards && homePage.statCards.length > 0
      ? homePage.statCards
      : DEFAULT_HOME_PAGE_DATA.statCards;

  return (
    <section className="relative z-20 -mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SmartCardGrid count={cards.length} variant="compact" className="gap-4 sm:gap-6">
        {cards.map((stat, idx) => {
          const Icon = ICON_MAP[stat.icon] || Calendar;
          const label = isTa ? stat.labelTa : stat.labelEn;
          const subtext = isTa ? stat.subtextTa : stat.subtextEn;

          return (
            <div
              key={idx}
              className="bg-white rounded-2xl p-5 sm:p-6 shadow-xl border border-amber-500/20 hover:border-amber-500/50 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col items-center text-center group"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 flex items-center justify-center mb-3 shadow-md group-hover:scale-110 transition-transform">
                <Icon className="w-6 h-6 stroke-[2.2]" />
              </div>

              <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#800020] tracking-tight">
                {stat.value}
              </div>

              <div className="text-xs sm:text-sm font-bold text-slate-800 mt-1 line-clamp-2">
                {label}
              </div>

              {subtext && (
                <div className="text-[11px] font-medium text-slate-500 mt-0.5">
                  {subtext}
                </div>
              )}
            </div>
          );
        })}
      </SmartCardGrid>
    </section>
  );
}
