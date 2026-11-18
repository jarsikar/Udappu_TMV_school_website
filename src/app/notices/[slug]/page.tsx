'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useLiveNotices, generateNoticeSlug } from '@/sanity/client';
import { ImageLightboxModal } from '@/components/ImageLightboxModal';
import { FormattedText, cleanTitle } from '@/components/FormattedText';
import { SmartCoverImage } from '@/components/SmartCoverImage';
import {
  Calendar,
  ArrowLeft,
  ChevronRight,
  Share2,
  Camera,
  AlertCircle,
  Tag,
  FileText,
  Download,
  Maximize2,
  Eye,
} from 'lucide-react';

function NoticeDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = React.use(params);
  const { language, t, getLocalized } = useLanguage();
  const { notices, loading } = useLiveNotices();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const decodedSlug = decodeURIComponent(slug).toLowerCase().trim();

  // Match by slug, Sanity _id, dynamic slug generation, or raw English title
  const notice = notices.find((n) => {
    // 1. Direct match on auto-generated slug or legacy slug
    if (n.slug && (n.slug === slug || n.slug.toLowerCase() === decodedSlug)) return true;

    // 2. Direct match on Sanity _id
    if (n.id === slug || n.id.toLowerCase() === decodedSlug) return true;

    // 3. Match without 'drafts.' prefix in Sanity _id
    const cleanId = (n.id || '').replace(/^drafts\./, '').toLowerCase();
    if (cleanId === decodedSlug) return true;

    // 4. Match dynamically generated slug from English title and ID
    const dynamicSlug = generateNoticeSlug(n.title_en, n.id);
    if (dynamicSlug === decodedSlug) return true;

    // 5. Match if user slug is raw slugified English title
    const rawEnglishSlug = (n.title_en || '')
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-+|-+$/g, '');
    if (rawEnglishSlug && (rawEnglishSlug === decodedSlug || rawEnglishSlug.startsWith(decodedSlug) || decodedSlug.startsWith(rawEnglishSlug))) return true;

    // 6. Match if slug ends with short ID suffix
    const idSuffix = cleanId.replace(/[^a-z0-9]/g, '').slice(-6);
    if (idSuffix && decodedSlug.endsWith(idSuffix)) return true;

    return false;
  });

  const cleanResolvedTitle = notice ? cleanTitle(getLocalized(notice, 'title')) : '';

  useEffect(() => {
    if (cleanResolvedTitle) {
      document.title = `${cleanResolvedTitle} | ${
        language === 'ta'
          ? 'பு/உடப்பு தமிழ் மகா வித்தியாலயம்'
          : 'P/Udappu Tamil Maha Vidyalayam'
      }`;
    }
  }, [cleanResolvedTitle, language]);

  if (loading && !notice) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-8 bg-[#FAF8F5]">
        <div className="animate-pulse text-[#800020] font-bold text-sm tracking-wide">
          {language === 'ta' ? 'விபரங்கள் ஏற்றப்படுகின்றன...' : 'Loading details...'}
        </div>
      </div>
    );
  }

  if (!notice) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-8 bg-[#FAF8F5]">
        <div className="bg-white rounded-3xl p-10 max-w-md w-full text-center border border-slate-200 shadow-xl space-y-4">
          <AlertCircle className="w-12 h-12 text-amber-600 mx-auto" />
          <h1 className="text-2xl font-bold text-slate-900">
            {language === 'ta' ? 'அறிவித்தல் காணப்படவில்லை' : 'Notice Not Found'}
          </h1>
          <p className="text-xs text-slate-500">
            {language === 'ta'
              ? 'நீங்கள் தேடிய அறிவித்தல் அல்லது சுற்றறிக்கை கிடைக்கவில்லை.'
              : 'The requested circular or notice could not be located.'}
          </p>
          <Link
            href="/notices"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#800020] text-white text-xs font-bold hover:bg-[#5A0016] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{language === 'ta' ? '← அறிவித்தல்களுக்குத் திரும்புக' : '← Back to Notices'}</span>
          </Link>
        </div>
      </div>
    );
  }

  const title = cleanResolvedTitle;
  const summary = getLocalized(notice, 'summary') || notice.summary_ta || notice.summary_en || '';
  const isUrgent = notice.category === 'Urgent';
  const paragraphs = summary.split(/\n\s*\n/).filter((p) => p.trim());

  const allPhotos = (notice.images && notice.images.length > 0)
    ? notice.images.filter(Boolean)
    : (notice.photos && notice.photos.length > 0)
    ? notice.photos.filter(Boolean)
    : [];

  const coverPhoto = allPhotos[0] || '';

  const getCategoryBadgeClass = (cat: string) => {
    switch (cat) {
      case 'Urgent':
        return 'bg-red-500 text-white';
      case 'Exam':
        return 'bg-amber-400 text-slate-950';
      case 'Holiday':
        return 'bg-emerald-500 text-white';
      case 'General':
      default:
        return 'bg-slate-200 text-slate-800';
    }
  };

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
            <Link href="/notices" className="hover:text-amber-300">
              {t('navNotices')}
            </Link>
            <ChevronRight className="w-3 h-3 text-amber-400" />
            <span className="text-white font-medium truncate max-w-[200px]">
              {title}
            </span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${getCategoryBadgeClass(notice.category)}`}>
              <Tag className="w-3 h-3" />
              <span>{notice.category}</span>
            </span>

            {isUrgent && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-red-600 text-white animate-pulse">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{language === 'ta' ? 'அதிமுக்கிய அறிவித்தல்' : 'Priority Alert'}</span>
              </span>
            )}

            {notice.date && (
              <div className="flex items-center gap-1.5 text-xs text-amber-200/90 font-medium">
                <Calendar className="w-3.5 h-3.5 text-amber-400" />
                <span>{notice.date}</span>
              </div>
            )}
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight text-white mb-2">
            {title}
          </h1>

          <p className="text-xs text-amber-200/70 font-mono">
            Ref ID: #{notice.id.slice(0, 8).toUpperCase()}
          </p>
        </div>
      </section>

      {/* 2. Main Notice Body */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200/80 overflow-hidden">
          
          {/* Main Cover Image (If Available) */}
          {coverPhoto && (
            <div className="relative h-72 sm:h-96 w-full bg-slate-900 overflow-hidden">
              <SmartCoverImage
                src={coverPhoto}
                alt={title}
                title={title}
                description={summary}
                category={notice.category}
                searchContext={`${notice.title_ta} ${notice.title_en} ${notice.summary_ta} ${notice.summary_en}`}
                sizes="(max-width: 1024px) 100vw, 896px"
                priority
                variant="hero"
                className="object-cover"
              />
            </div>
          )}

          {/* Notice Text Content */}
          <div className="p-6 sm:p-12 space-y-6">
            
            {/* Lead Callout */}
            {paragraphs.length > 0 && (
              <div className="p-5 rounded-2xl bg-amber-50/70 border-l-4 border-amber-500 text-slate-800 text-sm sm:text-base font-medium leading-relaxed whitespace-pre-line">
                <FormattedText text={paragraphs[0]} />
              </div>
            )}

            {/* Remaining Paragraphs */}
            {paragraphs.length > 1 && (
              <div className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                {paragraphs.slice(1).map((para, idx) => (
                  <FormattedText key={idx} text={para} as="p" />
                ))}
              </div>
            )}

            {/* PDF Attachment Download Strip */}
            {notice.pdfUrl && notice.pdfUrl !== '#' && (
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                    <FileText className="w-6 h-6 text-amber-700" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">
                      {notice.pdfFilename || (language === 'ta' ? 'அதிகாரபூர்வ சுற்றறிக்கை PDF' : 'Official Circular PDF')}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {language === 'ta' ? 'அச்சு அல்லது சேமிப்புக்கு ஏற்ற ஆவணம்' : 'Official school document ready to download or print'}
                    </p>
                  </div>
                </div>

                <a
                  href={notice.pdfUrl}
                  download={notice.pdfFilename || `circular_${notice.id.slice(0, 8)}.pdf`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#800020] hover:bg-[#5A0016] text-white text-xs font-bold transition-all shadow-md shrink-0 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-amber-300" />
                  <span>{t('downloadAttachment')}</span>
                </a>
              </div>
            )}

            {/* Attached Timetable / Circular Photos Gallery */}
            {allPhotos.length > 0 && (
              <div className="pt-8 border-t border-slate-200 mt-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <Camera className="w-5 h-5 text-amber-600" />
                    <h3 className="text-lg font-bold text-slate-900">
                      {language === 'ta'
                        ? `இணைக்கப்பட்ட அட்டவணைகள் / படங்கள் (${allPhotos.length})`
                        : `Attached Sheets & Timetables (${allPhotos.length})`}
                    </h3>
                  </div>
                  <span className="text-xs text-slate-500 font-medium">
                    {language === 'ta' ? 'பெரிதாக்க கிளிக் செய்க' : 'Click to zoom'}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {allPhotos.map((photo, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="group relative rounded-xl overflow-hidden border border-amber-200 bg-white hover:border-[#800020] hover:shadow-md transition-all text-left flex flex-col cursor-pointer"
                    >
                      <div className="relative aspect-4/3 w-full bg-slate-100 overflow-hidden">
                        <Image
                          src={photo}
                          alt={`${title} - Sheet ${idx + 1}`}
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
                          {language === 'ta' ? `அட்டவணை ${idx + 1}` : `Sheet ${idx + 1}`}
                        </span>
                        <span className="text-[10px] text-amber-700 font-semibold flex items-center gap-0.5">
                          <Eye className="w-3 h-3" />
                          <span>{language === 'ta' ? 'பார்வை' : 'View'}</span>
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Bottom Navigation & Share Bar */}
            <div className="pt-8 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/notices"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors"
              >
                <ArrowLeft className="w-4 h-4 text-[#800020]" />
                <span>{language === 'ta' ? '← அறிவித்தல்களுக்குத் திரும்புக' : '← Back to Notices'}</span>
              </Link>

              <button
                type="button"
                onClick={() => {
                  if (typeof navigator !== 'undefined' && navigator.share) {
                    navigator.share({
                      title,
                      text: summary,
                      url: window.location.href,
                    }).catch(() => {});
                  } else if (typeof navigator !== 'undefined' && navigator.clipboard) {
                    navigator.clipboard.writeText(window.location.href);
                    alert(
                      language === 'ta'
                        ? 'இணைப்பு நகலெடுக்கப்பட்டது!'
                        : 'Notice link copied to clipboard!'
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

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <ImageLightboxModal
          isOpen={true}
          photos={allPhotos}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onSelectIndex={(index) => setLightboxIndex(index)}
        />
      )}
    </article>
  );
}

export default function NoticeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <React.Suspense
      fallback={
        <div className="w-full bg-[#FAF8F5] min-h-screen py-20 flex items-center justify-center">
          <div className="animate-pulse text-[#800020] font-bold text-sm tracking-wide">
            ஏற்றப்படுகிறது... / Loading Notice...
          </div>
        </div>
      }
    >
      <NoticeDetailContent params={params} />
    </React.Suspense>
  );
}
