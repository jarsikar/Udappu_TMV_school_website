'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { Notice } from '@/data/mockData';
import { useLiveNotices, useLiveEvents } from '@/sanity/client';
import { ViewMorePhotosButton } from '@/components/ViewMorePhotosButton';
import { FormattedText, cleanTitle, cleanExcerpt } from '@/components/FormattedText';
import { SmartCoverImage } from '@/components/SmartCoverImage';
import { CardImageCarousel } from '@/components/CardImageCarousel';
import { ImageLightboxModal } from '@/components/ImageLightboxModal';
import {
  Bell,
  Calendar,
  FileText,
  ArrowRight,
  MapPin,
  Download,
  AlertCircle,
  Image as ImageIcon,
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
  const [activeNoticeLightbox, setActiveNoticeLightbox] = useState<{
    photos: string[];
    index: number;
  } | null>(null);

  // Show latest 4 notices (live Sanity items appear first)
  const latestNotices = notices.slice(0, 4);
  // Show latest 3 events
  const latestEvents = events.slice(0, 3);

  return (
    <section id="notices-section" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* LEFT COLUMN: Notice Board (7 cols on lg) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              {/* Header */}
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-maroon-100 text-[#800020] flex items-center justify-center">
                    <Bell className="w-5 h-5 text-[#800020]" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-extrabold text-[#800020] tracking-tight">
                      {t('noticesHeading')}
                    </h2>
                    <p className="text-xs text-slate-500 font-medium">
                      {t('noticesSubheading')}
                    </p>
                  </div>
                </div>

                <Link
                  href="/notices"
                  className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-[#800020] hover:text-[#5A0016] group"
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

                    return (
                      <article
                        key={notice.id}
                        className={`p-5 rounded-2xl border transition-all duration-200 bg-white hover:shadow-lg ${
                          isUrgent
                            ? 'border-red-300 bg-red-50/20'
                            : 'border-slate-200 hover:border-amber-400/60'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <div className="flex items-center gap-2">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border uppercase tracking-wider ${getCategoryBadge(
                                notice.category
                              )}`}
                            >
                              {getCategoryLabel(notice.category)}
                            </span>
                            {isUrgent && (
                              <span className="flex items-center gap-1 text-[11px] text-red-600 font-semibold">
                                <AlertCircle className="w-3 h-3" />
                                <span>{language === 'ta' ? 'முக்கியமானது' : 'High Priority'}</span>
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                            <Calendar className="w-3.5 h-3.5 text-amber-600" />
                            <span>{notice.date}</span>
                          </div>
                        </div>

                        <h3 className="text-base font-bold text-slate-900 mb-1.5 hover:text-[#800020] transition-colors leading-snug">
                          {title}
                        </h3>

                        <FormattedText
                          text={summary}
                          className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed mb-3"
                        />

                        {/* Attached Timetable Photos */}
                        {notice.photos && notice.photos.length > 0 && (
                          <div className="mb-3">
                            <button
                              type="button"
                              onClick={() =>
                                setActiveNoticeLightbox({
                                  photos: notice.photos!,
                                  index: 0,
                                })
                              }
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-bold transition-colors cursor-pointer"
                            >
                              <ImageIcon className="w-3.5 h-3.5 text-amber-600" />
                              <span>
                                {language === 'ta'
                                  ? `📸 ${notice.photos.length} நேரச்சூசி / படங்கள் (பார்க்க)`
                                  : `📸 ${notice.photos.length} Timetable / Sheets (View)`}
                              </span>
                            </button>
                          </div>
                        )}

                        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                          <div className="flex items-center gap-2.5">
                            <Link
                              href={`/notices#${notice.id}`}
                              className="text-xs font-semibold text-[#800020] hover:underline flex items-center gap-1"
                            >
                              <span>{language === 'ta' ? 'முழு விபரம்' : 'View Details'}</span>
                              <ArrowRight className="w-3 h-3" />
                            </Link>
                            <span className="text-[10px] text-slate-400 font-medium">
                              #{notice.id.slice(0, 8).toUpperCase()}
                            </span>
                          </div>

                          {notice.pdfUrl && notice.pdfUrl !== '#' && (
                            <a
                              href={notice.pdfUrl}
                              download={notice.pdfFilename || `circular_${notice.id.slice(0, 8)}.pdf`}
                              className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 transition-colors cursor-pointer"
                              title={t('downloadAttachment')}
                            >
                              <FileText className="w-3.5 h-3.5 text-amber-700" />
                              <span>{t('downloadAttachment')}</span>
                              <Download className="w-3 h-3 text-amber-700" />
                            </a>
                          )}
                        </div>
                      </article>
                    );
                  })
                )}
              </div>
            </div>

            <div className="mt-6 text-center sm:hidden">
              <Link
                href="/notices"
                className="inline-flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-lg bg-maroon-50 text-[#800020] w-full justify-center"
              >
                <span>{t('viewAllNotices')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN: Upcoming Events & News (5 cols on lg) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              {/* Header */}
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-amber-700" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-extrabold text-[#800020] tracking-tight">
                      {t('eventsHeading')}
                    </h2>
                    <p className="text-xs text-slate-500 font-medium">
                      {t('eventsSubheading')}
                    </p>
                  </div>
                </div>

                <Link
                  href="/events"
                  className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-[#800020] hover:text-[#5A0016] group"
                >
                  <span>{t('viewAllEvents')}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Event Cards List */}
              <div className="space-y-5">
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
                        className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-amber-400 hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row"
                      >
                        {/* Event Cover Image */}
                        <CardImageCarousel
                          images={eventImages}
                          alt={title}
                          className="relative w-full sm:w-44 h-40 sm:h-auto min-h-[160px] shrink-0 overflow-hidden bg-slate-900"
                          imageClassName="object-cover group-hover:scale-105 transition-transform duration-500"
                          sizes="(max-width: 640px) 100vw, 180px"
                          fallback={
                            <SmartCoverImage
                              src={coverPhoto}
                              alt={title}
                              title={title}
                              description={summary}
                              category={event.category}
                              searchContext={`${event.title_ta} ${event.title_en} ${event.summary_ta} ${event.summary_en} ${event.article_ta || ''} ${event.article_en || ''}`}
                              sizes="(max-width: 640px) 100vw, 180px"
                              variant="compact"
                              className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          }
                        >
                          <div className="absolute top-2 left-2 z-30 bg-gradient-to-b from-[#800020] to-[#5A0016] text-white px-2 py-1 rounded-md text-[11px] font-bold shadow-md pointer-events-none">
                            {event.eventDate}
                          </div>
                        </CardImageCarousel>

                        {/* Content */}
                        <div className="p-4 flex flex-col justify-between flex-1">
                          <div>
                            <div className="flex items-center gap-2 mb-1.5">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                                {event.category}
                              </span>
                              {location && (
                                <span className="flex items-center gap-1 text-[11px] text-slate-500">
                                  <MapPin className="w-3 h-3 text-amber-600" />
                                  <span className="truncate max-w-[140px]">{location}</span>
                                </span>
                              )}
                            </div>

                            <Link href={`/events/${event.slug}`} className="block group-hover:text-[#800020]">
                              <h3 className="font-bold text-slate-900 text-sm group-hover:text-[#800020] transition-colors line-clamp-2 leading-snug mb-2">
                                {title}
                              </h3>
                            </Link>

                            <p className="text-sm text-gray-600 leading-relaxed line-clamp-3 mb-3">
                              {cleanExcerpt(summary)}
                            </p>
                          </div>

                          <div className="pt-3 mt-auto border-t border-gray-100 flex items-center justify-between gap-2">
                            {event.morePhotosUrl && <ViewMorePhotosButton url={event.morePhotosUrl} size="sm" />}
                            <Link
                              href={`/events/${event.slug}`}
                              className={`inline-flex items-center justify-between text-sm font-semibold text-[#5c0a1a] hover:text-amber-700 transition group/link ${
                                event.morePhotosUrl ? 'flex-1' : 'w-full'
                              }`}
                            >
                              <span>{language === 'ta' ? 'மேலும் காண்க' : 'View More'}</span>
                              <ArrowRight className="w-4 h-4 text-amber-600 group-hover/link:translate-x-1 transition-transform" />
                            </Link>
                          </div>
                        </div>
                      </article>
                    );
                  })
                )}
              </div>
            </div>

            <div className="mt-6 text-center sm:hidden">
              <Link
                href="/events"
                className="inline-flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-lg bg-amber-50 text-amber-900 border border-amber-200 w-full justify-center"
              >
                <span>{t('viewAllEvents')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>

      </div>

      {/* Lightbox Modal for Notice Timetable / Circular Attachments */}
      <ImageLightboxModal
        isOpen={Boolean(activeNoticeLightbox)}
        photos={activeNoticeLightbox?.photos || []}
        currentIndex={activeNoticeLightbox?.index || 0}
        onClose={() => setActiveNoticeLightbox(null)}
        onSelectIndex={(index) =>
          setActiveNoticeLightbox((prev) => (prev ? { ...prev, index } : null))
        }
      />
    </section>
  );
}
