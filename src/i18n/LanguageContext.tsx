import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  SITE_LANGUAGES,
  SiteLangId,
  SiteLangMeta,
  SiteTranslations,
  TRANSLATIONS,
} from './translations';

const STORAGE_LANG_KEY = 'ohr-chanukah-site-lang';

function readUrlLanguage(): SiteLangId | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = new URLSearchParams(window.location.search).get('lang')?.trim().toLowerCase();
    if (raw && raw in SITE_LANGUAGES) return raw as SiteLangId;
  } catch {
    // Ignore URL parsing errors
  }
  return null;
}

function readStoredLanguage(): SiteLangId {
  const fromUrl = readUrlLanguage();
  if (fromUrl) return fromUrl;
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
  const [lang, setLangState] = useState<SiteLangId>(() => readStoredLanguage());
  const langMeta = SITE_LANGUAGES[lang];
  const t = TRANSLATIONS[lang];

  const setLang = (next: SiteLangId) => {
    setLangState(next);
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      try {
        const url = new URL(window.location.href);
        if (next === 'en') {
          url.searchParams.delete('lang');
        } else {
          url.searchParams.set('lang', next);
        }
        window.history.replaceState(null, '', url.toString());
      } catch {
        // Ignore restricted history contexts
      }
    }
  };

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

  useEffect(() => {
    const syncFromUrl = () => {
      const fromUrl = readUrlLanguage();
      if (fromUrl) {
        setLangState(fromUrl);
      }
    };
    window.addEventListener('popstate', syncFromUrl);
    window.addEventListener('hashchange', syncFromUrl);
    return () => {
      window.removeEventListener('popstate', syncFromUrl);
      window.removeEventListener('hashchange', syncFromUrl);
    };
  }, []);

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
