'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { Notice } from '@/data/mockData';
import { useLiveNotices } from '@/sanity/client';
import { FormattedText, cleanTitle } from '@/components/FormattedText';
import {
  Bell,
  Search,
  Calendar,
  FileText,
  Download,
  AlertCircle,
  ChevronRight,
  Filter,
} from 'lucide-react';

type FilterCategory = 'All' | Notice['category'];

export default function NoticesPage() {
  const { language, t, getLocalized } = useLanguage();
  const { notices } = useLiveNotices();
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories: { key: FilterCategory; label_ta: string; label_en: string }[] = [
    { key: 'All', label_ta: 'அனைத்தும்', label_en: 'All' },
    { key: 'Urgent', label_ta: 'அவசரம்', label_en: 'Urgent' },
    { key: 'Exam', label_ta: 'பரீட்சை', label_en: 'Exam' },
    { key: 'Holiday', label_ta: 'விடுமுறை', label_en: 'Holiday' },
    { key: 'General', label_ta: 'பொது', label_en: 'General' },
  ];

  const getCategoryBadge = (category: Notice['category']) => {
    switch (category) {
      case 'Urgent':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'Exam':
        return 'bg-amber-50 text-amber-800 border-amber-300';
      case 'Holiday':
        return 'bg-emerald-50 text-emerald-800 border-emerald-200';
      case 'General':
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const filteredNotices = useMemo(() => {
    return notices.filter((notice) => {
      // Category filter
      if (selectedCategory !== 'All' && notice.category !== selectedCategory) {
        return false;
      }
      // Search query filter
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const titleTa = (notice.title_ta || '').toLowerCase();
        const titleEn = (notice.title_en || '').toLowerCase();
        const summaryTa = (notice.summary_ta || '').toLowerCase();
        const summaryEn = (notice.summary_en || '').toLowerCase();
        return (
          titleTa.includes(q) ||
          titleEn.includes(q) ||
          summaryTa.includes(q) ||
          summaryEn.includes(q)
        );
      }
      return true;
    });
  }, [notices, selectedCategory, searchQuery]);

  return (
    <div className="w-full bg-[#FAF8F5] min-h-screen">
      {/* 1. Page Hero Banner */}
      <section className="relative py-16 bg-gradient-to-br from-[#3B000E] via-[#5A0016] to-[#800020] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <nav className="inline-flex items-center gap-2 text-xs text-amber-200/80 mb-4 bg-black/30 px-3.5 py-1.5 rounded-full border border-amber-500/20 backdrop-blur-xs">
            <Link href="/" className="hover:text-amber-300">
              {t('navHome')}
            </Link>
            <ChevronRight className="w-3 h-3 text-amber-400" />
            <span className="text-white font-medium">{t('navNotices')}</span>
          </nav>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-3 drop-shadow-md">
            {t('allNoticesTitle')}
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-base text-amber-100/90 leading-relaxed font-normal">
            {t('allNoticesSubtitle')}
          </p>
        </div>
      </section>

      {/* 2. Controls: Search Bar & Category Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-200/80 space-y-6">
          
          {/* Search Input */}
          <div className="relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-hidden focus:ring-2 focus:ring-[#800020] focus:bg-white transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 font-semibold"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex items-center justify-between flex-wrap gap-2 pt-2 border-t border-slate-100">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 mr-2">
              <Filter className="w-4 h-4 text-amber-600" />
              <span>{language === 'ta' ? 'வகைப்படுத்து:' : 'Filter By:'}</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat.key;
                const label = language === 'ta' ? cat.label_ta : cat.label_en;
                const count =
                  cat.key === 'All'
                    ? notices.length
                    : notices.filter((n) => n.category === cat.key).length;

                return (
                  <button
                    key={cat.key}
                    onClick={() => setSelectedCategory(cat.key)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                      isSelected
                        ? 'bg-[#800020] text-amber-300 shadow-md'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                    }`}
                  >
                    <span>{label}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                        isSelected ? 'bg-black/30 text-amber-300' : 'bg-white text-slate-600'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* 3. Notices Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filteredNotices.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm max-w-xl mx-auto">
            <AlertCircle className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-800 mb-1">
              {t('noNoticesMatched')}
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              {language === 'ta'
                ? 'தயவுசெய்து வேறு தேடல் சொற்களைப் பயன்படுத்தி மீண்டும் முயற்சிக்கவும்.'
                : 'Please try searching with different keywords or clear the category filter.'}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="text-xs font-bold px-4 py-2 rounded-xl bg-[#800020] text-white hover:bg-[#5A0016]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredNotices.map((notice) => {
              const title = cleanTitle(getLocalized(notice, 'title'));
              const summary = getLocalized(notice, 'summary');
              const isUrgent = notice.category === 'Urgent';

              return (
                <article
                  key={notice.id}
                  id={notice.id}
                  className={`bg-white rounded-3xl p-6 sm:p-8 border shadow-md hover:shadow-xl transition-all duration-200 flex flex-col justify-between ${
                    isUrgent ? 'border-red-300 ring-1 ring-red-200' : 'border-slate-200'
                  }`}
                >
                  <div>
                    {/* Badge & Date Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold border uppercase tracking-wider ${getCategoryBadge(
                            notice.category
                          )}`}
                        >
                          {notice.category}
                        </span>
                        {isUrgent && (
                          <span className="flex items-center gap-1 text-xs text-red-600 font-bold">
                            <AlertCircle className="w-3.5 h-3.5" />
                            <span>{language === 'ta' ? 'அதிமுக்கியம்' : 'Priority Alert'}</span>
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                        <Calendar className="w-3.5 h-3.5 text-amber-600" />
                        <span>{notice.date}</span>
                      </div>
                    </div>

                    {/* Notice Title */}
                    <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-3 hover:text-[#800020] transition-colors leading-snug">
                      {title}
                    </h2>

                    {/* Notice Summary */}
                    <FormattedText
                      text={summary}
                      className="text-xs sm:text-sm text-slate-600 mb-6"
                    />
                  </div>

                  {/* Actions Bar */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] text-slate-400 font-medium">
                      Ref ID: #{notice.id.slice(0, 8).toUpperCase()}
                    </span>

                    {notice.pdfUrl && notice.pdfUrl !== '#' && (
                      <a
                        href={notice.pdfUrl}
                        download={notice.pdfFilename || `circular_${notice.id.slice(0, 8)}.pdf`}
                        className="inline-flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 transition-colors shadow-xs cursor-pointer"
                        title={t('downloadAttachment')}
                      >
                        <FileText className="w-4 h-4 text-amber-700" />
                        <span>{t('downloadAttachment')}</span>
                        <Download className="w-3.5 h-3.5 text-amber-700" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
