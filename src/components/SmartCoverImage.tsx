'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { cleanTitle } from '@/components/FormattedText';
import {
  GraduationCap,
  Trophy,
  Sparkles,
  Award,
  Medal,
  BookOpen,
  Music,
  Shield,
  Star,
} from 'lucide-react';

export type CoverTheme = 'academic' | 'sports' | 'cultural' | 'general';

export interface SmartCoverImageProps {
  /** Uploaded photo URL (e.g. photos?.[0] or coverImage). Displays the real photo when valid. */
  src?: string | null;
  /** Accessible alt text */
  alt: string;
  /** Post title used for keyword detection & poster highlight */
  title?: string;
  /** Post description or summary used for keyword detection */
  description?: string;
  /** Post category */
  category?: string;
  /** Combined Tamil + English text for accurate keyword detection regardless of active UI language */
  searchContext?: string;
  /** Next.js Image sizes */
  sizes?: string;
  /** Next.js Image priority */
  priority?: boolean;
  /** CSS classes passed to the <Image> element when rendering a real uploaded photo */
  className?: string;
  /** Layout variant tailored to container size */
  variant?: 'card' | 'compact' | 'hero';
}

const SPORTS_KEYWORDS = [
  'sport',
  'sports',
  'athletic',
  'athletics',
  'javelin',
  'shot put',
  'long jump',
  'high jump',
  'triple jump',
  'discus',
  'football',
  'cricket',
  'volleyball',
  'netball',
  'badminton',
  'medal',
  'track',
  'field',
  'relay',
  'house meet',
  'tournament',
  'stadium',
  'விளையாட்டு',
  'மெய்வல்லுநர்',
  'மெய்வல்லுனர்',
  'தடகள',
  'ஈட்டி',
  'குண்டு',
  'நீளம் பாய்தல்',
  'உயரம் பாய்தல்',
  'முப்பாய்ச்சல்',
  'பதக்கம்',
  'சம்பியன்',
  'இல்ல விளையாட்டு',
  'உதைபந்தாட்டம்',
  'கிரிக்கெட்',
];

const CULTURAL_KEYWORDS = [
  'tamil day',
  'tamil language day',
  'kalai vizha',
  'cultural',
  'dance',
  'music',
  'drama',
  'theatre',
  'poetry',
  'oratory',
  'literature',
  'bharatanatyam',
  'carnatic',
  'singing',
  'song',
  'kolam',
  'pongal',
  'navaratri',
  'arts',
  'தமிழ் மொழி தின',
  'தமிழ் மொழிதின',
  'தமிழ் தின',
  'தமிழ்த்தின',
  'நடனம்',
  'இசை',
  'நாடகம்',
  'நாட்டிய',
  'கலை',
  'கலாசார',
  'கலாச்சார',
  'இலக்கிய',
  'கவிதை',
  'பரதநாட்டியம்',
  'முத்தமிழ்',
];

const ACADEMIC_KEYWORDS = [
  'o/l',
  'a/l',
  'g.c.e',
  'gce',
  'scholarship',
  'exam',
  'examination',
  'results',
  'result',
  'passes',
  'pass rate',
  'qualified',
  'university',
  'mathematics',
  'math',
  'science',
  'robotics',
  'stem',
  'ict',
  'marks',
  'சா/த',
  'உ/த',
  'க.பொ.த',
  'புலமைப்பரிசில்',
  'பரீட்சை',
  'பெறுபேறு',
  'சித்தி',
  'முடிவுகள்',
  'தகுதி',
  'பல்கலைக்கழகம்',
  'கணிதம்',
  'விஞ்ஞான',
];

const LEADERSHIP_KEYWORDS = [
  'prefect',
  'prefects',
  'investiture',
  'leadership',
  "children's day",
  'childrens day',
  "teachers' day",
  'teachers day',
  'prize giving',
  'மாணவர் தலைவர்',
  'சின்னம் சூட்டும்',
  'சிறுவர் தினம்',
  'ஆசிரியர் தினம்',
  'பரிசளிப்பு',
  'தலைமைத்துவம்',
];

