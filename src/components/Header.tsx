'use client';

import React, { useState } from 'react';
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
  Menu,
  X,
  Bell,
  Globe,
  ChevronRight,
} from 'lucide-react';

export function Header() {
  const { language, toggleLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { notices } = useLiveNotices();
  const { settings } = useLiveSiteSettings();

  const navLinks = [
    { href: '/', label: t('navHome') },
    { href: '/about', label: t('navAbout') },
    { href: '/academics', label: t('navAcademics') },
    { href: '/notices', label: t('navNotices') },
    { href: '/events', label: t('navEvents') },
    { href: '/achievements', label: t('navAchievements') },
    { href: '/contact', label: t('navContact') },
  ];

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

            {/* Language Switcher — hidden on mobile (mobile gets it in hamburger drawer) */}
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between min-h-[64px] py-2">
            
            {/* School Crest & Bilingual Identity */}
            <Link href="/" className="flex items-center gap-2.5 sm:gap-3.5 group flex-1 min-w-0 pr-2">
              <SchoolCrest className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 group-hover:scale-105 transition-transform" />
              <div className="flex flex-col min-w-0">
                <span className="text-[#800020] font-bold text-sm sm:text-lg leading-tight tracking-tight group-hover:text-[#5A0016] transition-colors truncate">
                  {language === 'ta' ? schoolName_ta : schoolName_en}
                </span>
                <span className="text-slate-600 text-[11px] sm:text-xs font-medium tracking-wide truncate">
                  {language === 'ta' ? schoolName_en : schoolName_ta}
                </span>
                <span className="hidden sm:block text-amber-700 font-semibold text-[11px] italic mt-0.5">
                  {language === 'ta' ? motto_ta : motto_en}
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden xl:flex items-center space-x-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-3 py-2 rounded-md text-sm font-semibold transition-all ${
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

            {/* Mobile & Tablet Hamburger Toggle */}
            <div className="flex items-center gap-2 xl:hidden">
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-1 bg-amber-50 text-[#800020] px-2 py-1 rounded border border-amber-300 text-xs font-bold"
              >
                {language === 'ta' ? 'EN' : 'தமிழ்'}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-slate-700 hover:text-[#800020] hover:bg-slate-100 focus:outline-hidden"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Slide-Down Menu */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-white border-t border-slate-200 shadow-xl animate-in fade-in slide-in-from-top-4 duration-200">
            <div className="flex flex-col">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between py-3.5 px-4 text-base font-medium border-b border-gray-100 ${
                      isActive
                        ? 'bg-maroon-50 text-[#800020] border-l-4 border-[#800020]'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </Link>
                );
              })}
              
              {/* Quick Actions */}
              <div className="p-4 space-y-2 bg-slate-50">
                {/* Phone Call */}
                <a
                  href={`tel:${phone}`}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-[#800020] hover:border-amber-300 transition-colors shadow-xs"
                >
                  <Phone className="w-4 h-4 text-amber-600 shrink-0" />
                  <span className="text-sm font-medium">{phone}</span>
                </a>

                {/* Language Toggle */}
                <button
                  onClick={() => { toggleLanguage(); setMobileMenuOpen(false); }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-[#800020] hover:border-amber-300 transition-colors shadow-xs cursor-pointer"
                >
                  <Globe className="w-4 h-4 text-amber-600 shrink-0" />
                  <span className="text-sm font-medium">
                    {language === 'ta' ? 'Switch to English' : 'தமிழில் மாற்றவும்'}
                  </span>
                </button>

                {/* Staff Login */}
                <Link
                  href="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#800020] text-amber-200 hover:bg-[#5A0016] transition-colors shadow-xs"
                >
                  <Lock className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="text-sm font-semibold">{t('staffLogin')} ({t('adminPortal')})</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
