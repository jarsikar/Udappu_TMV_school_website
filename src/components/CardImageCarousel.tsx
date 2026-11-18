'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface CardImageCarouselProps {
  images?: string[];
  alt: string;
  fallback?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  intervalMs?: number;
  counterPosition?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
}

export function CardImageCarousel({
  images,
  alt,
  fallback,
  children,
  className = 'relative overflow-hidden',
  imageClassName = 'object-cover',
  sizes = '(max-width: 768px) 100vw, 50vw',
  intervalMs = 4000,
  counterPosition = 'top-right',
}: CardImageCarouselProps) {
  // Filter out any empty/whitespace or non-string entries
  const validImages = Array.isArray(images)
    ? images.filter(
        (src): src is string =>
          Boolean(src && typeof src === 'string' && src.trim() !== '')
      )
    : [];

  const count = validImages.length;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [singleImgError, setSingleImgError] = useState(false);

  // If valid images count changes and currentIndex is out of bounds, reset
  useEffect(() => {
    if (currentIndex >= count && count > 0) {
      setCurrentIndex(0);
      setPrevIndex(null);
    }
  }, [count, currentIndex]);

  const goToSlide = useCallback(
    (nextIdx: number) => {
      setCurrentIndex((current) => {
        if (current === nextIdx) return current;
        setPrevIndex(current);
        return nextIdx;
      });
    },
    []
  );

  // Auto-advance every 4000ms (3s hold + 1s dissolve) when not paused and having at least 2 images
  useEffect(() => {
    if (isPaused || count < 2) return;

    const timer = setInterval(() => {
      setCurrentIndex((current) => {
        const next = (current + 1) % count;
        setPrevIndex(current);
        return next;
      });
    }, intervalMs);

    return () => clearInterval(timer);
  }, [isPaused, count, intervalMs]);

  // Keep the outgoing image completely solid underneath for the full 1000ms dissolve duration
  useEffect(() => {
    if (prevIndex === null || prevIndex === currentIndex) return;

    const timer = setTimeout(() => {
      setPrevIndex(null);
    }, 1000);

    return () => clearTimeout(timer);
  }, [currentIndex, prevIndex]);

  const handlePrev = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      goToSlide((currentIndex - 1 + count) % count);
    },
    [count, currentIndex, goToSlide]
  );

  const handleNext = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      goToSlide((currentIndex + 1) % count);
    },
    [count, currentIndex, goToSlide]
  );

  // 0 photos: Render fallback graphic + children
  if (count === 0) {
    if (!fallback && !children) return null;
    return (
      <div className={className}>
        {fallback}
        {children}
      </div>
    );
  }

  // 1 photo: Render single static photo + children (no arrows or timer)
  if (count === 1) {
    if (singleImgError && fallback) {
      return (
        <div className={className}>
          {fallback}
          {children}
        </div>
      );
    }

    return (
      <div className={className}>
        <Image
          src={validImages[0]}
          alt={alt}
          fill
          sizes={sizes}
          className={imageClassName}
          loading="eager"
          decoding="async"
          onError={() => setSingleImgError(true)}
        />
        {children}
      </div>
    );
  }

  const counterPositionClass =
    counterPosition === 'bottom-right'
      ? 'bottom-3 right-3'
      : counterPosition === 'top-left'
      ? 'top-3 left-3'
      : counterPosition === 'bottom-left'
      ? 'bottom-3 left-3'
      : 'top-3 right-3';

  // 2+ photos: Layered Crossfade Dissolve (Incoming image fades in at z-20 over solid outgoing image at z-10)
  return (
    <div
      className={className}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Stack of crossfading images with zero background bleed */}
      {validImages.map((src, idx) => {
        const isCurrent = idx === currentIndex;
        const isPrev =
          prevIndex !== null && idx === prevIndex && prevIndex !== currentIndex;

        let layerClass = 'opacity-0 z-0 pointer-events-none';
        if (isCurrent) {
          layerClass =
            'opacity-100 z-20 transition-opacity duration-1000 ease-in-out';
        } else if (isPrev) {
          layerClass = 'opacity-100 z-10';
        }

        return (
          <div
            key={`${src}-${idx}`}
            className={`absolute inset-0 w-full h-full ${layerClass}`}
          >
            <Image
              src={src}
              alt={`${alt} (${idx + 1}/${count})`}
              fill
              sizes={sizes}
              className={imageClassName}
              loading="eager"
              decoding="async"
              priority={idx === 0 || isCurrent}
            />
          </div>
        );
      })}

      {/* Subtle photo counter pill (1 / N) at z-30 */}
      <div
        className={`absolute ${counterPositionClass} z-30 bg-black/55 text-white text-[11px] font-medium px-2.5 py-0.5 rounded-full backdrop-blur-sm pointer-events-none flex items-center gap-1 shadow-sm border border-white/20 select-none`}
      >
        <span>{currentIndex + 1}</span>
        <span className="opacity-60">/</span>
        <span>{count}</span>
      </div>

      {/* Sleek manual navigation arrows at z-30 */}
      <div className="absolute inset-x-2 top-1/2 -translate-y-1/2 z-30 flex items-center justify-between pointer-events-none">
        <button
          type="button"
          onClick={handlePrev}
          onMouseDown={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
          onTouchStart={(e) => {
            e.stopPropagation();
          }}
          aria-label="Previous photo"
          className="w-7 h-7 rounded-full bg-black/55 hover:bg-black/80 text-white backdrop-blur-sm border border-white/25 flex items-center justify-center pointer-events-auto transition-transform active:scale-95 shadow-md focus:outline-hidden cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
        </button>
        <button
          type="button"
          onClick={handleNext}
          onMouseDown={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
          onTouchStart={(e) => {
            e.stopPropagation();
          }}
          aria-label="Next photo"
          className="w-7 h-7 rounded-full bg-black/55 hover:bg-black/80 text-white backdrop-blur-sm border border-white/25 flex items-center justify-center pointer-events-auto transition-transform active:scale-95 shadow-md focus:outline-hidden cursor-pointer"
        >
          <ChevronRight className="w-4 h-4 stroke-[2.5]" />
        </button>
      </div>

      {/* Children: overlays, titles, category badges (at z-30) */}
      {children}
    </div>
  );
}

export default CardImageCarousel;