function matchAny(text: string, keywords: string[]): boolean {
  return keywords.some((kw) => text.includes(kw));
}

export function detectCoverTheme(params: {
  title?: string;
  description?: string;
  category?: string;
  searchContext?: string;
}): { theme: CoverTheme; labelTa: string; labelEn: string } {
  const titleLower = cleanTitle(params.title).toLowerCase();
  const fullLower = `${titleLower} ${(params.description || '').toLowerCase()} ${(params.searchContext || '').toLowerCase()}`;
  const catLower = (params.category || '').toLowerCase().trim();

  // Helper to return general ceremony subtype labels
  const makeGeneral = (text: string) => {
    if (text.includes('prefect') || text.includes('investiture') || text.includes('மாணவர் தலைவர்') || text.includes('சின்னம் சூட்டும்')) {
      return { theme: 'general' as const, labelTa: 'மாணவர் தலைமைத்துவம்', labelEn: 'Student Leadership' };
    }
    if (text.includes('prize giving') || text.includes('பரிசளிப்பு')) {
      return { theme: 'general' as const, labelTa: 'வருடாந்த பரிசளிப்பு', labelEn: 'Prize Giving Honor' };
    }
    if (text.includes('children') || text.includes('சிறுவர்')) {
      return { theme: 'general' as const, labelTa: 'விசேட பாடசாலை நிகழ்வு', labelEn: "Children's Day Event" };
    }
    return { theme: 'general' as const, labelTa: 'பாடசாலை நிகழ்வு', labelEn: 'Official School Honor' };
  };

  // 1. Prioritize clear title signals first
  if (matchAny(titleLower, SPORTS_KEYWORDS)) {
    return { theme: 'sports', labelTa: 'விளையாட்டுச் சாதனை', labelEn: 'Sports Championship' };
  }
  if (matchAny(titleLower, CULTURAL_KEYWORDS)) {
    return { theme: 'cultural', labelTa: 'கலை & தமிழ் மரபு', labelEn: 'Cultural Heritage' };
  }
  if (matchAny(titleLower, LEADERSHIP_KEYWORDS)) {
    return makeGeneral(fullLower);
  }
  if (matchAny(titleLower, ACADEMIC_KEYWORDS)) {
    return { theme: 'academic', labelTa: 'கல்விச் சிறப்பு', labelEn: 'Academic Excellence' };
  }

  // 2. Check full description & bilingual context
  if (matchAny(fullLower, SPORTS_KEYWORDS)) {
    return { theme: 'sports', labelTa: 'விளையாட்டுச் சாதனை', labelEn: 'Sports Championship' };
  }
  if (matchAny(fullLower, CULTURAL_KEYWORDS)) {
    return { theme: 'cultural', labelTa: 'கலை & தமிழ் மரபு', labelEn: 'Cultural Heritage' };
  }
  if (matchAny(fullLower, ACADEMIC_KEYWORDS)) {
    return { theme: 'academic', labelTa: 'கல்விச் சிறப்பு', labelEn: 'Academic Excellence' };
  }
  if (matchAny(fullLower, LEADERSHIP_KEYWORDS)) {
    return makeGeneral(fullLower);
  }

  // 3. Fallback to explicit category
  if (catLower === 'sports') {
    return { theme: 'sports', labelTa: 'விளையாட்டுச் சாதனை', labelEn: 'Sports Championship' };
  }
  if (catLower === 'cultural') {
    return { theme: 'cultural', labelTa: 'கலை & தமிழ் மரபு', labelEn: 'Cultural Heritage' };
  }
  if (catLower === 'academic' || catLower === 'academics') {
    return { theme: 'academic', labelTa: 'கல்விச் சிறப்பு', labelEn: 'Academic Excellence' };
  }
  if (catLower === 'co-curricular' || catLower === 'cocurricular') {
    return { theme: 'cultural', labelTa: 'இணைப்பாட & கலைத் திறன்', labelEn: 'Co-Curricular Excellence' };
  }

  return makeGeneral(fullLower);
}

