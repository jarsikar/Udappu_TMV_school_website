'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import {
  mockSiteSettings,
  mockSchoolRegistry,
  mockTimeline,
  mockVisionMission,
  mockAnthem,
  mockHouses,
} from '@/data/mockData';
import { useLiveSiteSettings } from '@/sanity/client';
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
} from 'lucide-react';

export default function AboutPage() {
  const { language, t, getLocalized } = useLanguage();
  const { settings } = useLiveSiteSettings();
  const isTa = language === 'ta';
  const principalPhoto = settings.principalPhoto?.trim() || mockSiteSettings.principalPhoto;

  return (
    <div className="w-full bg-white overflow-x-hidden">
      {/* 1. Page Hero Banner */}
      <section className="relative py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-[#3B000E] via-[#5A0016] to-[#800020] text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=1920&q=80"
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

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 drop-shadow-md">
            {t('aboutHeroTitle')}
          </h1>

          <p className="max-w-3xl mx-auto text-sm sm:text-base text-amber-100/90 leading-relaxed font-normal">
            {t('aboutHeroSubtitle')}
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
                {language === 'ta' ? 'எமது தொலைநோக்கு (Vision)' : 'Our Vision'}
              </h2>
              <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
                {language === 'ta' ? mockVisionMission.vision_ta : mockVisionMission.vision_en}
              </p>
            </div>

            {/* Mission */}
            <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-lg border-t-4 border-amber-500 relative group hover:shadow-xl transition-all">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mb-6 shadow-xs">
                <Target className="w-7 h-7 text-amber-700" />
              </div>
              <h2 className="text-2xl font-extrabold text-amber-900 mb-3">
                {language === 'ta' ? 'எமது பணிக்கூற்று (Mission)' : 'Our Mission'}
              </h2>
              <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
                {language === 'ta' ? mockVisionMission.mission_ta : mockVisionMission.mission_en}
              </p>
            </div>
          </div>

          {/* Core Values 4-Grid */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-md border border-slate-200">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold text-amber-700 uppercase tracking-wider block mb-1">
                {language === 'ta' ? 'அடிப்படை விழுமியங்கள்' : 'Core Ideals'}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#800020]">
                {language === 'ta' ? 'பாடசாலையின் தாரக மந்திர விழுமியங்கள்' : 'Guiding Pillars of Character'}
              </h3>
            </div>

            <SmartCardGrid count={mockVisionMission.values.length} variant="standard">
              {mockVisionMission.values.map((val, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-amber-50/50 border border-amber-200/60 hover:bg-amber-100/60 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#800020] text-amber-300 font-bold text-sm flex items-center justify-center mb-3">
                    0{idx + 1}
                  </div>
                  <h4 className="font-bold text-slate-900 text-base mb-1">
                    {language === 'ta' ? val.title_ta : val.title_en}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {language === 'ta' ? val.desc_ta : val.desc_en}
                  </p>
                </div>
              ))}
            </SmartCardGrid>
          </div>

        </div>
      </section>

      {/* 2.5 Official School Registry & Administration Profile */}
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

          <SmartCardGrid count={6} variant="standard" className="gap-5">
            {/* 1. Official IDs */}
            <div className="bg-[#FAF8F5] p-6 rounded-2xl border border-amber-200/70 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#800020] text-amber-300 flex items-center justify-center font-bold">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-[#800020] text-sm">
                    {isTa ? 'அரச பதிவு இலக்கங்கள்' : 'Government Registry IDs'}
                  </h4>
                  <p className="text-[11px] text-slate-500">Ministry of Education</p>
                </div>
              </div>
              <div className="space-y-1.5 text-xs text-slate-700 pt-2 border-t border-amber-200/40">
                <div className="flex justify-between">
                  <span className="font-semibold text-slate-500">{isTa ? 'கணக்கெடுப்பு இலக்கம் (Census No):' : 'Census No:'}</span>
                  <span className="font-bold text-slate-900">{mockSchoolRegistry.censusNo}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-slate-500">{isTa ? 'பாடசாலை இலக்கம் (School ID):' : 'School ID:'}</span>
                  <span className="font-bold text-slate-900">{mockSchoolRegistry.schoolId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-slate-500">{isTa ? 'பாடசாலை வகை (Type):' : 'School Type:'}</span>
                  <span className="font-bold text-[#800020] bg-maroon-50 px-2 py-0.5 rounded border border-maroon-200">
                    Type {mockSchoolRegistry.schoolType} (Grades 1–13)
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-slate-500">{isTa ? 'நிலப்பரப்பு (Land Area):' : 'Campus Land Area:'}</span>
                  <span className="font-bold text-slate-900">{mockSchoolRegistry.landArea}</span>
                </div>
              </div>
            </div>

            {/* 2. Educational Administration */}
            <div className="bg-[#FAF8F5] p-6 rounded-2xl border border-amber-200/70 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-amber-600 text-white flex items-center justify-center font-bold">
                  <Building className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm">
                    {isTa ? 'கல்வி நிருவாகப் பிரிவு' : 'Educational Administration'}
                  </h4>
                  <p className="text-[11px] text-slate-500">Zonal & Provincial Hierarchy</p>
                </div>
              </div>
              <div className="space-y-1.5 text-xs text-slate-700 pt-2 border-t border-amber-200/40">
                <div>
                  <span className="font-semibold text-slate-500 block">{isTa ? 'கல்விக் கோட்டம்:' : 'Division:'}</span>
                  <span className="font-bold text-slate-900">{isTa ? mockSchoolRegistry.division_ta : mockSchoolRegistry.division_en}</span>
                </div>
                <div>
                  <span className="font-semibold text-slate-500 block">{isTa ? 'கல்வி வலயம்:' : 'Education Zone:'}</span>
                  <span className="font-bold text-slate-900">{isTa ? mockSchoolRegistry.zone_ta : mockSchoolRegistry.zone_en}</span>
                </div>
                <div>
                  <span className="font-semibold text-slate-500 block">{isTa ? 'மாகாணம்:' : 'Province:'}</span>
                  <span className="font-bold text-[#800020]">{isTa ? mockSchoolRegistry.province_ta : mockSchoolRegistry.province_en}</span>
                </div>
              </div>
            </div>

            {/* 3. Divisional Secretariat & Village */}
            <div className="bg-[#FAF8F5] p-6 rounded-2xl border border-amber-200/70 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#800020] text-amber-300 flex items-center justify-center font-bold">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-[#800020] text-sm">
                    {isTa ? 'பிரதேச செயலகம் & கிராமம்' : 'Divisional Secretariat & GN'}
                  </h4>
                  <p className="text-[11px] text-slate-500">Local Authority</p>
                </div>
              </div>
              <div className="space-y-1.5 text-xs text-slate-700 pt-2 border-t border-amber-200/40">
                <div>
                  <span className="font-semibold text-slate-500 block">{isTa ? 'பிரதேச செயலகம்:' : 'Divisional Secretariat:'}</span>
                  <span className="font-bold text-slate-900">{isTa ? mockSchoolRegistry.dsDivision_ta : mockSchoolRegistry.dsDivision_en}</span>
                </div>
                <div>
                  <span className="font-semibold text-slate-500 block">{isTa ? 'கிராம அலுவலர் பிரிவு:' : 'Grama Niladhari Division:'}</span>
                  <span className="font-bold text-slate-900">{isTa ? mockSchoolRegistry.gnDivision_ta : mockSchoolRegistry.gnDivision_en}</span>
                </div>
                <div>
                  <span className="font-semibold text-slate-500 block">{isTa ? 'முகவரி:' : 'Campus Address:'}</span>
                  <span className="font-bold text-slate-900">{isTa ? mockSchoolRegistry.address_ta : mockSchoolRegistry.address_en}</span>
                </div>
              </div>
            </div>

            {/* 4. Founder & Inception */}
            <div className="bg-[#FAF8F5] p-6 rounded-2xl border border-amber-200/70 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm">
                    {isTa ? 'நிறுவனர் & ஸ்தாபக ஆண்டு' : 'Founder & Foundation (1903)'}
                  </h4>
                  <p className="text-[11px] text-slate-500">123+ Years of Legacy</p>
                </div>
              </div>
              <div className="space-y-1.5 text-xs text-slate-700 pt-2 border-t border-amber-200/40">
                <div>
                  <span className="font-semibold text-slate-500 block">{isTa ? 'நிறுவனர் & முதல் அதிபர்:' : 'Founder & 1st Principal:'}</span>
                  <span className="font-bold text-[#800020]">{isTa ? mockSchoolRegistry.founder_ta : mockSchoolRegistry.founder_en}</span>
                </div>
                <div>
                  <span className="font-semibold text-slate-500 block">{isTa ? 'நூற்றாண்டு விழா (Centenary):' : 'Centenary Celebrated:'}</span>
                  <span className="font-bold text-slate-900">{isTa ? '2003 ஆம் ஆண்டு (100th Jubilee)' : 'Year 2003 (100th Jubilee)'}</span>
                </div>
              </div>
            </div>

            {/* 5. Present Leadership & Faculty */}
            <div className="bg-[#FAF8F5] p-6 rounded-2xl border border-amber-200/70 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#800020] text-amber-300 flex items-center justify-center font-bold">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-[#800020] text-sm">
                    {isTa ? 'தற்போதைய அதிபர் & ஆளணி' : 'Principal & Faculty'}
                  </h4>
                  <p className="text-[11px] text-slate-500">Administrative Leadership</p>
                </div>
              </div>
              <div className="space-y-1.5 text-xs text-slate-700 pt-2 border-t border-amber-200/40">
                <div>
                  <span className="font-semibold text-slate-500 block">{isTa ? 'தற்போதைய அதிபர்:' : 'Current Principal:'}</span>
                  <span className="font-bold text-slate-900">{isTa ? mockSchoolRegistry.principal_ta : mockSchoolRegistry.principal_en}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-slate-500">{isTa ? 'ஆசிரியர் குழாம்:' : 'Permanent Faculty:'}</span>
                  <span className="font-bold text-slate-900">37 (SLPS & SLTS)</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-slate-500">{isTa ? 'மாணவர் எண்ணிக்கை:' : 'Enrolled Students:'}</span>
                  <span className="font-bold text-[#800020]">451 (22 Classes)</span>
                </div>
              </div>
            </div>

            {/* 6. Communication Contacts */}
            <div className="bg-[#FAF8F5] p-6 rounded-2xl border border-amber-200/70 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-amber-600 text-white flex items-center justify-center font-bold">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm">
                    {isTa ? 'தொடர்பாடல் வழிகள்' : 'Official School Contacts'}
                  </h4>
                  <p className="text-[11px] text-slate-500">Direct Inquiries</p>
                </div>
              </div>
              <div className="space-y-1.5 text-xs text-slate-700 pt-2 border-t border-amber-200/40">
                <div>
                  <span className="font-semibold text-slate-500 block">{isTa ? 'தொலைபேசி:' : 'Telephone:'}</span>
                  <span className="font-bold text-slate-900 font-mono text-[11px]">{mockSchoolRegistry.phone}</span>
                </div>
                <div>
                  <span className="font-semibold text-slate-500 block">{isTa ? 'மின்னஞ்சல்:' : 'Official Email:'}</span>
                  <span className="font-bold text-[#800020] font-mono text-[11px]">{mockSchoolRegistry.email}</span>
                </div>
              </div>
            </div>

          </SmartCardGrid>
        </div>
      </section>

      {/* 3. School History Timeline */}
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
            {mockTimeline.map((item, idx) => {
              const title = getLocalized(item, 'title');
              const description = getLocalized(item, 'description');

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
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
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
              <span>{t('anthemTitle')}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2">
              {language === 'ta' ? mockAnthem.title_ta : mockAnthem.title_en}
            </h2>
            <p className="text-xs sm:text-sm text-amber-200/90 font-medium">
              {language === 'ta' ? mockAnthem.author_ta : mockAnthem.author_en}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start bg-black/25 backdrop-blur-md p-8 sm:p-12 rounded-3xl border border-amber-400/30 shadow-2xl">
            {/* Lyrics Column (Tamil verses or English transliteration based on active language) */}
            <div className="md:col-span-7 space-y-3 font-serif text-center md:text-left border-b md:border-b-0 md:border-r border-amber-400/20 pb-8 md:pb-0 md:pr-8">
              <div className="text-xs uppercase tracking-wider text-amber-300 font-sans font-bold mb-3">
                {language === 'ta' ? 'பாடசாலைக் கீத வரிகள்' : 'Phonetic Transliteration (English Letters)'}
              </div>
              {(language === 'ta' ? mockAnthem.lyrics_ta : mockAnthem.lyrics_en).map((line, idx) => (
                <p
                  key={idx}
                  className={`text-sm sm:text-base leading-relaxed ${
                    line === '' ? 'h-3' : 'text-amber-100 font-medium tracking-wide'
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
                  {language === 'ta' ? 'கீதத்தின் தாற்பரியம்' : 'Poetic Meaning & Translation'}
                </h4>
                <p className="italic text-amber-100/90 leading-relaxed">
                  &ldquo;{language === 'ta' ? (mockAnthem.summary_ta || mockAnthem.summary_en) : mockAnthem.summary_en}&rdquo;
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-400/30 text-amber-200">
                <span className="font-semibold block text-xs text-amber-300 mb-0.5">
                  {language === 'ta' ? 'பாடல் ஆசிரியர் விபரம்:' : 'Lyricist Credit:'}
                </span>
                <span className="text-xs">
                  {language === 'ta' ? mockAnthem.author_ta : mockAnthem.author_en}
                </span>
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
                      alt={mockSiteSettings.principalName_en}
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
                        {language === 'ta' ? 'அதிபர் அலுவலகம்' : 'Office of the Principal'}
                      </p>
                    </div>
                  )}
                </div>

                <h3 className="text-xl font-extrabold text-[#800020]">
                  {language === 'ta' ? (settings.principalName_ta || mockSiteSettings.principalName_ta) : (settings.principalName_en || mockSiteSettings.principalName_en)}
                </h3>
                <p className="text-xs font-bold text-amber-700 mt-1">
                  {language === 'ta' ? (settings.principalDesignation_ta || mockSiteSettings.principalDesignation_ta) : (settings.principalDesignation_en || mockSiteSettings.principalDesignation_en)}
                </p>
              </div>

              {/* Message Details */}
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-12 space-y-6">
                <div>
                  <span className="text-xs font-bold text-amber-700 uppercase tracking-wider block mb-1">
                    {t('principalSectionBadge')}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#800020]">
                    {t('principalTitle')}
                  </h2>
                </div>

                <div className="relative pl-6 border-l-4 border-amber-500 py-1 italic text-slate-700 text-sm sm:text-base font-serif bg-amber-50/50 p-4 rounded-r-xl">
                  <Quote className="w-8 h-8 text-amber-400/40 absolute -top-3 -left-3" />
                  <p className="leading-relaxed">
                    &ldquo;{t('principalQuote')}&rdquo;
                  </p>
                </div>

                <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <p>
                    {language === 'ta'
                      ? 'பு/உடப்பு தமிழ் மகா வித்தியாலயத்தின் 123+ ஆண்டுகால கல்விப் பயணமானது அயராத உழைப்பு, ஈடு இணையற்ற அர்ப்பணிப்பு, மற்றும் கிராமிய சமூக மேம்பாட்டுக்கான உன்னத வரலாற்றுப் பாதையாகும். 1903 ஆம் ஆண்டு திரு. மு. இளையதம்பி அவர்களாலும் ஊர்மக்களாலும் ஆரம்பிக்கப்பட்டு, 2003 இல் நூற்றாண்டு விழா கண்டு, இன்று 7.8 ஏக்கர் பரப்பளவில் 1C வகை பாடசாலையாக 451 மாணவர்கள் மற்றும் 37 ஆசிரியர்களுடன் கம்பீரமாக மிளிர்கின்றது.'
                      : 'The 123+ year legacy of P/Udappu Tamil Maha Vidyalayam stands as an inspiring testament to perseverance, academic distinction, and dedicated community transformation. Founded in 1903 by visionary founder Mr. M. Ilayathambi and the elders of Udappu village, having celebrated our historic Centenary in 2003, our school today spans 7.8 acres with 22 parallel classes from Grade 1 to Grade 13 (Arts & Commerce streams), 451 students, and 37 devoted faculty members.'}
                  </p>
                  <p>
                    {language === 'ta'
                      ? '«ஓது - உணர் - ஒழுகு» என்ற எமது தாரக மந்திரத்தின் வழியில் நின்று, சிறந்த கல்வியின் மூலம் சிரேஷ்டமான பிள்ளைகளையும், திறமையான மாணவர்களையும் அர்ப்பணிப்புடன் உருவாக்குவதே எமது இலட்சியமாகும். சாதாரண தர விஞ்ஞான ஆய்வுகூடம், கணினி அலகு (ICT Lab), நூலகம், அழகியல் அரங்கம் மற்றும் 7.8 ஏக்கர் விளையாட்டு மைதானம் ஊடாக மாணவர்களின் பன்முகத் திறன்கள் வளர்க்கப்படுகின்றன. பெற்றோர், பழைய மாணவர்கள் (PPA) மற்றும் பாடசாலை அபிவிருத்தி சங்கத்திற்கு (SDS) எனது மனமார்ந்த நன்றிகள்.'
                      : 'Guided by our motto "Learn • Realize • Practice", our institutional objective is molding noble children and skilled students through excellence and quality in education. Supported by our Science Lab (O/L), Computer Unit (ICT Lab), Library, Aesthetics Studio, and 7.8-acre sports pavilion, we empower learners to achieve their highest aspirations. I express heartfelt appreciation to our parents, School Development Society (SDS), and Past Pupils\' Association (PPA).'}
                  </p>
                </div>

                {/* Mobile Principal Portrait & Signature (Positioned directly above name on mobile, hidden on desktop) */}
                <div className="lg:hidden pt-4 border-t border-slate-200">
                  <div className="my-6 mx-auto w-52 h-64 sm:w-64 sm:h-76 max-w-[240px] sm:max-w-[260px] rounded-2xl overflow-hidden shadow-xl border-4 border-amber-400/80 bg-gradient-to-br from-[#3B000E] via-[#5A0016] to-[#800020] relative">
                    {principalPhoto ? (
                      <Image
                        src={principalPhoto}
                        alt={mockSiteSettings.principalName_en}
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
                          {language === 'ta' ? 'அதிபர் அலுவலகம்' : 'Office of the Principal'}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="text-center">
                    <h3 className="text-xl font-extrabold text-[#800020]">
                      {language === 'ta' ? (settings.principalName_ta || mockSiteSettings.principalName_ta) : (settings.principalName_en || mockSiteSettings.principalName_en)}
                    </h3>
                    <p className="text-xs font-bold text-amber-700 mt-1">
                      {language === 'ta' ? (settings.principalDesignation_ta || mockSiteSettings.principalDesignation_ta) : (settings.principalDesignation_en || mockSiteSettings.principalDesignation_en)}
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
              const name = language === 'ta' ? house.name_ta : house.name_en;
              const colorName = language === 'ta' ? house.colorName_ta : house.colorName_en;
              const motto = language === 'ta' ? house.motto_ta : house.motto_en;
              const master = language === 'ta' ? house.master_ta : house.master_en;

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
                        {language === 'ta' ? 'இல்ல ஆசிரியர்:' : 'House Master:'}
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
