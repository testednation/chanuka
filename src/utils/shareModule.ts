import { CHAPTER_LIST, ChapterId } from '../data/siteNavigation';
import type { SiteLangId } from '../i18n/translations';

export interface ShareTarget {
  chapter: ChapterId;
  /** Optional sub-module or tab (e.g. 'zmanim', 'halacha', 'night-mode', 'read-along', 'greeting', 'dreidel', 'story', 'trivia') */
  sub?: string;
  /** Optional specific music track id to open directly inside the Music Player */
  track?: string;
  /** Optional Chanukah day 1–8 for Daily Inspiration */
  day?: number;
  /** Optional Chanukah night 1–8 for Menorah / Night Mode */
  night?: number;
  /** Optional recipe id for Chanukah Kitchen */
  recipe?: string;
  /** Optional site language (e.g. 'ru', 'he', 'fr', 'es') so shared links preserve the language */
  lang?: SiteLangId;
  /** Optional DOM element id to scroll into view after opening the chapter */
  anchor?: string;
}

const VALID_CHAPTERS = new Set<ChapterId>([
  'home',
  ...CHAPTER_LIST.map((c) => c.id),
]);

const VALID_LANGS = new Set<SiteLangId>(['en', 'he', 'fr', 'es', 'ru']);

const ANCHOR_TO_TARGET: Record<string, ShareTarget> = {
  top: { chapter: 'home' },
  'candle-guide': { chapter: 'menorah', anchor: 'candle-guide' },
  'zmanim-widget': { chapter: 'menorah', sub: 'zmanim', anchor: 'zmanim-widget' },
  'halachic-quick-check': { chapter: 'menorah', sub: 'halacha', anchor: 'halachic-quick-check' },
  'blessings-guide': { chapter: 'siddur', anchor: 'blessings-guide' },
  'blessing-card-studio': { chapter: 'card', anchor: 'blessing-card-studio' },
  'chabad-music': { chapter: 'music', anchor: 'chabad-music' },
  'daily-inspiration': { chapter: 'daily', anchor: 'daily-inspiration' },
  'family-table': { chapter: 'family', anchor: 'family-table' },
  'chanukah-kitchen': { chapter: 'kitchen', anchor: 'chanukah-kitchen' },
  'kids-coloring': { chapter: 'coloring', anchor: 'kids-coloring' },
  contact: { chapter: 'contact', anchor: 'contact' },
};

export interface ShareCopy {
  share: string;
  shareSection: string;
  copied: string;
  copyLinkTo: (label: string) => string;
  shareSheetTitle: (label: string) => string;
}

export const SHARE_COPY: Record<SiteLangId, ShareCopy> = {
  en: {
    share: 'Share',
    shareSection: 'Share section',
    copied: 'Link copied',
    copyLinkTo: (label) => `Copy direct link to ${label}`,
    shareSheetTitle: (label) => `Ohr Chanukah — ${label}`,
  },
  he: {
    share: 'שיתוף',
    shareSection: 'שתף מדור',
    copied: 'הקישור הועתק',
    copyLinkTo: (label) => `העתקת קישור ישיר אל ${label}`,
    shareSheetTitle: (label) => `אור חנוכה — ${label}`,
  },
  fr: {
    share: 'Partager',
    shareSection: 'Partager la section',
    copied: 'Lien copié',
    copyLinkTo: (label) => `Copier le lien direct vers ${label}`,
    shareSheetTitle: (label) => `Ohr Chanukah — ${label}`,
  },
  es: {
    share: 'Compartir',
    shareSection: 'Compartir sección',
    copied: 'Enlace copiado',
    copyLinkTo: (label) => `Copiar enlace directo a ${label}`,
    shareSheetTitle: (label) => `Ohr Chanukah — ${label}`,
  },
  ru: {
    share: 'Поделиться',
    shareSection: 'Поделиться разделом',
    copied: 'Ссылка скопирована',
    copyLinkTo: (label) => `Скопировать прямую ссылку: ${label}`,
    shareSheetTitle: (label) => `Ohr Chanukah — ${label}`,
  },
};

