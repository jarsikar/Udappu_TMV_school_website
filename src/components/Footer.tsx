'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { mockSiteSettings, mockHouses } from '@/data/mockData';
import { useLiveHomePage } from '@/sanity/client';
import { DEFAULT_HOME_PAGE_DATA } from '@/sanity/defaultHomeAboutData';
import { SchoolCrest } from './SchoolCrest';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Lock,
  ExternalLink,
  Award,
} from 'lucide-react';

export function Footer() {
  const { language, t } = useLanguage();
  const { homePage } = useLiveHomePage();

  const schoolName_ta = homePage.schoolNameTa || homePage.heroTitleTa || DEFAULT_HOME_PAGE_DATA.schoolNameTa;
  const schoolName_en = homePage.schoolNameEn || homePage.heroTitleEn || DEFAULT_HOME_PAGE_DATA.schoolNameEn;
  const motto_ta = homePage.mottoTa || DEFAULT_HOME_PAGE_DATA.mottoTa;
  const motto_en = homePage.mottoEn || DEFAULT_HOME_PAGE_DATA.mottoEn;
  const phone = homePage.phone || DEFAULT_HOME_PAGE_DATA.phone;
  const email = homePage.email || DEFAULT_HOME_PAGE_DATA.email;
  const address_ta = homePage.addressTa || DEFAULT_HOME_PAGE_DATA.addressTa;
  const address_en = homePage.addressEn || DEFAULT_HOME_PAGE_DATA.addressEn;
  const foundedYear = homePage.foundedYear || 1903;
  const yearsOfExcellence = foundedYear ? 2026 - foundedYear : 123;

  return (
    <footer className="bg-gradient-to-b from-[#4A0012] via-[#3B000E] to-[#250009] text-white pt-16 pb-8 border-t-4 border-amber-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          
          {/* Col 1: Identity & Motto */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <SchoolCrest className="w-14 h-14" />
              <div>
                <h3 className="font-bold text-lg text-amber-300 leading-tight">
                  {language === 'ta' ? schoolName_ta : schoolName_en}
                </h3>
                <p className="text-xs text-amber-100/70">
                  {language === 'ta' ? schoolName_en : schoolName_ta}
                </p>
              </div>
            </div>

            <p className="text-xs text-amber-200/90 italic font-medium bg-black/20 p-2.5 rounded border border-amber-500/20">
              {language === 'ta' ? motto_ta : motto_en}
            </p>

            <p className="text-xs text-slate-300 leading-relaxed">
              {t('footerAboutDesc')}
            </p>

            {/* School Houses Badges */}
            <div className="pt-2">
              <span className="text-[11px] font-semibold text-amber-300 block mb-1.5 uppercase tracking-wider">
                {language === 'ta' ? 'பாடசாலை இல்லங்கள்' : 'School Houses (Illams)'}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {mockHouses.map((house) => (
                  <span
                    key={house.name_en}
                    className="inline-flex items-center gap-1.5 text-[11px] px-2 py-0.5 rounded-full bg-white/10 text-white border border-white/15"
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: house.colorHex }}
                    />
                    <span>{language === 'ta' ? house.name_ta : house.name_en}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              {t('footerLinksTitle')}
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <Link href="/" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span className="text-amber-500">›</span> {t('navHome')}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span className="text-amber-500">›</span> {t('navAbout')}
                </Link>
              </li>
              <li>
                <Link href="/academics" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span className="text-amber-500">›</span> {t('navAcademics')}
                </Link>
              </li>
              <li>
                <Link href="/notices" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span className="text-amber-500">›</span> {t('navNotices')}
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span className="text-amber-500">›</span> {t('navEvents')}
                </Link>
              </li>
              <li>
                <Link href="/achievements" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span className="text-amber-500">›</span> {t('navAchievements')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span className="text-amber-500">›</span> {t('navContact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact & Hours */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              {t('footerContactTitle')}
            </h4>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{language === 'ta' ? address_ta : address_en}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`tel:${phone}`} className="hover:text-amber-300">
                  {phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`mailto:${email}`} className="hover:text-amber-300">
                  {email}
                </a>
              </div>
              <div className="flex items-start gap-2.5 pt-2 border-t border-white/10 text-amber-200/80">
                <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{t('footerSchoolHours')}</span>
              </div>
            </div>
          </div>

          {/* Col 4: School Portal & Accreditations */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              {language === 'ta' ? 'அங்கீகாரம் & நிர்வாகம்' : 'Governance & IDs'}
            </h4>
            <div className="space-y-1 text-xs text-slate-300 leading-relaxed">
              <p>
                {language === 'ta'
                  ? 'புத்தளம் தெற்கு கோட்டம், புத்தளம் கல்வி வலயம், வடமேல் மாகாணம்.'
                  : 'Puttalam South Division, Puttalam Education Zone, North Western Province.'}
              </p>
              <div className="pt-1 text-[11px] text-amber-200/80 font-mono space-y-0.5">
                <div>Census No: 18136 • School ID: 85323</div>
                <div>{language === 'ta' ? 'தரம் 1 முதல் 13 வரையான மகா வித்தியாலயம்' : 'Collegiate School (Grades 1–13)'}</div>
              </div>
            </div>

            <div className="bg-black/30 p-3.5 rounded-lg border border-amber-500/30 space-y-2">
              <div className="flex items-center gap-2 text-amber-300 text-xs font-semibold">
                <Lock className="w-4 h-4" />
                <span>{t('footerAdminLink')}</span>
              </div>
              <p className="text-[11px] text-slate-400">
                {language === 'ta'
                  ? 'அறிவித்தல்கள், நிகழ்வுகள் மற்றும் படங்களை உடனுக்குடன் புதுப்பிக்க ஆசிரியர்களுக்கான Sanity CMS தளம்.'
                  : 'Teacher portal powered by Sanity.io Headless CMS to publish live bulletins and media.'}
              </p>
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300 font-bold underline pt-1"
              >
                <span>{t('staffLogin')}</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs">
              <Award className="w-4 h-4 text-amber-400" />
              <span>Founded in 1903 • 123+ Years of Legacy</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <div className="flex flex-col items-center sm:items-start gap-1 text-center sm:text-left">
            <p>{t('footerCopyright')}</p>
            <p className="text-xs text-slate-400/75">
              {t('footerCredit')}{' '}
              <a
                href="https://www.linkedin.com/in/jarsikar-nallavairan-9448753a5"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300/85 hover:text-amber-300 underline-offset-2 hover:underline transition-colors"
              >
                {language === 'ta' ? 'ந. ஜர்சிகர்' : 'N. Jarsikar'}
              </a>
            </p>
          </div>
          <div className="flex items-center gap-4 text-amber-200/70 shrink-0">
            <span>{t('footerMotto')}</span>
            <span>•</span>
            <Link href="/admin" className="hover:text-amber-300 transition-colors">
              Staff Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
