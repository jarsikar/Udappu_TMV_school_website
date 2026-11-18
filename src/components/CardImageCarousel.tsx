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
  intervalMs = 3000,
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
  const [isPaused, setIsPaused] = useState(false);
  const [singleImgError, setSingleImgError] = useState(false);

  // If valid images count changes and currentIndex is out of bounds, reset
  useEffect(() => {
    if (currentIndex >= count) {
      setCurrentIndex(0);
    }
  }, [count, currentIndex]);

  // Auto-advance every 3000ms when not paused and having at least 2 images
  useEffect(() => {
    if (isPaused || count < 2) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % count);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [isPaused, count, intervalMs]);

  const handlePrev = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setCurrentIndex((prev) => (prev - 1 + count) % count);
    },
    [count]
  );

  const handleNext = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setCurrentIndex((prev) => (prev + 1) % count);
    },
    [count]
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

  // 2+ photos: Auto-cycling photo slideshow with 1000ms smooth crossfade & subtle scale dissolve
  return (
    <div
      className={className}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Crossfading image stack with smooth 1s duration & subtle scale dissolve */}
      {validImages.map((src, idx) => {
        const isActive = idx === currentIndex;
        return (
          <div
            key={`${src}-${idx}`}
            className={`absolute inset-0 w-full h-full transition-all duration-1000 ease-in-out ${
              isActive
                ? 'opacity-100 scale-100 z-10'
                : 'opacity-0 scale-[1.03] z-0 pointer-events-none'
            }`}
          >
            <Image
              src={src}
              alt={`${alt} (${idx + 1}/${count})`}
              fill
              sizes={sizes}
              className={imageClassName}
              priority={idx === 0}
            />
          </div>
        );
      })}

      {/* Subtle photo counter pill (1 / N) */}
      <div
        className={`absolute ${counterPositionClass} z-20 bg-black/55 text-white text-[11px] font-medium px-2 py-0.5 rounded-full backdrop-blur-sm pointer-events-none flex items-center gap-1 shadow-sm border border-white/20 select-none`}
      >
        <span>{currentIndex + 1}</span>
        <span className="opacity-60">/</span>
        <span>{count}</span>
      </div>

      {/* Sleek manual navigation arrows */}
      <div className="absolute inset-x-2 top-1/2 -translate-y-1/2 z-20 flex items-center justify-between pointer-events-none">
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

      {/* Children: overlays, titles, category badges */}
      {children}
    </div>
  );
}

export default CardImageCarousel;