/**
 * Extracts a crisp badge stat or exam milestone from title/description (e.g., "91% Passes", "G.C.E. (O/L) 2026")
 */
function extractKeyHighlight(
  title?: string,
  description?: string,
  searchContext?: string
): string | null {
  const cleanedTitle = cleanTitle(title);
  const fullText = `${cleanedTitle} ${description || ''} ${searchContext || ''}`;

  const pctEn = fullText.match(/(\d{2,3}%\s*(?:Passes|Pass Rate|Average|Pass)?)/i);
  if (pctEn && pctEn[1]) return pctEn[1].trim();

  const pctTa = fullText.match(/(\d{2,3}%\s*(?:சித்தி|சராசரி|தகுதி)?)/);
  if (pctTa && pctTa[1]) return pctTa[1].trim();

  if (/gold medal/i.test(fullText)) return 'GOLD MEDAL HONOR';
  if (/தங்கப் பதக்கம்/.test(fullText)) return 'தங்கப் பதக்க சாதனை';
  if (/1st place/i.test(fullText)) return '1ST PLACE CHAMPION';
  if (/முதலாமிடம்|முதலாம் இடம்|முதலிடம்/.test(fullText)) return 'முதலாம் இடச் சாதனை';

  const yearMatch = fullText.match(/\b(20\d{2})\b/);
  const yr = yearMatch ? ` ${yearMatch[1]}` : '';

  if (/g\.?c\.?e\.?\s*\(?o\/l\)?/i.test(fullText)) return `G.C.E. (O/L)${yr}`;
  if (/g\.?c\.?e\.?\s*\(?a\/l\)?/i.test(fullText)) return `G.C.E. (A/L)${yr}`;
  if (/க\.பொ\.த\s*\(?சா\/த\)?/.test(fullText)) return `க.பொ.த (சா/த)${yr}`;
  if (/க\.பொ\.த\s*\(?உ\/த\)?/.test(fullText)) return `க.பொ.த (உ/த)${yr}`;
  if (/scholarship/i.test(fullText)) return `GRADE 5 SCHOLARSHIP${yr}`;
  if (/புலமைப்பரிசில்/.test(fullText)) return `புலமைப்பரிசில்${yr}`;

  return null;
}

