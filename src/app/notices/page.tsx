'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { Notice } from '@/data/mockData';
import { useLiveNotices } from '@/sanity/client';
import { FormattedText, cleanTitle } from '@/components/FormattedText';
import { SmartCardGrid } from '@/components/SmartCardGrid';
import { ImageLightboxModal } from '@/components/ImageLightboxModal';
import {
  Search,
  Calendar,
  FileText,
  Download,
  AlertCircle,
  ChevronRight,
  Filter,
  Image as ImageIcon,
  Maximize2,
  Eye,
} from 'lucide-react';

type FilterCategory = 'All' | Notice['category'];

export default function NoticesPage() {
  const { language, t, getLocalized } = useLanguage();
  const { notices, loading } = useLiveNotices();
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeLightbox, setActiveLightbox] = useState<{
    photos: string[];
    index: number;
  } | null>(null);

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
    <div className="w-full bg-[#FAF8F5] min-h-screen overflow-x-hidden">
      {/* 1. Page Hero Banner */}
      <section className="relative py-10 sm:py-14 lg:py-16 bg-gradient-to-br from-[#3B000E] via-[#5A0016] to-[#800020] text-white">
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
          <div className="flex items-center gap-2 pt-2 border-t border-slate-100 overflow-x-auto pb-1 no-scrollbar">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 shrink-0">
              <Filter className="w-4 h-4 text-amber-600" />
              <span>{language === 'ta' ? 'வகைப்படுத்து:' : 'Filter By:'}</span>
            </div>

            <div className="flex gap-2 shrink-0">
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
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shrink-0 ${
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
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {loading && notices.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm max-w-xl mx-auto animate-pulse">
            <p className="text-sm font-semibold text-slate-400">
              {language === 'ta' ? 'அறிவித்தல்கள் ஏற்றப்படுகின்றன...' : 'Loading notices...'}
            </p>
          </div>
        ) : filteredNotices.length === 0 ? (
          notices.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm max-w-xl mx-auto">
              <AlertCircle className="w-12 h-12 text-slate-400 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-slate-800 mb-1">
                {language === 'ta' ? 'தற்போது புதிய அறிவித்தல்கள் எதுவும் இல்லை.' : 'No notices posted at this time.'}
              </h3>
              <p className="text-xs text-slate-500">
                {language === 'ta'
                  ? 'பாடசாலையின் உத்தியோகபூர்வ அறிவித்தல்கள் மற்றும் சுற்றறிக்கைகள் வெளியிடப்படும்போது இங்கு உடனுக்குடன் தோன்றும்.'
                  : 'Official school notices and circulars will appear here once published.'}
              </p>
            </div>
          ) : (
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
                className="text-xs font-bold px-4 py-2 rounded-xl bg-[#800020] text-white hover:bg-[#5A0016] cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )
        ) : (
          <SmartCardGrid count={filteredNotices.length} variant="standard">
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

                    {/* Attached Timetables & Images (Click to Zoom & View Fullscreen) */}
                    {notice.photos && notice.photos.length > 0 && (
                      <div className="mb-6 p-4 rounded-2xl bg-amber-50/60 border border-amber-200/90">
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <div className="flex items-center gap-1.5 text-xs font-bold text-[#800020]">
                            <ImageIcon className="w-4 h-4 text-amber-600" />
                            <span>
                              {language === 'ta'
                                ? `இணைக்கப்பட்ட அட்டவணைகள் / படங்கள் (${notice.photos.length})`
                                : `Attached Timetables & Sheets (${notice.photos.length})`}
                            </span>
                          </div>
                          <span className="text-[11px] font-semibold text-amber-800">
                            {language === 'ta' ? 'பெரிதாக்க கிளிக் செய்க' : 'Click to zoom'}
                          </span>
                        </div>

                        {/* Thumbnail Grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                          {notice.photos.map((photo, idx) => {
                            const sheetLabel =
                              language === 'ta'
                                ? `அட்டவணை ${idx + 1}`
                                : `Sheet ${idx + 1}`;
                            return (
                              <button
                                key={idx}
                                type="button"
                                onClick={() =>
                                  setActiveLightbox({
                                    photos: notice.photos!,
                                    index: idx,
                                  })
                                }
                                className="group relative rounded-xl overflow-hidden border border-amber-200 bg-white hover:border-[#800020] hover:shadow-md transition-all text-left flex flex-col cursor-pointer"
                              >
                                <div className="relative aspect-4/3 w-full bg-slate-100 overflow-hidden">
                                  <Image
                                    src={photo}
                                    alt={`${title} - Attachment ${idx + 1}`}
                                    fill
                                    sizes="(max-width: 640px) 50vw, 220px"
                                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                                  />
                                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                                    <Maximize2 className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 drop-shadow-md transition-opacity" />
                                  </div>
                                </div>
                                <div className="p-2 bg-white flex items-center justify-between">
                                  <span className="text-[11px] font-bold text-slate-800 truncate">
                                    {sheetLabel}
                                  </span>
                                  <span className="text-[10px] text-amber-700 font-semibold flex items-center gap-0.5">
                                    <Eye className="w-3 h-3" />
                                    <span>{language === 'ta' ? 'பார்வை' : 'View'}</span>
                                  </span>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Actions Bar */}
                  <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] text-slate-400 font-medium">
                      Ref ID: #{notice.id.slice(0, 8).toUpperCase()}
                    </span>

                    <div className="flex items-center gap-2">
                      {notice.photos && notice.photos.length > 0 && (
                        <button
                          type="button"
                          onClick={() =>
                            setActiveLightbox({
                              photos: notice.photos!,
                              index: 0,
                            })
                          }
                          className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                          title={language === 'ta' ? 'அட்டவணைகளை முழுத்திரையில் பார்க்க' : 'View all sheets fullscreen'}
                        >
                          <ImageIcon className="w-3.5 h-3.5 text-amber-600" />
                          <span>
                            {language === 'ta'
                              ? `அட்டவணைகள் (${notice.photos.length})`
                              : `View Sheets (${notice.photos.length})`}
                          </span>
                        </button>
                      )}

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
                  </div>
                </article>
              );
            })}
          </SmartCardGrid>
        )}
      </section>

      {/* Lightbox Modal for Timetable & Circular Fullscreen Reading */}
      <ImageLightboxModal
        isOpen={Boolean(activeLightbox)}
        photos={activeLightbox?.photos || []}
        currentIndex={activeLightbox?.index || 0}
        onClose={() => setActiveLightbox(null)}
        onSelectIndex={(index) =>
          setActiveLightbox((prev) => (prev ? { ...prev, index } : null))
        }
      />
    </div>
  );
}
