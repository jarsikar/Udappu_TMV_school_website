'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { Notice } from '@/data/mockData';
import { useLiveNotices, useLiveEvents } from '@/sanity/client';
import { cleanTitle, cleanExcerpt } from '@/components/FormattedText';
import { SmartCoverImage } from '@/components/SmartCoverImage';
import { CardImageCarousel } from '@/components/CardImageCarousel';
import {
  Bell,
  Calendar,
  FileText,
  ArrowRight,
  MapPin,
  Download,
  AlertCircle,
} from 'lucide-react';

export function NoticeAndEventsFeed() {
  const { language, t, getLocalized } = useLanguage();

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

  const getCategoryLabel = (category: Notice['category']) => {
    switch (category) {
      case 'Urgent':
        return t('catUrgent');
      case 'Exam':
        return t('catExam');
      case 'Holiday':
        return t('catHoliday');
      case 'General':
      default:
        return t('catGeneral');
    }
  };

  const { notices, loading: noticesLoading } = useLiveNotices();
  const { events, loading: eventsLoading } = useLiveEvents();

  // Show latest 3 notices and 3 events for a symmetrical balanced feed
  const latestNotices = notices.slice(0, 3);
  const latestEvents = events.slice(0, 3);

  return (
    <section id="notices-section" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Equal 50/50 2-column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* LEFT COLUMN: Notice Board */}
          <div className="flex flex-col justify-between w-full">
            <div>
              {/* Aligned Section Header */}
              <div className="flex items-start justify-between gap-4 mb-6 min-h-[56px] pb-4 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-maroon-100 text-[#800020] flex items-center justify-center shrink-0">
                    <Bell className="w-5 h-5 text-[#800020]" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#800020] tracking-tight">
                      {t('noticesHeading')}
                    </h2>
                    <p className="text-xs text-slate-500 font-medium">
                      {t('noticesSubheading')}
                    </p>
                  </div>
                </div>

                <Link
                  href="/notices"
                  className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-[#800020] hover:text-[#5A0016] group shrink-0 whitespace-nowrap pt-1"
                >
                  <span>{t('viewAllNotices')}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Notice Cards List */}
              <div className="space-y-4">
                {noticesLoading && latestNotices.length === 0 ? (
                  <div className="p-8 rounded-2xl border border-dashed border-slate-200 text-center bg-slate-50/50 animate-pulse">
                    <p className="text-xs font-semibold text-slate-400">
                      {language === 'ta' ? 'அறிவித்தல்கள் ஏற்றப்படுகின்றன...' : 'Loading notices...'}
                    </p>
                  </div>
                ) : latestNotices.length === 0 ? (
                  <div className="p-8 rounded-2xl border border-dashed border-slate-200 text-center bg-slate-50/50">
                    <Bell className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="text-sm font-semibold text-slate-700">
                      {language === 'ta'
                        ? 'தற்போது புதிய அறிவித்தல்கள் எதுவும் இல்லை.'
                        : 'No active notices at this time.'}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      {language === 'ta'
                        ? 'பாடசாலையின் புதிய அறிவித்தல்கள் வெளியிடப்படும் போது இங்கு காண்பிக்கப்படும்.'
                        : 'New school circulars and announcements will appear here once published.'}
                    </p>
                  </div>
                ) : (
                  latestNotices.map((notice) => {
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
                        className={`flex flex-col sm:flex-row bg-white rounded-2xl border shadow-sm overflow-hidden sm:h-[164px] transition-all duration-200 group ${
                          isUrgent
                            ? 'border-red-200 bg-red-50/10 hover:border-red-300'
                            : 'border-gray-100 hover:border-amber-400/60 hover:shadow-md'
                        }`}
                      >
                        {/* Left Media Slot (w-full sm:w-44 h-44 sm:h-full shrink-0) */}
                        {allPhotos.length > 0 ? (
                          <CardImageCarousel
                            images={allPhotos}
                            alt={title}
                            className="relative w-full sm:w-44 h-44 sm:h-full shrink-0 overflow-hidden bg-slate-900"
                            imageClassName="object-cover group-hover:scale-105 transition-transform duration-500"
                            sizes="(max-width: 640px) 100vw, 176px"
                          />
                        ) : (
                          <div className="relative w-full sm:w-44 h-44 sm:h-full shrink-0 flex flex-col items-center justify-center p-4 bg-gradient-to-br from-[#3B000E] via-[#5A0016] to-[#800020] text-white overflow-hidden">
                            <div className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-amber-400/10 blur-sm pointer-events-none" />
                            <div className="w-12 h-12 rounded-full bg-white/10 border-2 border-amber-400/60 flex items-center justify-center mb-1.5 shadow-md shrink-0">
                              <Bell className="w-5 h-5 text-amber-300" />
                            </div>
                            <span className="text-xs font-bold text-amber-300 uppercase tracking-wider text-center">
                              {getCategoryLabel(notice.category)}
                            </span>
                            <span className="text-[11px] text-white/85 font-medium mt-0.5">
                              {notice.date}
                            </span>
                          </div>
                        )}

                        {/* Right Content Slot (flex flex-col justify-between flex-1 p-4 min-w-0) */}
                        <div className="flex flex-col justify-between flex-1 p-4 min-w-0">
                          <div>
                            {/* Top metadata row: Category tag + date */}
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <div className="flex items-center gap-1.5 min-w-0">
                                <span
                                  className={`px-2 py-0.5 rounded text-[10px] sm:text-xs font-bold border uppercase tracking-wider shrink-0 ${getCategoryBadge(
                                    notice.category
                                  )}`}
                                >
                                  {getCategoryLabel(notice.category)}
                                </span>
                                {isUrgent && (
                                  <span className="flex items-center gap-1 text-[10px] sm:text-xs text-red-600 font-semibold shrink-0">
                                    <AlertCircle className="w-3.5 h-3.5" />
                                    <span>{language === 'ta' ? 'முக்கியமானது' : 'Urgent'}</span>
                                  </span>
                                )}
                              </div>

                              <div className="flex items-center gap-1 text-xs text-slate-500 font-medium shrink-0">
                                <Calendar className="w-3 h-3 text-amber-600" />
                                <span>{notice.date}</span>
                              </div>
                            </div>

                            {/* Title */}
                            <Link href={detailUrl} className="block group-hover:text-[#800020]">
                              <h3 className="font-bold text-sm sm:text-base text-gray-900 group-hover:text-[#800020] transition-colors line-clamp-1 leading-snug">
                                {title}
                              </h3>
                            </Link>

                            {/* Summary */}
                            <p className="text-xs sm:text-sm text-gray-600 line-clamp-2 leading-relaxed mt-1">
                              {cleanExcerpt(summary)}
                            </p>
                          </div>

                          {/* Bottom action row */}
                          <div className="mt-auto pt-2 border-t border-gray-100 flex items-center justify-between gap-2">
                            {notice.pdfUrl && notice.pdfUrl !== '#' ? (
                              <a
                                href={notice.pdfUrl}
                                download={notice.pdfFilename || `circular_${notice.id.slice(0, 8)}.pdf`}
                                className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-1 rounded bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 transition-colors shrink-0"
                                title={t('downloadAttachment')}
                              >
                                <FileText className="w-3 h-3 text-amber-700" />
                                <span className="truncate max-w-[90px] sm:max-w-[110px]">{t('downloadAttachment')}</span>
                                <Download className="w-2.5 h-2.5 text-amber-700" />
                              </a>
                            ) : (
                              <div />
                            )}

                            <Link
                              href={detailUrl}
                              className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#5c0a1a] hover:text-amber-700 transition group/link shrink-0 ml-auto"
                            >
                              <span>{language === 'ta' ? 'மேலும் காண்க' : 'View More'}</span>
                              <ArrowRight className="w-3.5 h-3.5 text-amber-600 group-hover/link:translate-x-1 transition-transform" />
                            </Link>
                          </div>
                        </div>
                      </article>
                    );
                  })
                )}
              </div>
            </div>

            {/* Mobile View All Link */}
            <div className="mt-6 text-center sm:hidden">
              <Link
                href="/notices"
                className="inline-flex items-center gap-2 text-xs font-bold px-4 py-2.5 rounded-lg bg-maroon-50 text-[#800020] w-full justify-center"
              >
                <span>{t('viewAllNotices')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN: Upcoming Events & News */}
          <div className="flex flex-col justify-between w-full">
            <div>
              {/* Aligned Section Header */}
              <div className="flex items-start justify-between gap-4 mb-6 min-h-[56px] pb-4 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                    <Calendar className="w-5 h-5 text-amber-700" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#800020] tracking-tight">
                      {t('eventsHeading')}
                    </h2>
                    <p className="text-xs text-slate-500 font-medium">
                      {t('eventsSubheading')}
                    </p>
                  </div>
                </div>

                <Link
                  href="/events"
                  className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-[#800020] hover:text-[#5A0016] group shrink-0 whitespace-nowrap pt-1"
                >
                  <span>{t('viewAllEvents')}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Event Cards List */}
              <div className="space-y-4">
                {eventsLoading && latestEvents.length === 0 ? (
                  <div className="p-8 rounded-2xl border border-dashed border-slate-200 text-center bg-slate-50/50 animate-pulse">
                    <p className="text-xs font-semibold text-slate-400">
                      {language === 'ta' ? 'நிகழ்வுகள் ஏற்றப்படுகின்றன...' : 'Loading events...'}
                    </p>
                  </div>
                ) : latestEvents.length === 0 ? (
                  <div className="p-8 rounded-2xl border border-dashed border-slate-200 text-center bg-slate-50/50">
                    <Calendar className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="text-sm font-semibold text-slate-700">
                      {language === 'ta' ? 'தற்போது வரவிருக்கும் நிகழ்வுகள் எதுவும் இல்லை.' : 'No events scheduled at this time.'}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      {language === 'ta' ? 'பாடசாலையின் புதிய நிகழ்வுகள் மற்றும் செய்திகள் இங்கு பகிரப்படும்.' : 'Upcoming school events and news updates will appear here.'}
                    </p>
                  </div>
                ) : (
                  latestEvents.map((event) => {
                    const title = cleanTitle(getLocalized(event, 'title'));
                    const summary = getLocalized(event, 'summary');
                    const location = getLocalized(event, 'location');
                    const coverPhoto =
                      event.coverImage ||
                      (event.photos && event.photos[0]) ||
                      (event.highlightPhotos && event.highlightPhotos[0]) ||
                      '';

                    const eventImages =
                      event.images && event.images.length > 0
                        ? event.images
                        : event.photos && event.photos.length > 0
                        ? event.photos
                        : coverPhoto
                        ? [coverPhoto]
                        : [];

                    return (
                      <article
                        key={event.id}
                        className="flex flex-col sm:flex-row bg-white rounded-2xl border border-gray-100 hover:border-amber-400/60 shadow-sm hover:shadow-md overflow-hidden sm:h-[164px] transition-all duration-200 group"
                      >
                        {/* Left Media Slot (w-full sm:w-44 h-44 sm:h-full shrink-0) */}
                        <CardImageCarousel
                          images={eventImages}
                          alt={title}
                          className="relative w-full sm:w-44 h-44 sm:h-full shrink-0 overflow-hidden bg-slate-900"
                          imageClassName="object-cover group-hover:scale-105 transition-transform duration-500"
                          sizes="(max-width: 640px) 100vw, 176px"
                          fallback={
                            <SmartCoverImage
                              src={coverPhoto}
                              alt={title}
                              title={title}
                              description={summary}
                              category={event.category}
                              searchContext={`${event.title_ta} ${event.title_en} ${event.summary_ta} ${event.summary_en} ${event.article_ta || ''} ${event.article_en || ''}`}
                              sizes="(max-width: 640px) 100vw, 176px"
                              variant="compact"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          }
                        >
                          {event.eventDate && (
                            <div className="absolute top-2 left-2 z-30 bg-gradient-to-b from-[#800020] to-[#5A0016] text-white px-2 py-0.5 rounded-md text-[10px] font-bold shadow-md pointer-events-none">
                              {event.eventDate}
                            </div>
                          )}
                        </CardImageCarousel>

                        {/* Right Content Slot (flex flex-col justify-between flex-1 p-4 min-w-0) */}
                        <div className="flex flex-col justify-between flex-1 p-4 min-w-0">
                          <div>
                            {/* Top metadata row: Category tag + date */}
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <div className="flex items-center gap-1.5 min-w-0">
                                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 shrink-0">
                                  {event.category}
                                </span>
                                {location && (
                                  <span className="flex items-center gap-1 text-xs text-slate-500 truncate">
                                    <MapPin className="w-3 h-3 text-amber-600 shrink-0" />
                                    <span className="truncate">{location}</span>
                                  </span>
                                )}
                              </div>

                              {event.eventDate && (
                                <div className="flex items-center gap-1 text-xs text-slate-500 font-medium shrink-0">
                                  <Calendar className="w-3 h-3 text-amber-600" />
                                  <span>{event.eventDate}</span>
                                </div>
                              )}
                            </div>

                            {/* Title */}
                            <Link href={`/events/${event.slug}`} className="block group-hover:text-[#800020]">
                              <h3 className="font-bold text-sm sm:text-base text-gray-900 group-hover:text-[#800020] transition-colors line-clamp-1 leading-snug">
                                {title}
                              </h3>
                            </Link>

                            {/* Summary */}
                            <p className="text-xs sm:text-sm text-gray-600 line-clamp-2 leading-relaxed mt-1">
                              {cleanExcerpt(summary)}
                            </p>
                          </div>

                          {/* Bottom action row: Single clean "View More ->" link */}
                          <div className="mt-auto pt-2 border-t border-gray-100 flex items-center justify-end">
                            <Link
                              href={`/events/${event.slug}`}
                              className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#5c0a1a] hover:text-amber-700 transition group/link shrink-0"
                            >
                              <span>{language === 'ta' ? 'மேலும் காண்க' : 'View More'}</span>
                              <ArrowRight className="w-3.5 h-3.5 text-amber-600 group-hover/link:translate-x-1 transition-transform" />
                            </Link>
                          </div>
                        </div>
                      </article>
                    );
                  })
                )}
              </div>
            </div>

            {/* Mobile View All Link */}
            <div className="mt-6 text-center sm:hidden">
              <Link
                href="/events"
                className="inline-flex items-center gap-2 text-xs font-bold px-4 py-2.5 rounded-lg bg-amber-50 text-amber-900 border border-amber-200 w-full justify-center"
              >
                <span>{t('viewAllEvents')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