export function buildModuleShareUrl(target: ShareTarget): string {
  if (typeof window === 'undefined') return '';
  const url = new URL(window.location.origin + window.location.pathname);

  url.searchParams.set('section', target.chapter);
  if (target.sub) {
    url.searchParams.set('sub', target.sub);
  }
  if (target.track) {
    url.searchParams.set('track', target.track);
  }
  if (typeof target.day === 'number' && target.day >= 1 && target.day <= 8) {
    url.searchParams.set('day', String(target.day));
  }
  if (typeof target.night === 'number' && target.night >= 1 && target.night <= 8) {
    url.searchParams.set('night', String(target.night));
  }
  if (target.recipe) {
    url.searchParams.set('recipe', target.recipe);
  }
  if (target.lang && target.lang !== 'en') {
    url.searchParams.set('lang', target.lang);
  }
  if (target.anchor) {
    url.hash = target.anchor;
  }

  return url.toString();
}

export function parseShareTargetFromUrl(loc?: Location): ShareTarget | null {
  const locationObj = loc ?? (typeof window !== 'undefined' ? window.location : null);
  if (!locationObj) return null;

  const params = new URLSearchParams(locationObj.search);
  const rawSection = params.get('section')?.trim().toLowerCase() as ChapterId | undefined;
  const rawSub = params.get('sub')?.trim().toLowerCase() || undefined;
  const rawTrack = params.get('track')?.trim() || undefined;
  const rawRecipe = params.get('recipe')?.trim().toLowerCase() || undefined;
  const rawLang = params.get('lang')?.trim().toLowerCase() as SiteLangId | undefined;
  const lang = rawLang && VALID_LANGS.has(rawLang) ? rawLang : undefined;
  const rawDay = params.get('day');
  const rawNight = params.get('night');
  const hash = locationObj.hash ? locationObj.hash.replace(/^#/, '').trim() : '';

  const parsedDay = rawDay ? Number.parseInt(rawDay, 10) : NaN;
  const day = Number.isInteger(parsedDay) && parsedDay >= 1 && parsedDay <= 8 ? parsedDay : undefined;

  const parsedNight = rawNight ? Number.parseInt(rawNight, 10) : NaN;
  const night =
    Number.isInteger(parsedNight) && parsedNight >= 1 && parsedNight <= 8
      ? parsedNight
      : undefined;

  if (rawSection && VALID_CHAPTERS.has(rawSection)) {
    const inferredAnchor =
      hash ||
      (rawSub === 'zmanim'
        ? 'zmanim-widget'
        : rawSub === 'halacha'
        ? 'halachic-quick-check'
        : undefined);
    return {
      chapter: rawSection,
      sub: rawSub,
      track: rawTrack,
      day,
      night,
      recipe: rawRecipe,
      lang,
      anchor: inferredAnchor,
    };
  }

  if (hash && ANCHOR_TO_TARGET[hash]) {
    const base = ANCHOR_TO_TARGET[hash];
    return {
      ...base,
      sub: rawSub ?? base.sub,
      track: rawTrack,
      day,
      night,
      recipe: rawRecipe,
      lang,
    };
  }

  // Fallback if only ?track=, ?day=, or ?recipe= was supplied
  if (rawTrack) {
    return { chapter: 'music', track: rawTrack, sub: rawSub, lang, anchor: 'chabad-music' };
  }
  if (day) {
    return { chapter: 'daily', day, lang };
  }
  if (rawRecipe) {
    return { chapter: 'kitchen', recipe: rawRecipe, lang };
  }

  return null;
}

export function syncBrowserUrlToTarget(target: ShareTarget): void {
  if (typeof window === 'undefined' || !window.history?.replaceState) return;
  try {
    const nextUrl = buildModuleShareUrl(target);
    if (nextUrl && nextUrl !== window.location.href) {
      window.history.replaceState(null, '', nextUrl);
    }
  } catch {
    // Ignore history API errors in restricted sandbox contexts
  }
}

async function copyTextFallback(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to execCommand copy
    }
  }

  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    ta.style.pointerEvents = 'none';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export async function shareOrCopyModule(
  target: ShareTarget,
  title: string,
  text?: string
): Promise<'shared' | 'copied' | 'failed'> {
  const url = buildModuleShareUrl(target);
  if (!url) return 'failed';

  // Use native Web Share sheet on touch/mobile devices when available; fall back to instant clipboard copy
  const isTouchDevice =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(pointer: coarse)').matches;

  if (isTouchDevice && typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title,
        text: text ?? title,
        url,
      });
      return 'shared';
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return 'failed';
      }
      // If share API is blocked (e.g., iframe permission policy), fall back to clipboard copy
    }
  }

  const copied = await copyTextFallback(url);
  return copied ? 'copied' : 'failed';
}
