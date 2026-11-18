'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { mockSiteSettings } from '@/data/mockData';
import { useLiveSiteSettings } from '@/sanity/client';
import { SmartCardGrid } from '@/components/SmartCardGrid';
import { Calendar, Users, GraduationCap, Trophy } from 'lucide-react';

export function StatsBar() {
  const { language, t } = useLanguage();
  const isTa = language === 'ta';
  const { settings } = useLiveSiteSettings();

  const foundedYear = settings.foundedYear || mockSiteSettings.foundedYear;
  const yearsOfExcellence = mockSiteSettings.yearsOfExcellence; // 123+
  const totalStudents = settings.totalStudents || mockSiteSettings.totalStudents; // 451
  const totalTeachers = settings.totalTeachers || mockSiteSettings.totalTeachers; // 37
  const universityRate = settings.awardsCount || mockSiteSettings.awardsCount; // 89%

  const stats = [
    {
      icon: Calendar,
      value: `${yearsOfExcellence}+`,
      label: t('statYearsLabel'),
      subtext: isTa ? '1903 முதல் கல்விப் பாரம்பரியம்' : 'Since 1903 Foundation',
    },
    {
      icon: Users,
      value: `${totalStudents}+`,
      label: t('statStudentsLabel'),
      subtext: isTa ? 'தரம் 1–13 (22 வகுப்புக்கள்)' : 'Grades 1–13 (22 Classes)',
    },
    {
      icon: GraduationCap,
      value: `${totalTeachers}`,
      label: t('statTeachersLabel'),
      subtext: isTa ? 'இலங்கை அதிபர் & ஆசிரியர் சேவை' : 'SLPS & SLTS Permanent Staff',
    },
    {
      icon: Trophy,
      value: `${universityRate}%`,
      label: t('statAwardsLabel'),
      subtext: isTa ? 'பல்கலைக்கழக பிரவேச தகைமை' : 'University Entrance Rate',
    },
  ];

  return (
    <section className="relative z-20 -mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SmartCardGrid count={stats.length} variant="compact" className="gap-4 sm:gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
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
                {stat.label}
              </div>

              <div className="text-[11px] font-medium text-slate-500 mt-0.5">
                {stat.subtext}
              </div>
            </div>
          );
        })}
      </SmartCardGrid>
    </section>
  );
}
