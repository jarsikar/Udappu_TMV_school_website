'use client';

import React from 'react';
import { Images, ExternalLink } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface ViewMorePhotosButtonProps {
  url?: string;
  className?: string;
  size?: 'sm' | 'md';
}

export function ViewMorePhotosButton({
  url,
  className = '',
  size = 'md',
}: ViewMorePhotosButtonProps) {
  const { language } = useLanguage();

  if (!url || typeof url !== 'string' || url.trim() === '' || url.trim() === '#') {
    return null;
  }

  const label =
    language === 'ta' ? 'மேலதிக படங்களைப் பார்க்க' : 'View More Photos';

  const sizeClasses =
    size === 'sm'
      ? 'px-3 py-1.5 text-xs gap-1.5'
      : 'px-4 py-2 text-xs sm:text-sm gap-2';

  return (
    <a
      href={url.trim()}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center font-bold rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-xs hover:shadow-md transition-all cursor-pointer ${sizeClasses} ${className}`}
    >
      <Images className={size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} />
      <span>{label}</span>
      <ExternalLink
        className={size === 'sm' ? 'w-3 h-3 opacity-70' : 'w-3.5 h-3.5 opacity-70'}
      />
    </a>
  );
}
