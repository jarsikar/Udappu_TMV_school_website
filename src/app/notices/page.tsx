'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { Notice } from '@/data/mockData';
import { useLiveNotices } from '@/sanity/client';
import { FormattedText, cleanTitle, cleanExcerpt } from '@/components/FormattedText';
import { SmartCardGrid } from '@/components/SmartCardGrid';
import { CardImageCarousel } from '@/components/CardImageCarousel';
import { ImageLightboxModal } from '@/components/ImageLightboxModal';
import {
  Search,
  Calendar,
  FileText,
  Download,
  AlertCircle,
  ChevronRight,
  Filter,
  ArrowRight,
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
              const detailUrl = `/notices/${notice.slug || notice.id}`;

              const allPhotos = (notice.images && notice.images.length > 0)
                ? notice.images.filter(Boolean)
                : (notice.photos && notice.photos.length > 0)
                ? notice.photos.filter(Boolean)
                : [];

              return (
                <article
                  key={notice.id}
                  id={notice.id}
                  className={`bg-white rounded-3xl overflow-hidden border shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group ${
                    isUrgent ? 'border-red-300 ring-1 ring-red-200' : 'border-slate-200'
                  }`}
                >
                  {/* Photo Carousel (If photos attached) */}
                  {allPhotos.length > 0 && (
                    <CardImageCarousel
                      images={allPhotos}
                      alt={title}
                      className="relative h-56 w-full overflow-hidden bg-slate-900 shrink-0"
                      imageClassName="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  )}

                  {/* Body Content */}
                  <div className="flex flex-col flex-1 p-5 sm:p-6">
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
                    <Link href={detailUrl} className="block group-hover:text-[#800020] mb-2">
                      <h2 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-[#800020] transition-colors leading-snug">
                        {title}
                      </h2>
                    </Link>

                    {/* Notice Summary (Clamped to 3 lines) */}
                    <p className="text-sm text-gray-600 leading-relaxed line-clamp-3 mb-4">
                      {cleanExcerpt(summary)}
                    </p>

                    {/* Footer Action: View More Button */}
                    <div className="mt-auto pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                      {notice.pdfUrl && notice.pdfUrl !== '#' && (
                        <a
                          href={notice.pdfUrl}
                          download={notice.pdfFilename || `circular_${notice.id.slice(0, 8)}.pdf`}
                          className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 transition-colors shadow-2xs shrink-0 cursor-pointer"
                          title={t('downloadAttachment')}
                        >
                          <FileText className="w-3.5 h-3.5 text-amber-700" />
                          <span>{t('downloadAttachment')}</span>
                          <Download className="w-3 h-3 text-amber-700" />
                        </a>
                      )}

                      <Link
                        href={detailUrl}
                        className={`inline-flex items-center justify-between text-sm font-semibold text-[#5c0a1a] hover:text-amber-700 transition group/link ${
                          notice.pdfUrl && notice.pdfUrl !== '#' ? 'flex-1 ml-auto justify-end gap-1.5' : 'w-full'
                        }`}
                      >
                        <span>{language === 'ta' ? 'மேலும் காண்க' : 'View More'}</span>
                        <ArrowRight className="w-4 h-4 text-amber-600 group-hover/link:translate-x-1 transition-transform" />
                      </Link>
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
