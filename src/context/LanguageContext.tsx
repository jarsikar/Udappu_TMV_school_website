'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { translations, Language, TranslationKey } from '@/data/translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: TranslationKey) => string;
  getLocalized: <T extends object>(item: T, fieldPrefix: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = 'udappu_school_lang';

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Default to Tamil as primary language
  const [language, setLanguageState] = useState<Language>('ta');

  useEffect(() => {
    try {
      const savedLang = (localStorage.getItem(STORAGE_KEY) || localStorage.getItem('arivoli_school_lang')) as Language | null;
      if (savedLang === 'ta' || savedLang === 'en') {
        setLanguageState(savedLang);
      }
    } catch {
      // localStorage might be unavailable in restricted environments
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  };

  const toggleLanguage = () => {
    const nextLang: Language = language === 'ta' ? 'en' : 'ta';
    setLanguage(nextLang);
  };

  const t = (key: TranslationKey): string => {
    const langDict = translations[language];
    if (langDict && key in langDict) {
      return langDict[key];
    }
    // Fallback to English
    const fallbackDict = translations.en;
    if (fallbackDict && key in fallbackDict) {
      return fallbackDict[key];
    }
    return key;
  };

  /**
   * Smart bilingual fallback helper:
   * Returns field_ta or field_en based on current language.
   * If the preferred language is blank or missing, automatically falls back to the alternate language.
   */
  const getLocalized = <T extends object>(item: T, fieldPrefix: string): string => {
    if (!item) return '';
    const obj = item as Record<string, unknown>;
    const primaryKey = `${fieldPrefix}_${language}`;
    const fallbackLang = language === 'ta' ? 'en' : 'ta';
    const fallbackKey = `${fieldPrefix}_${fallbackLang}`;

    const primaryVal = obj[primaryKey];
    if (typeof primaryVal === 'string' && primaryVal.trim() !== '') {
      return primaryVal;
    }

    const fallbackVal = obj[fallbackKey];
    if (typeof fallbackVal === 'string' && fallbackVal.trim() !== '') {
      return fallbackVal;
    }

    const directVal = obj[fieldPrefix];
    if (typeof directVal === 'string' && directVal.trim() !== '') {
      return directVal;
    }

    return '';
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t,
        getLocalized,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