export function SmartCoverImage({
  src,
  alt,
  title,
  description,
  category,
  searchContext,
  sizes,
  priority,
  className = '',
  variant = 'card',
}: SmartCoverImageProps) {
  const { language } = useLanguage();
  const [imgError, setImgError] = useState(false);

  const cleanAlt = cleanTitle(alt) || 'P/Udappu Tamil Maha Vidyalayam';
  const trimmedSrc = src?.trim() || '';
  const hasRealPhoto = Boolean(trimmedSrc) && !imgError;

  if (hasRealPhoto) {
    return (
      <Image
        src={trimmedSrc}
        alt={cleanAlt}
        fill
        sizes={sizes}
        priority={priority}
        className={className}
        onError={() => setImgError(true)}
      />
    );
  }

  const { theme, labelTa, labelEn } = detectCoverTheme({
    title,
    description,
    category,
    searchContext,
  });

  const themeLabel = language === 'ta' ? labelTa : labelEn;
  const highlight = extractKeyHighlight(title, description, searchContext);
  const cleanedHeadline = cleanTitle(title);

  // Palette & Motif configuration per theme
  const themeStyles: Record<
    CoverTheme,
    {
      bgGradient: string;
      glowColor: string;
      borderTint: string;
      badgeBg: string;
      iconBg: string;
    }
  > = {
    academic: {
      bgGradient: 'bg-gradient-to-br from-[#28000A] via-[#5A0016] to-[#800020]',
      glowColor: 'bg-amber-400/20',
      borderTint: 'border-amber-400/30',
      badgeBg: 'bg-amber-400/15 text-amber-200 border-amber-400/40',
      iconBg: 'from-amber-300 via-yellow-400 to-amber-500 text-[#450012]',
    },
    sports: {
      bgGradient: 'bg-gradient-to-br from-[#04241B] via-[#0B4635] to-[#5A0016]',
      glowColor: 'bg-emerald-400/20',
      borderTint: 'border-amber-300/35',
      badgeBg: 'bg-emerald-400/15 text-amber-200 border-amber-300/40',
      iconBg: 'from-amber-300 via-yellow-400 to-amber-500 text-[#062E22]',
    },
    cultural: {
      bgGradient: 'bg-gradient-to-br from-[#381004] via-[#6B1D0A] to-[#92400E]',
      glowColor: 'bg-orange-400/25',
      borderTint: 'border-amber-300/35',
      badgeBg: 'bg-amber-500/20 text-amber-100 border-amber-300/45',
      iconBg: 'from-amber-200 via-amber-400 to-orange-400 text-[#431407]',
    },
    general: {
      bgGradient: 'bg-gradient-to-br from-[#2B000D] via-[#530016] to-[#780020]',
      glowColor: 'bg-amber-300/20',
      borderTint: 'border-amber-400/35',
      badgeBg: 'bg-white/10 text-amber-200 border-amber-400/40',
      iconBg: 'from-amber-300 via-yellow-400 to-amber-500 text-[#450012]',
    },
  };

  const style = themeStyles[theme];
  const isCompact = variant === 'compact';
  const isHero = variant === 'hero';

  const renderThemeIcon = (iconClass: string) => {
    switch (theme) {
      case 'academic':
        return <GraduationCap className={iconClass} />;
      case 'sports':
        return <Trophy className={iconClass} />;
      case 'cultural':
        return <Music className={iconClass} />;
      case 'general':
      default:
        return <Award className={iconClass} />;
    }
  };

  const renderSecondaryIcon = (iconClass: string) => {
    switch (theme) {
      case 'academic':
        return <BookOpen className={iconClass} />;
      case 'sports':
        return <Medal className={iconClass} />;
      case 'cultural':
        return <Sparkles className={iconClass} />;
      case 'general':
      default:
        return <Shield className={iconClass} />;
    }
  };

  return (
    <div
      role="img"
      aria-label={cleanAlt}
      className={`absolute inset-0 w-full h-full overflow-hidden select-none ${style.bgGradient}`}
    >
      {/* 1. Ambient Radial Spotlight Glow */}
      <div
        className={`absolute -top-12 -right-12 w-56 h-56 rounded-full blur-3xl pointer-events-none ${style.glowColor}`}
      />
      <div className="absolute -bottom-12 -left-12 w-52 h-52 rounded-full bg-amber-500/15 blur-3xl pointer-events-none" />

      {/* 2. Theme-Specific Geometric SVG Patterns */}
      {theme === 'academic' && (
        <svg
          className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
          viewBox="0 0 400 260"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern id="acad-grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path
                d="M 16 0 L 32 16 L 16 32 L 0 16 Z"
                fill="none"
                stroke="#FBBF24"
                strokeWidth="0.6"
                strokeOpacity="0.35"
              />
            </pattern>
          </defs>
          <rect width="400" height="260" fill="url(#acad-grid)" />
          {/* Stylized Laurel Arcs */}
          <path
            d="M 85 215 Q 50 130 100 50"
            fill="none"
            stroke="#FDE68A"
            strokeWidth="1.5"
            strokeDasharray="4 6"
            strokeOpacity="0.4"
          />
          <path
            d="M 315 215 Q 350 130 300 50"
            fill="none"
            stroke="#FDE68A"
            strokeWidth="1.5"
            strokeDasharray="4 6"
            strokeOpacity="0.4"
          />
        </svg>
      )}

      {theme === 'sports' && (
        <svg
          className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
          viewBox="0 0 400 260"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Athletics Stadium Track Curves */}
          <path d="M -30 220 Q 180 120 430 190" fill="none" stroke="#FBBF24" strokeWidth="1.5" strokeOpacity="0.45" />
          <path d="M -30 236 Q 180 136 430 206" fill="none" stroke="#FBBF24" strokeWidth="1.2" strokeOpacity="0.35" />
          <path d="M -30 252 Q 180 152 430 222" fill="none" stroke="#34D399" strokeWidth="1.2" strokeOpacity="0.35" />
          <circle cx="330" cy="60" r="68" fill="none" stroke="#FDE68A" strokeWidth="1" strokeDasharray="5 5" strokeOpacity="0.3" />
        </svg>
      )}

      {theme === 'cultural' && (
        <svg
          className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
          viewBox="0 0 400 260"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Traditional Lotus / Kolam Concentric Mandala */}
          <circle cx="200" cy="130" r="95" fill="none" stroke="#FDE047" strokeWidth="1" strokeDasharray="3 5" strokeOpacity="0.4" />
          <circle cx="200" cy="130" r="68" fill="none" stroke="#FBBF24" strokeWidth="1.2" strokeOpacity="0.35" />
          <polygon points="200,25 225,105 305,130 225,155 200,235 175,155 95,130 175,105" fill="none" stroke="#FDBA74" strokeWidth="1" strokeOpacity="0.3" />
        </svg>
      )}

      {theme === 'general' && (
        <svg
          className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
          viewBox="0 0 400 260"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Royal Heritage Crest Rays */}
          <circle cx="200" cy="130" r="105" fill="none" stroke="#FBBF24" strokeWidth="1" strokeDasharray="4 6" strokeOpacity="0.4" />
          <circle cx="200" cy="130" r="76" fill="none" stroke="#FDE68A" strokeWidth="0.9" strokeOpacity="0.3" />
          <line x1="0" y1="0" x2="400" y2="260" stroke="#FBBF24" strokeWidth="0.6" strokeOpacity="0.25" />
          <line x1="400" y1="0" x2="0" y2="260" stroke="#FBBF24" strokeWidth="0.6" strokeOpacity="0.25" />
        </svg>
      )}

      {/* 3. Subtle Background School Crest Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className={`relative ${
            isCompact ? 'w-32 h-32' : isHero ? 'w-64 h-64 sm:w-72 sm:h-72' : 'w-44 h-44'
          } opacity-[0.08]`}
        >
          <Image
            src="/logo.png"
            alt=""
            fill
            sizes="280px"
            className="object-contain"
          />
        </div>
      </div>

      {/* 4. Decorative Official Gold Border Frame (non-compact views) */}
      {!isCompact && (
        <div
          className={`absolute inset-2.5 sm:inset-3 rounded-2xl border ${style.borderTint} pointer-events-none`}
        >
          {/* Corner Accent Dots / L-Brackets */}
          <span className="absolute -top-0.5 -left-0.5 w-3 h-3 border-t-2 border-l-2 border-amber-400/70 rounded-tl-md" />
          <span className="absolute -top-0.5 -right-0.5 w-3 h-3 border-t-2 border-r-2 border-amber-400/70 rounded-tr-md" />
          <span className="absolute -bottom-0.5 -left-0.5 w-3 h-3 border-b-2 border-l-2 border-amber-400/70 rounded-bl-md" />
          <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 border-b-2 border-r-2 border-amber-400/70 rounded-br-md" />
        </div>
      )}

      {/* 5. Focal Poster Composition */}
      {isCompact ? (
        /* COMPACT MODE (Homepage Split-Card Horizontal Thumbnails) */
        <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-3 pt-7 pb-3 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="relative w-10 h-10 rounded-full bg-white/95 p-1 shadow-lg ring-2 ring-amber-400/80 shrink-0">
              <Image
                src="/logo.png"
                alt="School Crest"
                fill
                sizes="44px"
                className="object-contain p-0.5"
              />
            </div>
            <div
              className={`w-9 h-9 rounded-full bg-gradient-to-br ${style.iconBg} flex items-center justify-center shadow-lg ring-2 ring-white/30 shrink-0`}
            >
              {renderThemeIcon('w-4.5 h-4.5')}
            </div>
          </div>

          <span
            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide border backdrop-blur-xs max-w-full truncate ${style.badgeBg}`}
          >
            {themeLabel}
          </span>
        </div>
      ) : (
        /* CARD & HERO MODES (Official School Announcement Poster) */
        <div
          className={`relative z-10 w-full h-full flex flex-col items-center justify-center text-center ${
            isHero ? 'px-6 sm:px-12 py-6' : 'px-6 pt-11 pb-9'
          }`}
        >
          {/* Institutional Header Ribbon */}
          <div className="hidden sm:flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-amber-200/80 mb-2.5">
            <Star className="w-2.5 h-2.5 text-amber-400 fill-amber-400" />
            <span>
              {language === 'ta'
                ? 'பு/உடப்பு தமிழ் மகா வித்தியாலயம் • 1903'
                : 'P/UDAPPU TAMIL MAHA VIDYALAYAM • EST. 1903'}
            </span>
            <Star className="w-2.5 h-2.5 text-amber-400 fill-amber-400" />
          </div>

          {/* Official Crest + Theme Icon Centerpiece */}
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-3">
            {/* School Crest Medallion */}
            <div
              className={`relative ${
                isHero ? 'w-16 h-16 sm:w-20 sm:h-20' : 'w-12 h-12 sm:w-14 sm:h-14'
              } rounded-full bg-white/95 p-1.5 shadow-xl ring-2 ring-amber-400/90 shrink-0 group-hover:scale-105 transition-transform duration-300`}
            >
              <Image
                src="/logo.png"
                alt="P/Udappu Tamil Maha Vidyalayam Crest"
                fill
                sizes="80px"
                className="object-contain p-1"
              />
            </div>

            {/* Decorative Connector Divider */}
            <div className="h-8 w-px bg-gradient-to-b from-transparent via-amber-400/60 to-transparent" />

            {/* Theme Emblem Medallion */}
            <div
              className={`${
                isHero ? 'w-16 h-16 sm:w-20 sm:h-20' : 'w-12 h-12 sm:w-14 sm:h-14'
              } rounded-2xl bg-gradient-to-br ${style.iconBg} flex items-center justify-center shadow-xl ring-2 ring-amber-200/50 shrink-0 group-hover:scale-105 transition-transform duration-300`}
            >
              {renderThemeIcon(isHero ? 'w-8 h-8 sm:w-10 sm:h-10' : 'w-6 h-6 sm:w-7 sm:h-7')}
            </div>
          </div>

          {/* Highlight Stat Pill (e.g., "91% PASSES", "GOLD MEDAL HONOR", "G.C.E. (O/L) 2026") */}
          {highlight && (
            <div className="mb-2">
              <span
                className={`inline-flex items-center gap-1.5 ${
                  isHero ? 'px-4 py-1 text-xs sm:text-sm' : 'px-3 py-0.5 text-[11px]'
                } rounded-full bg-gradient-to-r from-amber-300 via-yellow-300 to-amber-400 text-[#450012] font-black uppercase tracking-wider shadow-lg`}
              >
                {renderSecondaryIcon('w-3.5 h-3.5 shrink-0')}
                <span>{highlight}</span>
              </span>
            </div>
          )}

          {/* Hero Banner Extra Title / Card Theme Pill */}
          {isHero && cleanedHeadline ? (
            <div className="max-w-2xl space-y-1.5">
              <p className="text-base sm:text-xl font-extrabold text-white drop-shadow-md leading-snug line-clamp-2">
                {cleanedHeadline}
              </p>
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-bold tracking-wider uppercase border ${style.badgeBg}`}
              >
                {themeLabel}
              </span>
            </div>
          ) : (
            <span
              className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase border backdrop-blur-xs shadow-sm ${style.badgeBg}`}
            >
              {renderSecondaryIcon('w-3 h-3 shrink-0 opacity-90')}
              <span>{themeLabel}</span>
            </span>
          )}

          {/* School Motto Footer (visible in hero & spacious cards) */}
          {isHero && (
            <p className="mt-3 text-[11px] font-semibold tracking-widest text-amber-200/75">
              {language === 'ta'
                ? 'ஓது • உணர் • ஒழுகு'
                : 'LEARN • REALIZE • PRACTICE'}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
