'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { getAchievementCategoryLabel } from '@/data/mockData';
import { useLiveAchievements } from '@/sanity/client';
import { ViewMorePhotosButton } from '@/components/ViewMorePhotosButton';
import { FormattedText, cleanTitle, cleanExcerpt } from '@/components/FormattedText';
import { SmartCoverImage } from '@/components/SmartCoverImage';
import { CardImageCarousel } from '@/components/CardImageCarousel';
import { SmartCardGrid } from '@/components/SmartCardGrid';
import { Trophy, Calendar, ArrowRight, Camera } from 'lucide-react';

export function AchievementsSection() {
  const { language, t, getLocalized } = useLanguage();
  const { achievements, loading } = useLiveAchievements();

  return (
    <section className="py-20 bg-gradient-to-b from-[#FAF8F5] to-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-200/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-maroon-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold uppercase tracking-wider mb-3">
            <Trophy className="w-3.5 h-3.5 text-amber-600" />
            <span>{t('achievementsBadge')}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#800020] tracking-tight mb-3">
            {t('achievementsHeading')}
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            {t('achievementsSubheading')}
          </p>
        </div>

        {/* Achievements Grid */}
        {loading && achievements.length === 0 ? (
          <div className="max-w-2xl mx-auto p-12 rounded-3xl border border-dashed border-slate-200 text-center bg-white/70 backdrop-blur-xs animate-pulse">
            <p className="text-sm font-semibold text-slate-400">
              {language === 'ta' ? 'சாதனைகள் ஏற்றப்படுகின்றன...' : 'Loading achievements...'}
            </p>
          </div>
        ) : achievements.length === 0 ? (
          <div className="max-w-2xl mx-auto p-12 rounded-3xl border border-dashed border-amber-200 text-center bg-amber-50/40 backdrop-blur-xs">
            <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto mb-4 border border-amber-200 shadow-sm">
              <Trophy className="w-7 h-7 text-amber-600" />
            </div>
            <h3 className="text-base font-bold text-slate-800 mb-1">
              {language === 'ta' ? 'தற்போது சாதனைகள் பதிவுகள் எதுவும் இல்லை.' : 'No achievements posted yet.'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
              {language === 'ta'
                ? 'பாடசாலையின் கல்வி, விளையாட்டு மற்றும் இணைப்பாடவிதான சாதனைகள் விரைவில் இங்கு பகிரப்படும்.'
                : 'School academic, sports, and co-curricular achievements will be updated here shortly.'}
            </p>
          </div>
        ) : (
          <SmartCardGrid count={achievements.slice(0, 6).length} variant="standard">
            {achievements.slice(0, 6).map((item) => {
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

              const coverPhoto =
                (item.photos && item.photos[0]) ||
                item.photo ||
                '';

              const achievementImages =
                item.images && item.images.length > 0
                  ? item.images
                  : item.photos && item.photos.length > 0
                  ? item.photos
                  : coverPhoto
                  ? [coverPhoto]
                  : [];

              const displayDate = item.date || (item.year ? String(item.year) : '');
              const detailUrl = `/achievements/${item.slug || item.id}`;

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl border border-slate-200 shadow-md hover:shadow-2xl hover:border-amber-400 transition-all duration-300 overflow-hidden flex flex-col group transform hover:-translate-y-1.5"
                >
                  {/* Photo & Badges */}
                  <CardImageCarousel
                    images={achievementImages}
                    alt={title}
                    className="relative h-56 w-full overflow-hidden bg-slate-900 shrink-0"
                    imageClassName="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    fallback={
                      <SmartCoverImage
                        src={coverPhoto}
                        alt={title}
                        title={title}
                        description={description}
                        category={item.category}
                        searchContext={`${item.title_ta} ${item.title_en} ${item.description_ta} ${item.description_en}`}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    }
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none z-30" />

                    {/* Date Pill (Top Left) */}
                    {displayDate && (
                      <div className="absolute top-3 left-3 z-30 bg-[#800020] text-amber-300 text-[11px] font-bold px-2.5 py-1 rounded-md shadow-md border border-amber-400/30 flex items-center gap-1.5 pointer-events-none">
                        <Calendar className="w-3 h-3 text-amber-300" />
                        <span>{displayDate}</span>
                      </div>
                    )}

                    {/* Category Pill (Bottom Left) */}
                    <div className="absolute bottom-3 left-3 z-30 flex items-center gap-1.5 text-xs text-amber-300 font-medium drop-shadow-sm pointer-events-none">
                      <Trophy className="w-3 h-3 text-amber-400" />
                      <span>{getAchievementCategoryLabel(item.category, language)}</span>
                    </div>
                  </CardImageCarousel>

                  {/* Card Content (Flex Column) */}
                  <div className="flex flex-col flex-1 p-5">
                    <Link href={detailUrl} className="block group-hover:text-[#800020] mb-2">
                      <h3 className="font-extrabold text-slate-900 group-hover:text-[#800020] text-lg leading-snug line-clamp-2 transition-colors">
                        {title}
                      </h3>
                    </Link>

                    <p className="text-sm text-gray-600 leading-relaxed line-clamp-3 mb-4">
                      {cleanExcerpt(description)}
                    </p>

                    {/* View More Button Link */}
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
                </div>
              );
            })}
          </SmartCardGrid>
        )}

        {/* View All CTA */}
        <div className="mt-14 text-center">
          <Link
            href="/achievements"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#800020] hover:bg-[#5A0016] text-white font-bold text-sm shadow-xl hover:shadow-maroon-800/30 transition-all transform hover:-translate-y-0.5"
          >
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>{t('viewAllAchievements')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}
