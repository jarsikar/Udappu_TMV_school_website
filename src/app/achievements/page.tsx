'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import {
  ACHIEVEMENT_CATEGORY_LABELS,
  normalizeAchievementCategory,
  getAchievementCategoryLabel,
} from '@/data/mockData';
import { useLiveAchievements } from '@/sanity/client';
import { ImageLightboxModal } from '@/components/ImageLightboxModal';
import { ViewMorePhotosButton } from '@/components/ViewMorePhotosButton';
import { FormattedText, cleanTitle, cleanExcerpt } from '@/components/FormattedText';
import { SmartCoverImage } from '@/components/SmartCoverImage';
import { CardImageCarousel } from '@/components/CardImageCarousel';
import { SmartCardGrid } from '@/components/SmartCardGrid';
import {
  Trophy,
  Calendar,
  ChevronRight,
  Filter,
  Search,
  Camera,
  ArrowRight,
} from 'lucide-react';

type YearFilter = 'All' | number;
type CategoryFilter = 'All' | string;

export default function AchievementsPage() {
  const { language, t, getLocalized } = useLanguage();
  const { achievements, loading } = useLiveAchievements();
  const [selectedYear, setSelectedYear] = useState<YearFilter>('All');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeLightbox, setActiveLightbox] = useState<{
    photos: string[];
    index: number;
  } | null>(null);

  useEffect(() => {
    document.title = `${cleanTitle(t('achievementsPageTitle'))} | ${
      language === 'ta'
        ? 'பு/உடப்பு தமிழ் மகா வித்தியாலயம்'
        : 'P/Udappu Tamil Maha Vidyalayam'
    }`;
  }, [language, t]);

  const availableYears = useMemo(() => {
    const ySet = new Set<number>();
    achievements.forEach((a) => {
      if (a.date) {
        const parsed = parseInt(a.date.slice(0, 4), 10);
        if (!isNaN(parsed)) ySet.add(parsed);
      } else if (a.year) {
        ySet.add(a.year);
      }
    });
    const sorted = Array.from(ySet).sort((a, b) => b - a);
    return ['All', ...sorted] as YearFilter[];
  }, [achievements]);

  // Collect unique categories present in data
  const availableCategories = useMemo(() => {
    const cats = new Set<string>();
    achievements.forEach((a) => {
      if (a.category) cats.add(normalizeAchievementCategory(a.category));
    });
    return ['All', ...Array.from(cats)];
  }, [achievements]);

  const filteredAchievements = useMemo(() => {
    return achievements.filter((item) => {
      // Year filter
      if (selectedYear !== 'All') {
        const itemYear = item.date
          ? parseInt(item.date.slice(0, 4), 10)
          : item.year;
        if (itemYear !== selectedYear) return false;
      }

      // Category filter
      if (selectedCategory !== 'All') {
        if (normalizeAchievementCategory(item.category) !== selectedCategory) return false;
      }

      // Search query
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const titleTa = (item.title_ta || item.studentOrTeam_ta || '').toLowerCase();
        const titleEn = (item.title_en || item.studentOrTeam_en || '').toLowerCase();
        const descTa = (item.description_ta || item.competition_ta || item.awardWon_ta || '').toLowerCase();
        const descEn = (item.description_en || item.competition_en || item.awardWon_en || '').toLowerCase();
        return (
          titleTa.includes(q) ||
          titleEn.includes(q) ||
          descTa.includes(q) ||
          descEn.includes(q)
        );
      }
      return true;
    });
  }, [achievements, selectedYear, selectedCategory, searchQuery]);

  return (
    <div className="w-full bg-[#FAF8F5] min-h-screen pb-20 overflow-x-hidden">
      {/* 1. Page Hero Banner */}
      <section className="relative py-10 sm:py-14 lg:py-16 bg-gradient-to-br from-[#3B000E] via-[#5A0016] to-[#800020] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <nav className="inline-flex items-center gap-2 text-xs text-amber-200/80 mb-4 bg-black/30 px-3.5 py-1.5 rounded-full border border-amber-500/20 backdrop-blur-xs">
            <Link href="/" className="hover:text-amber-300">
              {t('navHome')}
            </Link>
            <ChevronRight className="w-3 h-3 text-amber-400" />
            <span className="text-white font-medium">{t('navAchievements')}</span>
          </nav>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-3 drop-shadow-md">
            {t('achievementsPageTitle')}
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-base text-amber-100/90 leading-relaxed font-normal">
            {t('achievementsPageSubtitle')}
          </p>
        </div>
      </section>

      {/* 2. Floating Filter & Search Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-200/80 space-y-4">
          
          {/* Search Input */}
          <div className="relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('searchAchieversPlaceholder')}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-hidden focus:ring-2 focus:ring-[#800020] focus:bg-white transition-all"
            />
          </div>

          {/* Category Filter Row */}
          <div className="flex items-center gap-3 pt-2 border-t border-slate-100 overflow-x-auto pb-1 no-scrollbar">
            <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5 shrink-0">
              <Trophy className="w-3.5 h-3.5 text-amber-600" />
              <span>{language === 'ta' ? 'சாதனை வகை:' : 'Category:'}</span>
            </span>
            <div className="flex gap-1.5 shrink-0">
              {availableCategories.map((cat) => {
                const isSelected = selectedCategory === cat;
                const catLabel = ACHIEVEMENT_CATEGORY_LABELS[cat] || { ta: cat, en: cat };
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 ${
                      isSelected
                        ? 'bg-[#800020] text-amber-300 shadow-md'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {language === 'ta' ? catLabel.ta : catLabel.en}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Year Filter Row */}
          {availableYears.length > 2 && (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                  <Filter className="w-3.5 h-3.5 text-amber-600" />
                  <span>{t('filterYear')}:</span>
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {availableYears.map((yr) => {
                    const isSelected = selectedYear === yr;
                    return (
                      <button
                        key={String(yr)}
                        onClick={() => setSelectedYear(yr)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#800020] text-amber-300 shadow-md'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {yr === 'All' ? t('allYears') : yr}
                      </button>
                    );
                  })}
                </div>
              </div>

              <span className="text-xs text-slate-400 font-medium">
                {filteredAchievements.length} {language === 'ta' ? 'சாதனைகள்' : 'Achievements'}
              </span>
            </div>
          )}

        </div>
      </section>

      {/* 3. Achievements Grid (Structured identically to Events Page) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {loading && achievements.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm max-w-md mx-auto animate-pulse">
            <p className="text-sm font-semibold text-slate-400">
              {language === 'ta' ? 'சாதனைகள் ஏற்றப்படுகின்றன...' : 'Loading achievements...'}
            </p>
          </div>
        ) : filteredAchievements.length === 0 ? (
          achievements.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm max-w-md mx-auto">
              <Trophy className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-800 mb-1">
                {language === 'ta' ? 'தற்போது சாதனைகள் பதிவுகள் எதுவும் இல்லை.' : 'No achievements posted yet.'}
              </h3>
              <p className="text-xs text-slate-500">
                {language === 'ta'
                  ? 'மாணவர்கள் மற்றும் பாடசாலையின் புதிய சாதனைகள் விரைவில் இங்கு பகிரப்படும்.'
                  : 'Student and school achievements will be shared here shortly.'}
              </p>
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm max-w-md mx-auto">
              <Trophy className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-800 mb-1">
                {t('noAchievementsMatched')}
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                {language === 'ta'
                  ? 'தேடலை மாற்றி அமைத்து மீண்டும் முயற்சிக்கவும்.'
                  : 'Try adjusting your search criteria or resetting filters.'}
              </p>
              <button
                onClick={() => {
                  setSelectedYear('All');
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="text-xs font-bold px-4 py-2 rounded-xl bg-[#800020] text-white hover:bg-[#5A0016] transition-colors cursor-pointer"
              >
                {language === 'ta' ? 'வடிகட்டியை மீட்டமைக்க' : 'Reset Filters'}
              </button>
            </div>
          )
        ) : (
          <SmartCardGrid count={filteredAchievements.length} variant="standard">
            {filteredAchievements.map((item) => {
              const title = cleanTitle(
                getLocalized(item, 'title') ||
                  item.title_ta ||
                  item.title_en ||
                  getLocalized(item, 'studentOrTeam') ||
                  ''
              );

              const description =
                getLocalized(item, 'description') ||
                item.description_ta ||
                item.description_en ||
                [getLocalized(item, 'competition'), getLocalized(item, 'awardWon')].filter(Boolean).join(' • ') ||
                '';

              const allPhotos =
                item.images && item.images.length > 0
                  ? item.images.filter(Boolean)
                  : item.photos && item.photos.length > 0
                  ? item.photos.filter(Boolean)
                  : item.highlightPhotos && item.highlightPhotos.length > 0
                  ? item.highlightPhotos.filter(Boolean)
                  : item.photo
                  ? [item.photo]
                  : [];

              const coverPhoto = allPhotos[0] || '';
              const displayDate = item.date || (item.year ? String(item.year) : '');
              const detailUrl = `/achievements/${item.slug || item.id}`;
              const catLabelText = getAchievementCategoryLabel(item.category, language);

              return (
                <article
                  key={item.id}
                  className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-md hover:shadow-2xl transition-all duration-300 group flex flex-col justify-between"
                >
                  {/* Cover Photo Carousel */}
                    <CardImageCarousel
                      images={allPhotos}
                      alt={title}
                      className="relative h-64 w-full overflow-hidden bg-slate-900"
                      imageClassName="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      fallback={
                        <SmartCoverImage
                          src={coverPhoto}
                          alt={title}
                          title={title}
                          description={description}
                          category={item.category}
                          searchContext={`${item.title_ta} ${item.title_en} ${item.description_ta} ${item.description_en}`}
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      }
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none z-30" />

                      {/* Date & Category Badges (Top Left) */}
                      <div className="absolute top-4 left-4 z-30 flex flex-wrap items-center gap-2 pointer-events-none">
                        {displayDate && (
                          <div className="bg-gradient-to-r from-[#800020] to-[#5A0016] text-amber-300 text-xs font-bold px-3 py-1.5 rounded-xl shadow-lg border border-amber-400/30 flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-amber-400" />
                            <span>{displayDate}</span>
                          </div>
                        )}
                        <div className="bg-black/60 backdrop-blur-xs text-white text-[11px] font-bold px-3 py-1.5 rounded-xl border border-white/20 flex items-center gap-1.5">
                          <Trophy className="w-3 h-3 text-amber-400" />
                          <span>{catLabelText}</span>
                        </div>
                      </div>
                    </CardImageCarousel>

                    {/* Body Content */}
                    <div className="flex flex-col flex-1 p-5">
                      <div>
                        <Link href={detailUrl} className="block group-hover:text-[#800020] mb-2">
                          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 group-hover:text-[#800020] transition-colors leading-snug">
                            {title}
                          </h2>
                        </Link>

                        <p className="text-sm text-gray-600 leading-relaxed line-clamp-3 mb-4">
                          {cleanExcerpt(description)}
                        </p>
                      </div>

                      {/* Highlight Photos Thumbnail Strip */}
                      {allPhotos.length > 1 && (
                        <div className="pt-3 border-t border-slate-100 mb-4">
                          <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 mb-2">
                            <Camera className="w-3.5 h-3.5 text-amber-600" />
                            <span>
                              {language === 'ta'
                                ? 'முக்கிய படங்கள்'
                                : 'Highlight Photos'}
                              :
                            </span>
                          </div>
                          <div className="flex items-center gap-2 overflow-x-auto pb-1">
                            {allPhotos.slice(0, 5).map((photo, idx) => (
                              <button
                                key={idx}
                                type="button"
                                onClick={() =>
                                   setActiveLightbox({ photos: allPhotos, index: idx })
                                }
                                className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden shrink-0 border border-slate-200 hover:border-amber-400 hover:scale-105 transition-all shadow-2xs group/thumb cursor-pointer"
                              >
                                <Image
                                  src={photo}
                                  alt={`${title} - ${idx + 1}`}
                                  fill
                                  sizes="64px"
                                  className="object-cover"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover/thumb:bg-black/20 transition-colors" />
                                {idx === 4 && allPhotos.length > 5 && (
                                  <div className="absolute inset-0 bg-black/70 flex items-center justify-center text-white text-[11px] font-bold">
                                    +{allPhotos.length - 4}
                                  </div>
                                )}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Footer Action: View More Button */}
                      <div className="mt-auto pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                        {item.morePhotosUrl && <ViewMorePhotosButton url={item.morePhotosUrl} size="sm" />}
                        <Link
                          href={detailUrl}
                          className={`inline-flex items-center justify-between text-sm font-semibold text-[#5c0a1a] hover:text-amber-700 transition group/link ${
                            item.morePhotosUrl ? 'flex-1' : 'w-full'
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

      {/* Lightbox Modal */}
      {activeLightbox && (
        <ImageLightboxModal
          isOpen={true}
          photos={activeLightbox.photos}
          currentIndex={activeLightbox.index}
          onClose={() => setActiveLightbox(null)}
          onSelectIndex={(index) =>
            setActiveLightbox((prev) => (prev ? { ...prev, index } : null))
          }
        />
      )}
    </div>
  );
}
