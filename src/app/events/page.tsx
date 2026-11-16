'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { SchoolEvent } from '@/data/mockData';
import { useLiveEvents } from '@/sanity/client';
import { ImageLightboxModal } from '@/components/ImageLightboxModal';
import { ViewMorePhotosButton } from '@/components/ViewMorePhotosButton';
import { FormattedText, cleanTitle } from '@/components/FormattedText';
import { SmartCoverImage } from '@/components/SmartCoverImage';
import {
  Calendar,
  MapPin,
  ArrowRight,
  ChevronRight,
  Filter,
  Sparkles,
  Camera,
} from 'lucide-react';

type EventFilter = 'All' | SchoolEvent['category'];

export default function EventsPage() {
  const { language, t, getLocalized } = useLanguage();
  const { events } = useLiveEvents();
  const [selectedCategory, setSelectedCategory] = useState<EventFilter>('All');
  const [activeLightbox, setActiveLightbox] = useState<{
    photos: string[];
    index: number;
  } | null>(null);

  useEffect(() => {
    document.title = `${cleanTitle(t('allEventsTitle'))} | ${
      language === 'ta'
        ? 'பு/உடப்பு தமிழ் மகா வித்தியாலயம்'
        : 'P/Udappu Tamil Maha Vidyalayam'
    }`;
  }, [language, t]);

  const categories: { key: EventFilter; label_ta: string; label_en: string }[] = [
    { key: 'All', label_ta: 'அனைத்தும்', label_en: 'All' },
    { key: 'Sports', label_ta: 'விளையாட்டு', label_en: 'Sports' },
    { key: 'Co-Curricular', label_ta: 'கலாசாரம் & இணைப்பாடம்', label_en: 'Co-Curricular' },
    { key: 'Academics', label_ta: 'கல்வி & புத்தாக்கம்', label_en: 'Academics' },
  ];

  const filteredEvents =
    selectedCategory === 'All'
      ? events
      : events.filter((e) => e.category === selectedCategory);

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
            <span className="text-white font-medium">{t('navEvents')}</span>
          </nav>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-3 drop-shadow-md">
            {t('allEventsTitle')}
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-base text-amber-100/90 leading-relaxed font-normal">
            {t('allEventsSubtitle')}
          </p>
        </div>
      </section>

      {/* 2. Category Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Filter className="w-4 h-4 text-amber-600" />
            <span>{language === 'ta' ? 'நிகழ்வுப் பிரிவு:' : 'Event Category:'}</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.key;
              const label = language === 'ta' ? cat.label_ta : cat.label_en;
              return (
                <button
                  key={cat.key}
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#800020] text-amber-300 shadow-md'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Event Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredEvents.map((event) => {
            const title = cleanTitle(getLocalized(event, 'title'));
            const summary = getLocalized(event, 'summary');
            const location = getLocalized(event, 'location');
            const coverPhoto =
              event.coverImage ||
              (event.photos && event.photos[0]) ||
              (event.highlightPhotos && event.highlightPhotos[0]) ||
              '';

            return (
              <article
                key={event.id}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-md hover:shadow-2xl transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  {/* Cover Image */}
                  <div className="relative h-64 w-full overflow-hidden bg-slate-900">
                    <SmartCoverImage
                      src={coverPhoto}
                      alt={title}
                      title={title}
                      description={summary}
                      category={event.category}
                      searchContext={`${event.title_ta} ${event.title_en} ${event.summary_ta} ${event.summary_en} ${event.article_ta || ''} ${event.article_en || ''}`}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {coverPhoto && (
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />
                    )}

                    {/* Date Badge */}
                    <div className="absolute top-4 left-4 z-20 bg-gradient-to-r from-[#800020] to-[#5A0016] text-amber-300 text-xs font-bold px-3 py-1.5 rounded-xl shadow-lg border border-amber-400/30 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-amber-400" />
                      <span>{event.eventDate}</span>
                    </div>

                    {/* Category Badge */}
                    <div className="absolute top-4 right-4 z-20 bg-black/60 backdrop-blur-xs text-white text-[11px] font-bold px-3 py-1 rounded-full border border-white/20">
                      {event.category}
                    </div>

                    {/* Location on bottom of photo */}
                    {location && (
                      <div className="absolute bottom-3 left-4 z-20 flex items-center gap-1.5 text-xs text-amber-200/90 font-medium drop-shadow-sm">
                        <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{location}</span>
                      </div>
                    )}
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-8 space-y-4">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 group-hover:text-[#800020] transition-colors leading-snug mb-3">
                        {title}
                      </h2>

                      <FormattedText
                        text={summary}
                        className="text-xs sm:text-sm text-slate-600 line-clamp-3"
                      />
                    </div>

                    {/* Highlight Photos Thumbnail Strip */}
                    {(() => {
                      const photos =
                        event.photos && event.photos.length > 0
                          ? event.photos
                          : event.highlightPhotos && event.highlightPhotos.length > 0
                          ? event.highlightPhotos
                          : event.galleryPhotos || [];

                      if (photos.length === 0) return null;

                      return (
                        <div className="pt-3 border-t border-slate-100">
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
                            {photos.slice(0, 5).map((photo, idx) => (
                              <button
                                key={idx}
                                type="button"
                                onClick={() =>
                                  setActiveLightbox({ photos, index: idx })
                                }
                                className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden shrink-0 border border-slate-200 hover:border-amber-400 hover:scale-105 transition-all shadow-2xs group/thumb cursor-pointer"
                              >
                                <Image
                                  src={photo}
                                  alt={`Highlight ${idx + 1}`}
                                  fill
                                  sizes="64px"
                                  className="object-cover"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover/thumb:bg-black/20 transition-colors" />
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                </div>

                {/* Footer Action */}
                <div className="px-6 sm:px-8 pb-6 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <ViewMorePhotosButton url={event.morePhotosUrl} size="sm" />

                  <Link
                    href={`/events/${event.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-[#800020] font-bold text-xs border border-amber-300 transition-colors ml-auto"
                  >
                    <span>{t('eventReadMore')}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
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
