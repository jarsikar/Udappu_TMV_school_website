'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useLiveEvents, generateEventSlug } from '@/sanity/client';
import { ImageLightboxModal } from '@/components/ImageLightboxModal';
import { ViewMorePhotosButton } from '@/components/ViewMorePhotosButton';
import { FormattedText, cleanTitle } from '@/components/FormattedText';
import { SmartCoverImage } from '@/components/SmartCoverImage';
import {
  Calendar,
  MapPin,
  ArrowLeft,
  ChevronRight,
  Share2,
  Camera,
  AlertCircle,
  Tag,
  Maximize2,
} from 'lucide-react';

function EventDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = React.use(params);
  const { language, t, getLocalized } = useLanguage();
  const { events, loading } = useLiveEvents();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const decodedSlug = decodeURIComponent(slug).toLowerCase().trim();

  // Match by auto-generated slug, Sanity _id, dynamic slug generation, or raw English title
  const event = events.find((e) => {
    // 1. Direct match on auto-generated slug or legacy slug
    if (e.slug === slug || e.slug.toLowerCase() === decodedSlug) return true;

    // 2. Direct match on Sanity _id
    if (e.id === slug || e.id.toLowerCase() === decodedSlug) return true;

    // 3. Match without 'drafts.' prefix in Sanity _id
    const cleanId = (e.id || '').replace(/^drafts\./, '').toLowerCase();
    if (cleanId === decodedSlug) return true;

    // 4. Match dynamically generated slug from English title and ID
    const dynamicSlug = generateEventSlug(e.title_en, e.id);
    if (dynamicSlug === decodedSlug) return true;

    // 5. Match if user slug is the raw slugified English title (without ID suffix)
    const rawEnglishSlug = (e.title_en || '')
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-+|-+$/g, '');
    if (rawEnglishSlug && (rawEnglishSlug === decodedSlug || rawEnglishSlug.startsWith(decodedSlug) || decodedSlug.startsWith(rawEnglishSlug))) return true;

    // 6. Match if slug ends with the short ID suffix
    const idSuffix = cleanId.replace(/[^a-z0-9]/g, '').slice(-6);
    if (idSuffix && decodedSlug.endsWith(idSuffix)) return true;

    return false;
  });

  const cleanResolvedTitle = event ? cleanTitle(getLocalized(event, 'title')) : '';

  useEffect(() => {
    if (cleanResolvedTitle) {
      document.title = `${cleanResolvedTitle} | ${
        language === 'ta'
          ? 'பு/உடப்பு தமிழ் மகா வித்தியாலயம்'
          : 'P/Udappu Tamil Maha Vidyalayam'
      }`;
    }
  }, [cleanResolvedTitle, language]);

  if (loading && !event) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-8 bg-[#FAF8F5]">
        <div className="animate-pulse text-[#800020] font-bold text-sm tracking-wide">
          {language === 'ta' ? 'விபரங்கள் ஏற்றப்படுகின்றன...' : 'Loading details...'}
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-8 bg-[#FAF8F5]">
        <div className="bg-white rounded-3xl p-10 max-w-md w-full text-center border border-slate-200 shadow-xl space-y-4">
          <AlertCircle className="w-12 h-12 text-amber-600 mx-auto" />
          <h1 className="text-2xl font-bold text-slate-900">
            {language === 'ta' ? 'நிகழ்வு காணப்படவில்லை' : 'Event Not Found'}
          </h1>
          <p className="text-xs text-slate-500">
            {language === 'ta'
              ? 'நீங்கள் தேடிய நிகழ்வு அல்லது செய்தி கிடைக்கவில்லை.'
              : 'The requested event article could not be located.'}
          </p>
          <Link
            href="/events"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#800020] text-white text-xs font-bold hover:bg-[#5A0016] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t('backToEvents')}</span>
          </Link>
        </div>
      </div>
    );
  }

  const title = cleanResolvedTitle;
  const summary = getLocalized(event, 'summary');
  const location = getLocalized(event, 'location');
  const article = getLocalized(event, 'article');
  const paragraphs = (article || summary).split('\n\n');
  const coverPhoto =
    event.coverImage ||
    (event.images && event.images[0]) ||
    (event.photos && event.photos[0]) ||
    (event.highlightPhotos && event.highlightPhotos[0]) ||
    '';

  return (
    <article className="w-full bg-[#FAF8F5] min-h-screen pb-20">
      {/* 1. Header & Breadcrumb */}
      <section className="bg-gradient-to-br from-[#3B000E] via-[#5A0016] to-[#800020] text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="inline-flex items-center gap-2 text-xs text-amber-200/80 mb-4 bg-black/30 px-3.5 py-1.5 rounded-full border border-amber-500/20 backdrop-blur-xs">
            <Link href="/" className="hover:text-amber-300">
              {t('navHome')}
            </Link>
            <ChevronRight className="w-3 h-3 text-amber-400" />
            <Link href="/events" className="hover:text-amber-300">
              {t('navEvents')}
            </Link>
            <ChevronRight className="w-3 h-3 text-amber-400" />
            <span className="text-white font-medium truncate max-w-[200px]">
              {title}
            </span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-400 text-slate-950">
              <Tag className="w-3 h-3" />
              <span>{event.category}</span>
            </span>

            <div className="flex items-center gap-1.5 text-xs text-amber-200/90 font-medium">
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              <span>{event.eventDate}</span>
            </div>

            {location && (
              <div className="flex items-center gap-1.5 text-xs text-amber-200/90 font-medium">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                <span>{location}</span>
              </div>
            )}
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight text-white mb-4">
            {title}
          </h1>
        </div>
      </section>

      {/* 2. Main Article Body */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200/80 overflow-hidden">
          
          {/* Main Cover Image */}
          <div className="relative h-72 sm:h-96 w-full bg-slate-900 overflow-hidden">
            <SmartCoverImage
              src={coverPhoto}
              alt={title}
              title={title}
              description={summary}
              category={event.category}
              searchContext={`${event.title_ta} ${event.title_en} ${event.summary_ta} ${event.summary_en} ${event.article_ta || ''} ${event.article_en || ''}`}
              sizes="(max-width: 1024px) 100vw, 896px"
              priority
              variant="hero"
              className="object-cover"
            />
          </div>

          {/* Article Text Content */}
          <div className="p-6 sm:p-12 space-y-6">
            
            {/* Lead Summary Callout (only shown if distinct from full article text) */}
            {summary && summary.trim() !== article.trim() && (
              <div className="p-5 rounded-2xl bg-amber-50/70 border-l-4 border-amber-500 text-slate-800 text-sm sm:text-base font-medium leading-relaxed">
                <FormattedText text={summary} />
              </div>
            )}

            {/* Paragraphs */}
            <div className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed">
              {paragraphs.map((para, idx) => (
                <FormattedText key={idx} text={para} as="p" />
              ))}
            </div>

            {/* Event Photo Highlights Gallery */}
            {(() => {
              const photos =
                event.images && event.images.length > 0
                  ? event.images
                  : event.photos && event.photos.length > 0
                  ? event.photos
                  : event.highlightPhotos && event.highlightPhotos.length > 0
                  ? event.highlightPhotos
                  : event.galleryPhotos || [];

              if (
                photos.length === 0 &&
                (!event.morePhotosUrl || event.morePhotosUrl === '#')
              ) {
                return null;
              }

              return (
                <div className="pt-8 border-t border-slate-200 mt-8 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <Camera className="w-5 h-5 text-amber-600" />
                      <h3 className="text-lg font-bold text-slate-900">
                        {language === 'ta'
                          ? 'நிகழ்வின் முக்கிய படங்கள்'
                          : 'Event Highlight Photos'}
                      </h3>
                      {photos.length > 0 && (
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
                          {photos.length}{' '}
                          {language === 'ta' ? 'படங்கள்' : 'Photos'}
                        </span>
                      )}
                    </div>

                    {/* View More Photos external button */}
                    <ViewMorePhotosButton url={event.morePhotosUrl} />
                  </div>

                  {photos.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                      {photos.slice(0, 5).map((photo, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setLightboxIndex(idx)}
                          className="relative h-28 sm:h-36 rounded-xl overflow-hidden shadow-xs hover:shadow-xl transition-all group bg-slate-100 cursor-pointer text-left focus:outline-hidden focus:ring-2 focus:ring-amber-500"
                        >
                          <Image
                            src={photo}
                            alt={`Highlight Photo ${idx + 1}`}
                            fill
                            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                            className="object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                            <span className="opacity-0 group-hover:opacity-100 p-2 rounded-full bg-black/60 text-white backdrop-blur-xs transition-opacity duration-200">
                              <Maximize2 className="w-4 h-4" />
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}

                  <ImageLightboxModal
                    isOpen={lightboxIndex !== null}
                    photos={photos}
                    currentIndex={lightboxIndex ?? 0}
                    onClose={() => setLightboxIndex(null)}
                    onSelectIndex={(idx) => setLightboxIndex(idx)}
                  />
                </div>
              );
            })()}

            {/* Bottom Actions */}
            <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/events"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{t('backToEvents')}</span>
              </Link>

              <button
                onClick={() => {
                  if (typeof navigator !== 'undefined' && navigator.share) {
                    navigator.share({ title, url: window.location.href });
                  } else {
                    alert(
                      language === 'ta'
                        ? 'இணைப்பு நகலெடுக்கப்பட்டது!'
                        : 'Article link copied to clipboard!'
                    );
                  }
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 hover:border-amber-400 text-slate-700 text-xs font-semibold hover:bg-amber-50 cursor-pointer transition-colors"
              >
                <Share2 className="w-4 h-4 text-amber-600" />
                <span>{language === 'ta' ? 'பகிர்க' : 'Share'}</span>
              </button>
            </div>

          </div>
        </div>
      </div>
    </article>
  );
}

export default function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <React.Suspense
      fallback={
        <div className="w-full bg-[#FAF8F5] min-h-screen py-20 flex items-center justify-center">
          <div className="animate-pulse text-[#800020] font-bold text-sm tracking-wide">
            ஏற்றப்படுகிறது... / Loading Event...
          </div>
        </div>
      }
    >
      <EventDetailContent params={params} />
    </React.Suspense>
  );
}
