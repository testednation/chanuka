import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  SITE_LANGUAGES,
  SiteLangId,
  SiteLangMeta,
  SiteTranslations,
  TRANSLATIONS,
} from './translations';

const STORAGE_LANG_KEY = 'ohr-chanukah-site-lang';

function readStoredLanguage(): SiteLangId {
  try {
    const saved = localStorage.getItem(STORAGE_LANG_KEY) as SiteLangId | null;
    if (saved && saved in SITE_LANGUAGES) return saved;
  } catch {
    // Ignore storage errors
  }
  return 'en';
}

interface LanguageContextValue {
  lang: SiteLangId;
  langMeta: SiteLangMeta;
  t: SiteTranslations;
  setLang: (next: SiteLangId) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<SiteLangId>(() => readStoredLanguage());
  const langMeta = SITE_LANGUAGES[lang];
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = langMeta.dir;
    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang, langMeta.dir]);

  return (
    <LanguageContext.Provider value={{ lang, langMeta, t, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
