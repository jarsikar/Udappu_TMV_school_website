'use client';

import React, { useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { mockSiteSettings } from '@/data/mockData';
import { useLiveNotices, useLiveSiteSettings } from '@/sanity/client';
import { cleanTitle } from './FormattedText';
import { SchoolCrest } from './SchoolCrest';
import {
  Phone,
  Mail,
  Lock,
  Bell,
  Globe,
  Home,
  Landmark,
  GraduationCap,
  Calendar,
  Trophy,
} from 'lucide-react';

export function Header() {
  const { language, toggleLanguage, t } = useLanguage();
  const pathname = usePathname();
  const { notices } = useLiveNotices();
  const { settings } = useLiveSiteSettings();

  const navScrollContainerRef = useRef<HTMLDivElement | null>(null);
  const activeNavRef = useRef<HTMLAnchorElement | null>(null);

  const navLinks = [
    { href: '/', label: t('navHome'), icon: Home },
    { href: '/about', label: t('navAbout'), icon: Landmark },
    { href: '/academics', label: t('navAcademics'), icon: GraduationCap },
    { href: '/notices', label: t('navNotices'), icon: Bell },
    { href: '/events', label: t('navEvents'), icon: Calendar },
    { href: '/achievements', label: t('navAchievements'), icon: Trophy },
    { href: '/contact', label: t('navContact'), icon: Phone },
  ];

  // Auto-scroll active route pill into center view on mobile navigation
  useEffect(() => {
    if (activeNavRef.current && navScrollContainerRef.current) {
      const container = navScrollContainerRef.current;
      const el = activeNavRef.current;
      const left = el.offsetLeft - (container.clientWidth - el.clientWidth) / 2;
      container.scrollTo({ left, behavior: 'smooth' });
    }
  }, [pathname]);

  // Pick live urgent notice first, fallback to siteSettings ticker
  const latestUrgentNotice = notices.find((n) => n.category === 'Urgent');
  const rawUrgentText = latestUrgentNotice
    ? language === 'ta'
      ? latestUrgentNotice.title_ta
      : latestUrgentNotice.title_en
    : language === 'ta'
    ? (settings.urgentTicker_ta?.trim() ? settings.urgentTicker_ta : mockSiteSettings.urgentTicker_ta)
    : (settings.urgentTicker_en?.trim() ? settings.urgentTicker_en : mockSiteSettings.urgentTicker_en);
  const urgentText = cleanTitle(rawUrgentText);

  const phone = settings.phone?.trim() ? settings.phone : mockSiteSettings.phone;
  const email = settings.email?.trim() ? settings.email : mockSiteSettings.email;
  const schoolName_ta = settings.schoolName_ta?.trim() ? settings.schoolName_ta : mockSiteSettings.schoolName_ta;
  const schoolName_en = settings.schoolName_en?.trim() ? settings.schoolName_en : mockSiteSettings.schoolName_en;
  const motto_ta = settings.motto_ta?.trim() ? settings.motto_ta : mockSiteSettings.motto_ta;
  const motto_en = settings.motto_en?.trim() ? settings.motto_en : mockSiteSettings.motto_en;

  return (
    <header className="w-full z-50 sticky top-0 shadow-md bg-white">
      {/* Top Utility Bar (School Maroon) */}
      <div className="bg-[#5A0016] text-white text-xs border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between gap-4">
          
          {/* Urgent Notice Ticker */}
          <div className="flex items-center gap-2 overflow-hidden flex-1 mr-2">
            <span className="inline-flex items-center gap-1.5 bg-[#800020] text-amber-300 font-semibold px-2.5 py-0.5 rounded-full text-[11px] uppercase tracking-wider shrink-0 border border-amber-400/30">
              <Bell className="w-3 h-3 text-amber-400 animate-pulse" />
              <span>{t('urgentTickerLabel')}</span>
            </span>
            <div className="overflow-hidden relative w-full h-5 flex items-center">
              <div className="animate-marquee whitespace-nowrap text-amber-100 text-xs font-medium">
                <span className="mx-4">{urgentText}</span>
                <span className="mx-4 text-amber-400">•</span>
                <span className="mx-4">{urgentText}</span>
              </div>
            </div>
          </div>

          {/* Right Action Tools */}
          <div className="flex items-center gap-4 shrink-0">
            {/* Contact quick info (hidden on mobile) */}
            <div className="hidden lg:flex items-center gap-4 text-amber-100/90 border-r border-amber-400/20 pr-4">
              <a
                href={`tel:${phone}`}
                className="flex items-center gap-1.5 hover:text-amber-300 transition-colors"
                title={t('phoneLabel')}
              >
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                <span>{phone}</span>
              </a>
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-1.5 hover:text-amber-300 transition-colors"
                title={t('emailLabel')}
              >
                <Mail className="w-3.5 h-3.5 text-amber-400" />
                <span>{email}</span>
              </a>
            </div>

            {/* Language Switcher — visible on desktop (mobile has dedicated toggle in Row 1) */}
            <button
              onClick={toggleLanguage}
              className="hidden md:flex items-center gap-1.5 bg-[#800020]/90 hover:bg-[#800020] text-white px-2.5 py-1 rounded-md border border-amber-400/40 text-xs font-semibold shadow-xs transition-all hover:border-amber-300 cursor-pointer"
              aria-label="Switch Language"
            >
              <Globe className="w-3.5 h-3.5 text-amber-400" />
              <span className={language === 'ta' ? 'text-amber-300 font-bold' : 'text-slate-300'}>தமிழ்</span>
              <span className="text-amber-400/60">|</span>
              <span className={language === 'en' ? 'text-amber-300 font-bold' : 'text-slate-300'}>EN</span>
            </button>

            {/* Staff / CMS Login */}
            <Link
              href="/admin"
              className="hidden sm:inline-flex items-center gap-1 text-amber-200/90 hover:text-amber-300 transition-colors font-medium text-xs bg-black/20 hover:bg-black/30 px-2 py-1 rounded border border-amber-500/20"
            >
              <Lock className="w-3 h-3 text-amber-400" />
              <span>{t('staffLogin')}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header / Navigation */}
      <div className="bg-white border-b border-slate-200">
        
        {/* =========================================
            DESKTOP SINGLE-ROW NAVBAR (hidden md:flex)
           ========================================= */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hidden md:flex items-center justify-between min-h-[64px] py-2">
            
            {/* School Crest & Bilingual Identity */}
            <Link href="/" className="flex items-center gap-2.5 sm:gap-3.5 group flex-1 min-w-0 pr-4">
              <SchoolCrest className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 group-hover:scale-105 transition-transform" />
              <div className="flex flex-col min-w-0">
                <span className="text-[#800020] font-bold text-sm sm:text-base lg:text-lg leading-tight tracking-tight group-hover:text-[#5A0016] transition-colors truncate">
                  {language === 'ta' ? schoolName_ta : schoolName_en}
                </span>
                <span className="text-slate-600 text-[11px] sm:text-xs font-medium tracking-wide truncate">
                  {language === 'ta' ? schoolName_en : schoolName_ta}
                </span>
                <span className="hidden lg:block text-amber-700 font-semibold text-[11px] italic mt-0.5">
                  {language === 'ta' ? motto_ta : motto_en}
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="flex items-center space-x-1 lg:space-x-1.5 shrink-0">
              {navLinks.map((link) => {
                const isActive = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-2.5 lg:px-3 py-2 rounded-md text-xs lg:text-sm font-semibold transition-all ${
                      isActive
                        ? 'text-[#800020] bg-maroon-50 border-b-2 border-[#800020]'
                        : 'text-slate-700 hover:text-[#800020] hover:bg-slate-50'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        {/* =========================================
            MOBILE TWO-ROW HEADER (md:hidden)
           ========================================= */}
        {/* Row 1: School Identity & Language Switcher */}
        <div className="flex items-center justify-between px-3 py-2 md:hidden">
          <Link href="/" className="flex items-center gap-2.5 min-w-0 flex-1 pr-2">
            <SchoolCrest className="w-10 h-10 shrink-0" />
            <div className="flex flex-col min-w-0">
              <span className="text-[#800020] font-bold text-xs sm:text-sm leading-tight truncate">
                {language === 'ta' ? schoolName_ta : schoolName_en}
              </span>
              <span className="text-slate-500 text-[10px] sm:text-xs font-medium leading-tight truncate">
                {language === 'ta' ? schoolName_en : schoolName_ta}
              </span>
            </div>
          </Link>

          {/* Single Language Switcher */}
          <button
            onClick={toggleLanguage}
            className="shrink-0 flex items-center gap-1.5 bg-amber-50 text-[#800020] px-2.5 py-1 rounded-full border border-amber-300 text-xs font-bold hover:bg-amber-100 transition-colors shadow-xs cursor-pointer"
            aria-label="Switch Language"
          >
            <Globe className="w-3.5 h-3.5 text-amber-600" />
            <span>{language === 'ta' ? 'EN' : 'தமிழ்'}</span>
          </button>
        </div>

        {/* Row 2: Direct Top Navigation Strip with Icons & Page Titles */}
        <div
          ref={navScrollContainerRef}
          className="md:hidden flex items-center gap-1.5 overflow-x-auto no-scrollbar px-3 py-2 bg-[#fdfbf9] border-t border-amber-900/10"
        >
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                ref={isActive ? activeNavRef : undefined}
                className={`shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                  isActive
                    ? 'bg-[#5c0a1a] text-white shadow-sm'
                    : 'bg-white text-gray-700 border border-gray-200 hover:border-[#5c0a1a]/40 hover:text-[#5c0a1a]'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-amber-300' : 'text-slate-500'}`} />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </div>

      </div>
    </header>
  );
}
