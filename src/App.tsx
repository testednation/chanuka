import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Music,
  ArrowRight,
  ArrowLeft,
  Flame,
  BookOpen,
  Palette,
  Download,
  SlidersHorizontal,
  List,
  ScrollText,
  Printer,
  Sparkles,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  X,
} from 'lucide-react';
import { playCandleChime } from './audio/candleChime';
import {
  FONT_SCALES,
  FontScaleId,
  HEBREW_FONTS,
  HebrewFontId,
  SITE_FONTS,
  SITE_IMAGES,
  SiteFontId,
} from './data/chanukahData';
import {
  BEGINNER_CHAPTER_IDS,
  CHAPTER_LIST,
  ChapterId,
  ExperienceMode,
  LayoutMode,
  SITE_THEMES,
  SiteThemeId,
  getNavigationCopy,
} from './data/siteNavigation';
import { SafeImage } from './components/SafeImage';
import { InteractiveMenorah } from './components/InteractiveMenorah';
import {
  ChabadMusicPlayer,
  type MiniPlayerController,
  type MiniPlayerState,
} from './components/ChabadMusicPlayer';
import { DailyInspiration } from './components/DailyInspiration';
import { ColoringStudio } from './components/ColoringStudio';
import { ContactFeedback } from './components/ContactFeedback';
import { FamilyTableHub, FamilyTabId } from './components/FamilyTableHub';
import { ChanukahKitchen } from './components/ChanukahKitchen';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';
import { ShareModuleButton } from './components/ShareModuleButton';
import { StyleMenu } from './components/StyleMenu';
import { TableOfContentsDrawer } from './components/TableOfContentsDrawer';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { TonightLightingBanner } from './components/TonightLightingBanner';
import { PocketBlessingPrintView } from './components/PocketBlessingPrintView';
import {
  ChanukahSchedulePrintView,
  getSchedulePrintButtonLabel,
  triggerPrintChanukahSchedule,
} from './components/ChanukahSchedulePrintView';
import {
  NOTIF_PREFS_EVENT,
  OPEN_CHANUKAH_DAY_EVENT,
  checkAndDispatchDueNotification,
} from './utils/dailyNotifications';
import {
  ShareTarget,
  parseShareTargetFromUrl,
  syncBrowserUrlToTarget,
} from './utils/shareModule';
import { useLanguage } from './i18n/LanguageContext';

const STORAGE_SITE_FONT = 'ohr-chanukah-site-font';
const STORAGE_HEBREW_FONT = 'ohr-chanukah-hebrew-font';
const STORAGE_FONT_SCALE = 'ohr-chanukah-font-scale';
const STORAGE_THEME = 'ohr-chanukah-theme';
const STORAGE_LAYOUT_MODE = 'ohr-chanukah-layout-mode';
const STORAGE_EXPERIENCE_MODE = 'ohr-chanukah-experience-mode';

function readStoredSiteFont(): SiteFontId {
  try {
    const val = localStorage.getItem(STORAGE_SITE_FONT) as SiteFontId | null;
    if (val && val in SITE_FONTS) return val;
  } catch {
    // Ignore storage access restrictions
  }
  return 'editorial';
}

function readStoredHebrewFont(): HebrewFontId {
  try {
    const val = localStorage.getItem(STORAGE_HEBREW_FONT) as HebrewFontId | null;
    if (val && val in HEBREW_FONTS) return val;
  } catch {
    // Ignore storage access restrictions
  }
  return 'frank';
}

function readStoredFontScale(): FontScaleId {
  try {
    const val = localStorage.getItem(STORAGE_FONT_SCALE) as FontScaleId | null;
    if (val && val in FONT_SCALES) return val;
  } catch {
    // Ignore storage access restrictions
  }
  return 'standard';
}

function readStoredTheme(): SiteThemeId {
  try {
    const val = localStorage.getItem(STORAGE_THEME) as SiteThemeId | null;
    if (val && val in SITE_THEMES) return val;
  } catch {
    // Ignore storage access restrictions
  }
  return 'parchment';
}

function readStoredLayoutMode(): LayoutMode {
  try {
    const val = localStorage.getItem(STORAGE_LAYOUT_MODE) as LayoutMode | null;
    if (val === 'focused' || val === 'scroll') return val;
  } catch {
    // Ignore storage access restrictions
  }
  return 'focused';
}

function readStoredExperienceMode(): ExperienceMode {
  try {
    const val = localStorage.getItem(STORAGE_EXPERIENCE_MODE) as ExperienceMode | null;
    if (val === 'beginner' || val === 'advanced') return val;
  } catch {
    // Ignore storage access restrictions
  }
  return 'beginner';
}

function isAdvancedOnlyChapter(chapter: ChapterId): boolean {
  return chapter !== 'home' && !BEGINNER_CHAPTER_IDS.includes(chapter);
}

export default function App() {
  const { t, lang, langMeta } = useLanguage();
  const navCopy = getNavigationCopy(lang);

  // Parse initial deep-link URL (?section=...&sub=...&track=...&day=...&night=...&recipe=...&lang=...#anchor)
  const initialDeepLinkRef = useRef<ShareTarget | null | undefined>(undefined);
  if (initialDeepLinkRef.current === undefined) {
    initialDeepLinkRef.current = parseShareTargetFromUrl();
  }
  const initialTarget = initialDeepLinkRef.current;

  const [requestedMusicTrackId, setRequestedMusicTrackId] = useState<string | null>(
    () => initialTarget?.track ?? null
  );

  // Experience level: Simple (Beginner) default vs Advanced (Expert)
  const [experienceMode, setExperienceMode] = useState<ExperienceMode>(() => {
    if (initialTarget && isAdvancedOnlyChapter(initialTarget.chapter)) {
      return 'advanced';
    }
    return readStoredExperienceMode();
  });

  // Navigation: Focused chapter mode (simple & uncluttered default) or All on One Page
  const [layoutMode, setLayoutMode] = useState<LayoutMode>(() => readStoredLayoutMode());
  const [activeChapter, setActiveChapter] = useState<ChapterId>(
    () => initialTarget?.chapter ?? 'music'
  );
  const [scrollActiveChapter, setScrollActiveChapter] = useState<ChapterId>(
    () => initialTarget?.chapter ?? 'music'
  );
  const [tocOpen, setTocOpen] = useState<boolean>(false);
  const [requestedDailyDay, setRequestedDailyDay] = useState<number | null>(
    () => initialTarget?.day ?? null
  );
  const [requestedSub, setRequestedSub] = useState<string | null>(
    () => initialTarget?.sub ?? null
  );
  const [requestedNight, setRequestedNight] = useState<number | null>(
    () => initialTarget?.night ?? null
  );
  const [requestedFamilyTab, setRequestedFamilyTab] = useState<FamilyTabId | null>(() => {
    const s = initialTarget?.sub;
    return s === 'dreidel' || s === 'story' || s === 'trivia' ? s : null;
  });
  const [requestedRecipeId, setRequestedRecipeId] = useState<string | null>(
    () => initialTarget?.recipe ?? null
  );
  const [pendingScrollAnchor, setPendingScrollAnchor] = useState<string | null>(() => {
    if (!initialTarget) return null;
    if (initialTarget.anchor) return initialTarget.anchor;
    if (initialTarget.chapter !== 'home') {
      return CHAPTER_LIST.find((c) => c.id === initialTarget.chapter)?.anchorId ?? null;
    }
    return null;
  });

  // Unified Style Menu: Theme, Typography, Hebrew Script & Reading Size with live hover preview
  const [theme, setTheme] = useState<SiteThemeId>(() => readStoredTheme());
  const [previewTheme, setPreviewTheme] = useState<SiteThemeId | null>(null);
  const [siteFont, setSiteFont] = useState<SiteFontId>(() => readStoredSiteFont());
  const [previewSiteFont, setPreviewSiteFont] = useState<SiteFontId | null>(null);
  const [hebrewFont, setHebrewFont] = useState<HebrewFontId>(() => readStoredHebrewFont());
  const [previewHebrewFont, setPreviewHebrewFont] = useState<HebrewFontId | null>(null);
  const [fontScale, setFontScale] = useState<FontScaleId>(() => readStoredFontScale());
  const [previewFontScale, setPreviewFontScale] = useState<FontScaleId | null>(null);
  const [styleMenuOpen, setStyleMenuOpen] = useState<boolean>(false);

  // Persistent Mini-Player state & controller bridge (keeps music playing across chapters)
  const [miniPlayer, setMiniPlayer] = useState<MiniPlayerState>({
    hasStarted: false,
    isPlaying: false,
    trackTitle: '',
    trackArtist: '',
    sleepRemainingSec: null,
  });
  const miniPlayerControllerRef = useRef<MiniPlayerController | null>(null);

  const effectiveTheme = SITE_THEMES[previewTheme ?? theme];
  const effectiveSiteFont = SITE_FONTS[previewSiteFont ?? siteFont];
  const effectiveHebrewFont = HEBREW_FONTS[previewHebrewFont ?? hebrewFont];
  const effectiveFontScale = FONT_SCALES[previewFontScale ?? fontScale];

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--font-serif', effectiveSiteFont.displayFamily);
    root.style.setProperty('--font-sans', effectiveSiteFont.bodyFamily);
    root.style.setProperty('--active-hebrew-font', effectiveHebrewFont.cssFamily);
    root.style.setProperty('--theme-bg', effectiveTheme.bgCanvas);
    root.style.setProperty('--theme-surface', effectiveTheme.bgSurface);
    root.style.setProperty('--theme-header', effectiveTheme.bgHeader);
    root.style.setProperty('--theme-border', effectiveTheme.border);
    root.style.setProperty('--theme-accent', effectiveTheme.accent);
    root.style.setProperty('--theme-accent-hover', effectiveTheme.accentHover);
    root.style.setProperty('--theme-secondary', effectiveTheme.secondary);
    root.style.fontSize = `${effectiveFontScale.percent}%`;
  }, [effectiveSiteFont, effectiveHebrewFont, effectiveFontScale, effectiveTheme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_EXPERIENCE_MODE, experienceMode);
      localStorage.setItem(STORAGE_THEME, theme);
      localStorage.setItem(STORAGE_LAYOUT_MODE, layoutMode);
      localStorage.setItem(STORAGE_SITE_FONT, siteFont);
      localStorage.setItem(STORAGE_HEBREW_FONT, hebrewFont);
      localStorage.setItem(STORAGE_FONT_SCALE, fontScale);
    } catch {
      // Ignore storage access restrictions
    }
  }, [experienceMode, theme, layoutMode, siteFont, hebrewFont, fontScale]);

  const handleResetStyle = useCallback(() => {
    setTheme('parchment');
    setPreviewTheme(null);
    setLayoutMode('focused');
    setSiteFont('editorial');
    setHebrewFont('frank');
    setFontScale('standard');
    setPreviewSiteFont(null);
    setPreviewHebrewFont(null);
    setPreviewFontScale(null);
  }, []);

  const isBeginner = experienceMode === 'beginner';
  const effectiveLayoutMode: LayoutMode = isBeginner ? 'focused' : layoutMode;

  // Track visible section only when in continuous scroll mode
  useEffect(() => {
    if (effectiveLayoutMode !== 'scroll') return;

    const anchorMap: Array<{ id: string; chapter: ChapterId }> = [
      { id: 'top', chapter: 'home' },
      { id: 'candle-guide', chapter: 'menorah' },
      { id: 'blessings-guide', chapter: 'siddur' },
      { id: 'blessing-card-studio', chapter: 'card' },
      { id: 'chabad-music', chapter: 'music' },
      { id: 'daily-inspiration', chapter: 'daily' },
      { id: 'family-table', chapter: 'family' },
      { id: 'chanukah-kitchen', chapter: 'kitchen' },
      { id: 'kids-coloring', chapter: 'coloring' },
      { id: 'contact', chapter: 'contact' },
    ];

    const elements = anchorMap
      .map((entry) => ({
        el: document.getElementById(entry.id),
        chapter: entry.chapter,
      }))
      .filter((entry): entry is { el: HTMLElement; chapter: ChapterId } => Boolean(entry.el));

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const chapterById = new Map(elements.map((item) => [item.el.id, item.chapter]));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const topId = visible[0]?.target.id;
        if (topId && chapterById.has(topId)) {
          setScrollActiveChapter(chapterById.get(topId)!);
        }
      },
      { rootMargin: '-18% 0px -55% 0px', threshold: [0.05, 0.2, 0.4] }
    );

    elements.forEach((item) => observer.observe(item.el));
    return () => observer.disconnect();
  }, [effectiveLayoutMode]);

  const handlePlayChime = useCallback((step: number) => {
    playCandleChime(step);
  }, []);

  const applyDeepLinkTarget = useCallback((target: ShareTarget) => {
    if (isAdvancedOnlyChapter(target.chapter)) {
      setExperienceMode('advanced');
    }
    setActiveChapter(target.chapter);
    setScrollActiveChapter(target.chapter);
    if (target.day) setRequestedDailyDay(target.day);
    if (target.night) setRequestedNight(target.night);
    if (target.sub) {
      setRequestedSub(target.sub);
      if (target.sub === 'dreidel' || target.sub === 'story' || target.sub === 'trivia') {
        setRequestedFamilyTab(target.sub);
      }
    }
    if (target.track) setRequestedMusicTrackId(target.track);
    if (target.recipe) setRequestedRecipeId(target.recipe);

    const anchor =
      target.anchor ??
      (target.chapter !== 'home'
        ? CHAPTER_LIST.find((c) => c.id === target.chapter)?.anchorId ?? null
        : null);
    if (anchor) {
      setPendingScrollAnchor(anchor);
    }
  }, []);

  // Scroll smoothly into deep-linked section/sub-module anchor once mounted
  useEffect(() => {
    if (!pendingScrollAnchor) return;
    const isChapterTopInFocused =
      effectiveLayoutMode === 'focused' &&
      CHAPTER_LIST.some((c) => c.anchorId === pendingScrollAnchor);

    const timer = window.setTimeout(() => {
      if (isChapterTopInFocused) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.getElementById(pendingScrollAnchor);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
      setPendingScrollAnchor(null);
    }, 90);

    return () => window.clearTimeout(timer);
  }, [pendingScrollAnchor, activeChapter, effectiveLayoutMode]);

  // React to browser Back/Forward or pasted #hash deep links
  useEffect(() => {
    const handleLocationChange = () => {
      const target = parseShareTargetFromUrl();
      if (target) {
        applyDeepLinkTarget(target);
      } else {
        setActiveChapter('home');
        setScrollActiveChapter('home');
      }
    };
    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, [applyDeepLinkTarget]);

  const navigateToChapter = useCallback(
    (chapter: ChapterId) => {
      if (isAdvancedOnlyChapter(chapter)) {
        setExperienceMode('advanced');
      }
      setActiveChapter(chapter);
      setRequestedSub(null);
      const meta = CHAPTER_LIST.find((c) => c.id === chapter);
      syncBrowserUrlToTarget(
        chapter === 'home'
          ? { chapter: 'home', lang }
          : { chapter, anchor: meta?.anchorId, lang }
      );

      if (effectiveLayoutMode === 'focused') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      setScrollActiveChapter(chapter);
      if (chapter === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (meta) {
        const el = document.getElementById(meta.anchorId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    },
    [effectiveLayoutMode, lang]
  );

  const handlePlayTrackById = useCallback(
    (trackId: string) => {
      setRequestedMusicTrackId(trackId);
      navigateToChapter('music');
    },
    [navigateToChapter]
  );

  const handleChangeExperienceMode = useCallback(
    (mode: ExperienceMode) => {
      setExperienceMode(mode);
      if (mode === 'beginner' && isAdvancedOnlyChapter(activeChapter)) {
        setActiveChapter('home');
        syncBrowserUrlToTarget({ chapter: 'home', lang });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [activeChapter, lang]
  );

  const handleChangeLayoutMode = useCallback((mode: LayoutMode) => {
    setLayoutMode(mode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Root Web Notifications scheduler for the 8 days of Chanukah (active across all chapters)
  useEffect(() => {
    const checkNow = () => checkAndDispatchDueNotification(lang);
    checkNow();
    const intervalId = window.setInterval(checkNow, 30_000);
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        checkNow();
      }
    };
    window.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener(NOTIF_PREFS_EVENT, checkNow);
    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener(NOTIF_PREFS_EVENT, checkNow);
    };
  }, [lang]);

  // Navigate directly to the relevant Chanukah day when the user clicks a browser notification
  useEffect(() => {
    const handleOpenDay = (event: Event) => {
      const customEvent = event as CustomEvent<{ day?: number }>;
      const day = customEvent.detail?.day;
      if (typeof day === 'number' && day >= 1 && day <= 8) {
        setRequestedDailyDay(day);
        navigateToChapter('daily');
      }
    };
    window.addEventListener(OPEN_CHANUKAH_DAY_EVENT, handleOpenDay);
    return () => window.removeEventListener(OPEN_CHANUKAH_DAY_EVENT, handleOpenDay);
  }, [navigateToChapter]);

  const visibleChapters = isBeginner
    ? CHAPTER_LIST.filter((ch) => BEGINNER_CHAPTER_IDS.includes(ch.id))
    : CHAPTER_LIST;
  const highlightedChapter =
    effectiveLayoutMode === 'focused' ? activeChapter : scrollActiveChapter;
  const currentChapterIndex =
    activeChapter === 'home'
      ? -1
      : visibleChapters.findIndex((item) => item.id === activeChapter);
  const currentChapterMeta =
    currentChapterIndex >= 0 ? visibleChapters[currentChapterIndex] : null;
  const prevChapterMeta =
    currentChapterIndex > 0 ? visibleChapters[currentChapterIndex - 1] : null;
  const nextChapterMeta =
    currentChapterIndex >= 0 && currentChapterIndex < visibleChapters.length - 1
      ? visibleChapters[currentChapterIndex + 1]
      : null;

  const isRtl = langMeta.dir === 'rtl';

  return (
    <div
      className="min-h-screen text-[#1C1917] flex flex-col transition-colors duration-200"
      style={{ backgroundColor: 'var(--theme-bg, #F9F6F0)' }}
    >
      {/* Clean 3-Zone Top Bar: Brand · Concise Single-Line Links · Language & Mode/Style */}
      <header
        className="no-print md:sticky md:top-0 z-30 backdrop-blur-sm border-b transition-colors"
        style={{
          backgroundColor: 'var(--theme-header, rgba(249, 246, 240, 0.95))',
          borderColor: 'var(--theme-border, #E2DBD0)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Single-Element Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigateToChapter('home')}
            className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D3B6E] rounded-xs"
          >
            {t.brandName}
          </button>

          {/* Zone 2: Clean Single-Line Navigation Links (Desktop) */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#57534E]"
          >
            {!isBeginner && (
              <button
                type="button"
                onClick={() => setTocOpen(true)}
                className={`inline-flex items-center gap-1.5 hover:text-[#1C1917] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  highlightedChapter === 'home' ? 'text-[#1C1917] underline' : ''
                }`}
              >
                <List className="w-3.5 h-3.5" aria-hidden="true" />
                {navCopy.contentsLabel}
              </button>
            )}
            {(isBeginner
              ? ([
                  { id: 'menorah', label: navCopy.chapters.menorah.shortTitle },
                  { id: 'siddur', label: navCopy.navBlessings },
                  { id: 'music', label: navCopy.chapters.music.shortTitle },
                  { id: 'family', label: navCopy.chapters.family.shortTitle },
                ] as const)
              : ([
                  { id: 'menorah', label: navCopy.chapters.menorah.shortTitle },
                  { id: 'siddur', label: navCopy.navBlessings },
                  { id: 'card', label: navCopy.navCard },
                  { id: 'music', label: navCopy.chapters.music.shortTitle },
                ] as const)
            ).map((item) => {
              const active = highlightedChapter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateToChapter(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`hover:text-[#1C1917] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'text-[#1C1917] underline font-semibold' : ''
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Language Flag Switcher + Single Primary Utility */}
          <div className="flex items-center gap-2 shrink-0">
            {!isBeginner && (
              <button
                type="button"
                onClick={() => setTocOpen(true)}
                aria-label={navCopy.tableOfContents}
                className="lg:hidden inline-flex items-center justify-center gap-1.5 px-2.5 min-h-[40px] text-xs font-medium text-[#1C1917] bg-white border rounded-lg hover:bg-black/5 transition-colors whitespace-nowrap shrink-0 cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-[#1D3B6E]"
                style={{ borderColor: 'var(--theme-border, #E2DBD0)' }}
              >
                <List className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline">{navCopy.contentsLabel}</span>
              </button>
            )}

            <LanguageSwitcher />

            {isBeginner ? (
              <button
                type="button"
                onClick={() => handleChangeExperienceMode('advanced')}
                className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-3.5 min-h-[40px] md:min-h-[38px] text-xs sm:text-sm font-medium text-[#F9F6F0] rounded-lg active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E]"
                style={{ backgroundColor: 'var(--theme-accent, #1D3B6E)' }}
              >
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>{navCopy.modeAdvanced}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setStyleMenuOpen(true)}
                aria-label={navCopy.styleMenuTitle}
                className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-3.5 min-h-[40px] md:min-h-[38px] text-xs sm:text-sm font-medium text-[#F9F6F0] rounded-lg active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E]"
                style={{ backgroundColor: 'var(--theme-accent, #1D3B6E)' }}
              >
                <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
                <span>{navCopy.styleButton}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* ================================================================ */}
        {/* RUSSIAN PAGE MEMORIAL DEDICATION                                 */}
        {/* ================================================================ */}
        {lang === 'ru' && (
          <div
            className="no-print border-b"
            style={{
              backgroundColor: 'var(--theme-bg, #F9F6F0)',
              borderColor: 'var(--theme-border, #E2DBD0)',
            }}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-center gap-2 text-center">
              <Flame
                className="w-3.5 h-3.5 shrink-0"
                style={{ color: 'var(--theme-secondary, #B86F14)' }}
                aria-hidden="true"
              />
              <p className="text-xs sm:text-sm font-serif text-[#1C1917] leading-snug">
                Светлой памяти Тани бат Зины Шейвехман
              </p>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* AUTO-DETECTED TONIGHT'S LIGHTING & FAMILY 8-NIGHT CHECK-OFF      */}
        {/* ================================================================ */}
        <TonightLightingBanner
          onOpenMenorahNight={(n) => {
            setRequestedNight(n);
            setRequestedSub(null);
            navigateToChapter('menorah');
          }}
          onOpenGuidedFlow={(n) => {
            setRequestedNight(n);
            setRequestedSub('guided');
            setActiveChapter('menorah');
            if (effectiveLayoutMode === 'focused') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          onOpenShareCard={(n) => {
            setRequestedNight(n);
            setRequestedSub('share-card');
            setActiveChapter('menorah');
            if (effectiveLayoutMode === 'focused') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
        />

        {/* ================================================================ */}
        {/* FOCUSED CHAPTER BREADCRUMB                                       */}
        {/* ================================================================ */}
        {effectiveLayoutMode === 'focused' && currentChapterMeta && (
          <div
            className="no-print border-b"
            style={{
              backgroundColor: 'var(--theme-surface, #EFEAE0)',
              borderColor: 'var(--theme-border, #E2DBD0)',
            }}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4 text-xs">
              <button
                type="button"
                onClick={() => navigateToChapter('home')}
                className="inline-flex items-center gap-1.5 font-medium text-[#57534E] hover:text-[#1C1917] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1D3B6E] rounded-xs"
              >
                <ArrowLeft className={`w-3.5 h-3.5 ${isRtl ? 'rotate-180' : ''}`} />
                <span>{navCopy.backToContents}</span>
              </button>

              <div className="hidden sm:flex items-center gap-2 text-[#57534E] min-w-0">
                <span
                  className="font-mono tabular-nums font-semibold"
                  style={{ color: 'var(--theme-secondary, #B86F14)' }}
                >
                  0{currentChapterIndex + 1} / 0{visibleChapters.length}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#1C1917] truncate">
                  {navCopy.chapters[currentChapterMeta.id].title}
                </span>
              </div>

              <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                <ShareModuleButton
                  target={{ chapter: currentChapterMeta.id, anchor: currentChapterMeta.anchorId }}
                  title={navCopy.chapters[currentChapterMeta.id].title}
                  variant="subtle"
                />

                {isBeginner ? (
                  <button
                    type="button"
                    onClick={() => handleChangeExperienceMode('advanced')}
                    className="hidden sm:inline-flex items-center gap-1.5 font-medium hover:underline whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1D3B6E] rounded-xs"
                    style={{ color: 'var(--theme-accent, #1D3B6E)' }}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{navCopy.switchToAdvanced}</span>
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => handleChangeExperienceMode('beginner')}
                      className="hidden md:inline-flex items-center gap-1 text-[#57534E] hover:text-[#1C1917] font-medium whitespace-nowrap cursor-pointer"
                    >
                      {navCopy.switchToBeginner}
                    </button>
                    <button
                      type="button"
                      onClick={() => setTocOpen(true)}
                      className="inline-flex items-center gap-1.5 font-medium hover:underline whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1D3B6E] rounded-xs"
                      style={{ color: 'var(--theme-accent, #1D3B6E)' }}
                    >
                      <List className="w-3.5 h-3.5" />
                      <span>{navCopy.allChapters}</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* OVERVIEW & TABLE OF CONTENTS (Calm, Simple Landing View)         */}
        {/* ================================================================ */}
        {(effectiveLayoutMode === 'scroll' || activeChapter === 'home') && (
          <section className="no-print pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Serene 2-Column Editorial Hero */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                <div className="lg:col-span-6 flex flex-col justify-center">
                  <p className="text-[11px] sm:text-xs font-medium tracking-widest uppercase text-[#57534E] mb-3">
                    {t.hero.kicker}
                  </p>
                  <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-serif font-medium text-[#1C1917] leading-[1.12] tracking-tight max-w-xl">
                    {t.hero.headline}
                  </h1>
                  <p className="mt-4 text-sm sm:text-base lg:text-lg text-[#44403C] leading-relaxed max-w-lg">
                    {t.hero.description}
                  </p>

                  <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                    <button
                      type="button"
                      onClick={() => navigateToChapter('menorah')}
                      className="inline-flex items-center justify-center gap-2 px-5 min-h-[46px] py-2.5 text-sm font-medium text-[#F9F6F0] rounded-xl sm:rounded-lg active:scale-[0.99] transition-all whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E]"
                      style={{ backgroundColor: 'var(--theme-accent, #1D3B6E)' }}
                    >
                      {t.hero.openGuide}
                      <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateToChapter('music')}
                      className="inline-flex items-center justify-center gap-2 px-5 min-h-[46px] py-2.5 text-sm font-medium text-[#1C1917] bg-white border rounded-xl sm:rounded-lg hover:bg-black/[0.03] active:scale-[0.99] transition-all whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E]"
                      style={{ borderColor: 'var(--theme-border, #D6CEBE)' }}
                    >
                      <Music className="w-4 h-4" style={{ color: 'var(--theme-secondary, #B86F14)' }} />
                      {t.hero.listenMusic}
                    </button>
                  </div>
                </div>

                {/* Right Focal Artwork */}
                <div className="lg:col-span-6 flex flex-col">
                  <div
                    className="relative flex-1 rounded-2xl overflow-hidden border bg-[#14223B] min-h-[220px] sm:min-h-[280px] lg:min-h-[380px]"
                    style={{ borderColor: 'var(--theme-border, #E2DBD0)' }}
                  >
                    <SafeImage
                      src={SITE_IMAGES.heroMenorah}
                      alt="Antique brass straight-branched Rambam Menorah glowing on a stone windowsill against a twilight blue winter sky"
                      fallbackTitle="The Straight-Branched Rambam Menorah"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="mt-2.5 text-xs font-serif italic text-[#57534E]">
                    {t.hero.figureCaption}
                  </p>
                </div>
              </div>

              {/* Clean Book-Style Table of Contents + Simple/Advanced Switcher */}
              <div
                id="table-of-contents"
                className="mt-12 sm:mt-16 pt-10 border-t"
                style={{ borderColor: 'var(--theme-border, #E2DBD0)' }}
              >
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6 sm:mb-8">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-serif font-medium text-[#1C1917] tracking-tight">
                      {isBeginner ? navCopy.beginnerEssentialsHeading : navCopy.tableOfContents}
                    </h2>
                    <p className="mt-1 text-sm text-[#57534E]">
                      {isBeginner ? navCopy.beginnerEssentialsSubtitle : navCopy.contentsSubtitle}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 self-start lg:self-auto">
                    {/* Clean 2-Option Experience Mode Toggle */}
                    <div
                      className="inline-flex items-center p-1 bg-white rounded-xl border gap-1"
                      style={{ borderColor: 'var(--theme-border, #E2DBD0)' }}
                      role="group"
                      aria-label={navCopy.modeLabel}
                    >
                      <button
                        type="button"
                        onClick={() => handleChangeExperienceMode('beginner')}
                        aria-pressed={isBeginner}
                        className={`px-3 min-h-[38px] py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer touch-manipulation ${
                          isBeginner ? 'text-[#F9F6F0]' : 'text-[#57534E] hover:text-[#1C1917]'
                        }`}
                        style={
                          isBeginner ? { backgroundColor: 'var(--theme-accent, #1D3B6E)' } : undefined
                        }
                      >
                        {navCopy.modeBeginner}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleChangeExperienceMode('advanced')}
                        aria-pressed={!isBeginner}
                        className={`px-3 min-h-[38px] py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer touch-manipulation ${
                          !isBeginner ? 'text-[#F9F6F0]' : 'text-[#57534E] hover:text-[#1C1917]'
                        }`}
                        style={
                          !isBeginner
                            ? { backgroundColor: 'var(--theme-accent, #1D3B6E)' }
                            : undefined
                        }
                      >
                        {navCopy.modeAdvanced}
                      </button>
                    </div>

                    {!isBeginner && (
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                        <PWAInstallButton variant="inline" />
                        <button
                          type="button"
                          onClick={triggerPrintChanukahSchedule}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E] hover:text-[#1C1917] hover:underline whitespace-nowrap cursor-pointer py-1"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          <span>{getSchedulePrintButtonLabel(lang)}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setStyleMenuOpen(true)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium hover:underline whitespace-nowrap cursor-pointer py-1"
                          style={{ color: 'var(--theme-accent, #1D3B6E)' }}
                        >
                          <SlidersHorizontal className="w-3.5 h-3.5" />
                          <span>{navCopy.styleMenuTitle}</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <ol
                  className="grid grid-cols-1 md:grid-cols-2 gap-x-10 border-t"
                  style={{ borderColor: 'var(--theme-border, #E2DBD0)' }}
                >
                  {visibleChapters.map((ch, idx) => {
                    const info = navCopy.chapters[ch.id];
                    const displayNum = isBeginner ? `0${idx + 1}` : ch.number;
                    return (
                      <li
                        key={ch.id}
                        className="border-b flex items-center gap-2"
                        style={{ borderColor: 'var(--theme-border, #E2DBD0)' }}
                      >
                        <button
                          type="button"
                          onClick={() => navigateToChapter(ch.id)}
                          className="group flex-1 min-w-0 py-4 sm:py-5 flex items-baseline justify-between gap-4 text-start transition-colors cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E] rounded-md"
                        >
                          <div className="flex items-baseline gap-4 min-w-0">
                            <span
                              className="text-xs font-mono tabular-nums font-semibold shrink-0"
                              style={{ color: 'var(--theme-secondary, #B86F14)' }}
                            >
                              {displayNum}
                            </span>
                            <div className="min-w-0">
                              <h3 className="text-base sm:text-lg font-serif font-medium text-[#1C1917] group-hover:text-[#1D3B6E] transition-colors leading-snug">
                                {info.title}
                              </h3>
                              <p className="mt-1 text-xs sm:text-sm text-[#57534E] leading-relaxed">
                                {info.subtitle}
                              </p>
                            </div>
                          </div>
                          <ArrowRight
                            className={`w-4 h-4 text-[#A8A29E] group-hover:text-[#1D3B6E] shrink-0 transition-transform group-hover:translate-x-0.5 ${
                              isRtl ? 'rotate-180 group-hover:-translate-x-0.5' : ''
                            }`}
                          />
                        </button>
                        <ShareModuleButton
                          target={{ chapter: ch.id, anchor: ch.anchorId }}
                          title={info.title}
                          variant="icon"
                          className="shrink-0"
                        />
                      </li>
                    );
                  })}
                </ol>

                {/* Quiet Beginner Unlock Row for All 9 Expert Chapters */}
                {isBeginner && (
                  <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-[#57534E]">
                    <p>{navCopy.advancedUnlockNote}</p>
                    <button
                      type="button"
                      onClick={() => handleChangeExperienceMode('advanced')}
                      className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[40px] py-2 text-xs font-medium rounded-lg border bg-white hover:bg-[#1D3B6E] hover:text-[#F9F6F0] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
                      style={{
                        borderColor: 'var(--theme-border, #D6CEBE)',
                        color: 'var(--theme-accent, #1D3B6E)',
                      }}
                    >
                      <Sparkles className="w-3.5 h-3.5 shrink-0" />
                      <span>{navCopy.switchToAdvanced}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* ================================================================ */}
        {/* CHAPTERS 01–03: MENORAH · SIDDUR · BLESSING CARD STUDIO          */}
        {/* ================================================================ */}
        {(effectiveLayoutMode === 'scroll' ||
          activeChapter === 'menorah' ||
          activeChapter === 'siddur' ||
          activeChapter === 'card') && (
          <InteractiveMenorah
            sectionView={
              effectiveLayoutMode === 'scroll'
                ? 'all'
                : activeChapter === 'menorah' ||
                  activeChapter === 'siddur' ||
                  activeChapter === 'card'
                ? activeChapter
                : 'all'
            }
            experienceMode={experienceMode}
            onSwitchToAdvanced={() => handleChangeExperienceMode('advanced')}
            onOpenChapter={navigateToChapter}
            onPlayTrack={handlePlayTrackById}
            onPlayChime={handlePlayChime}
            siteFont={siteFont}
            previewSiteFont={previewSiteFont}
            onChangeSiteFont={setSiteFont}
            onPreviewSiteFont={setPreviewSiteFont}
            hebrewFont={hebrewFont}
            previewHebrewFont={previewHebrewFont}
            onChangeHebrewFont={setHebrewFont}
            onPreviewHebrewFont={setPreviewHebrewFont}
            onOpenFontStudio={() => setStyleMenuOpen(true)}
            requestedSub={requestedSub}
            requestedNight={requestedNight}
          />
        )}

        {/* ================================================================ */}
        {/* CHAPTER 04: CHABAD & YESHIVISH MUSIC PLAYER (PERSISTENT ENGINE)  */}
        {/* ================================================================ */}
        <div
          className={
            effectiveLayoutMode === 'scroll' || activeChapter === 'music'
              ? 'no-print'
              : 'hidden'
          }
          aria-hidden={effectiveLayoutMode === 'focused' && activeChapter !== 'music'}
        >
          <ChabadMusicPlayer
            isActiveSection={
              effectiveLayoutMode === 'focused'
                ? activeChapter === 'music'
                : scrollActiveChapter === 'music'
            }
            shortcutsDisabled={styleMenuOpen || tocOpen}
            requestedSub={requestedSub}
            requestedTrackId={requestedMusicTrackId}
            experienceMode={experienceMode}
            onSwitchToAdvanced={() => handleChangeExperienceMode('advanced')}
            onMiniPlayerStateChange={setMiniPlayer}
            miniPlayerControllerRef={miniPlayerControllerRef}
          />
        </div>

        {/* ================================================================ */}
        {/* CHAPTER 05: EIGHT DAYS OF DAILY LIGHT                            */}
        {/* ================================================================ */}
        {(effectiveLayoutMode === 'scroll' || activeChapter === 'daily') && (
          <div className="no-print">
            <DailyInspiration requestedDay={requestedDailyDay} />
          </div>
        )}

        {/* ================================================================ */}
        {/* CHAPTER 06: FAMILY TABLE — DREIDEL, STORY & TRIVIA               */}
        {/* ================================================================ */}
        {(effectiveLayoutMode === 'scroll' || activeChapter === 'family') && (
          <FamilyTableHub requestedTab={requestedFamilyTab} />
        )}

        {/* ================================================================ */}
        {/* CHAPTER 07: CHANUKAH KITCHEN RECIPE CARDS                        */}
        {/* ================================================================ */}
        {(effectiveLayoutMode === 'scroll' || activeChapter === 'kitchen') && (
          <ChanukahKitchen requestedRecipeId={requestedRecipeId} />
        )}

        {/* ================================================================ */}
        {/* CHAPTER 08: KIDS COLORING BOOK WORKSHEETS                        */}
        {/* ================================================================ */}
        {(effectiveLayoutMode === 'scroll' || activeChapter === 'coloring') && <ColoringStudio />}

        {/* ================================================================ */}
        {/* CHAPTER 09: CONTACT & DOWNLOAD                                   */}
        {/* ================================================================ */}
        {(effectiveLayoutMode === 'scroll' || activeChapter === 'contact') && <ContactFeedback />}

        {/* ================================================================ */}
        {/* QUIET PREVIOUS / NEXT CHAPTER FOOTER (Focused Mode)              */}
        {/* ================================================================ */}
        {effectiveLayoutMode === 'focused' && currentChapterMeta && (
          <div
            className="no-print border-t"
            style={{ borderColor: 'var(--theme-border, #E2DBD0)' }}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-wrap items-center justify-between gap-4">
              {prevChapterMeta ? (
                <button
                  type="button"
                  onClick={() => navigateToChapter(prevChapterMeta.id)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#57534E] hover:text-[#1C1917] transition-colors cursor-pointer py-1 focus-visible:outline-2 focus-visible:outline-[#1D3B6E] rounded-xs"
                >
                  <ArrowLeft className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                  <span>
                    <span className="text-xs text-[#78716C] block">
                      {navCopy.previousChapter}
                    </span>
                    {navCopy.chapters[prevChapterMeta.id].title}
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => navigateToChapter('home')}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#57534E] hover:text-[#1C1917] transition-colors cursor-pointer py-1 focus-visible:outline-2 focus-visible:outline-[#1D3B6E] rounded-xs"
                >
                  <ArrowLeft className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                  <span>{navCopy.backToContents}</span>
                </button>
              )}

              {!isBeginner && (
                <button
                  type="button"
                  onClick={() => setTocOpen(true)}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#57534E] hover:text-[#1C1917] border rounded-lg bg-white transition-colors cursor-pointer"
                  style={{ borderColor: 'var(--theme-border, #E2DBD0)' }}
                >
                  <List className="w-3.5 h-3.5" />
                  {navCopy.tableOfContents}
                </button>
              )}

              {nextChapterMeta ? (
                <button
                  type="button"
                  onClick={() => navigateToChapter(nextChapterMeta.id)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#1C1917] hover:text-[#1D3B6E] transition-colors cursor-pointer py-1 text-end focus-visible:outline-2 focus-visible:outline-[#1D3B6E] rounded-xs"
                >
                  <span>
                    <span className="text-xs text-[#78716C] block">{navCopy.nextChapter}</span>
                    {navCopy.chapters[nextChapterMeta.id].title}
                  </span>
                  <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => navigateToChapter('home')}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#1C1917] hover:text-[#1D3B6E] transition-colors cursor-pointer py-1 focus-visible:outline-2 focus-visible:outline-[#1D3B6E] rounded-xs"
                >
                  <span>{navCopy.backToContents}</span>
                  <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                </button>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer
        className="no-print border-t pt-8 pb-24 md:py-10 transition-colors"
        style={{
          backgroundColor: 'var(--theme-bg, #F9F6F0)',
          borderColor: 'var(--theme-border, #E2DBD0)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <p className="font-serif text-base font-medium text-[#1C1917]">{t.brandName}</p>
            <p className="text-xs text-[#57534E] mt-1">
              {t.footer.greeting} ·{' '}
              <span className="font-hebrew text-sm text-[#1C1917]">חֲנֻכָּה שָׂמֵחַ</span>
            </p>
            {lang === 'ru' && (
              <p className="text-xs font-serif text-[#44403C] mt-1.5">
                Светлой памяти Тани бат Зины Шейвехман
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#57534E]">
            {isBeginner ? (
              <>
                <button
                  type="button"
                  onClick={() => handleChangeExperienceMode('advanced')}
                  className="inline-flex items-center gap-1.5 hover:underline py-1 cursor-pointer"
                  style={{ color: 'var(--theme-accent, #1D3B6E)' }}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {navCopy.switchToAdvanced}
                </button>
                <button
                  type="button"
                  onClick={() => navigateToChapter('contact')}
                  className="hover:text-[#1C1917] transition-colors py-1 cursor-pointer"
                >
                  {t.nav.contact}
                </button>
                <PWAInstallButton variant="inline" />
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => handleChangeExperienceMode('beginner')}
                  className="hover:text-[#1C1917] transition-colors py-1 cursor-pointer"
                >
                  {navCopy.switchToBeginner}
                </button>
                <button
                  type="button"
                  onClick={() => setTocOpen(true)}
                  className="hover:text-[#1C1917] transition-colors py-1 cursor-pointer"
                >
                  {navCopy.tableOfContents}
                </button>
                <button
                  type="button"
                  onClick={() => setStyleMenuOpen(true)}
                  className="hover:text-[#1C1917] transition-colors py-1 cursor-pointer"
                >
                  {navCopy.styleMenuTitle}
                </button>
                <button
                  type="button"
                  onClick={triggerPrintChanukahSchedule}
                  className="inline-flex items-center gap-1.5 hover:text-[#1C1917] transition-colors py-1 whitespace-nowrap cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  {getSchedulePrintButtonLabel(lang)}
                </button>
                <button
                  type="button"
                  onClick={() => navigateToChapter('contact')}
                  className="hover:text-[#1C1917] transition-colors py-1 cursor-pointer"
                >
                  {t.nav.contact}
                </button>
                <PWAInstallButton variant="inline" />
                <a
                  href="/ohr-chanukah-app.zip"
                  download="ohr-chanukah-app.zip"
                  className="inline-flex items-center gap-1.5 hover:underline py-1 whitespace-nowrap"
                  style={{ color: 'var(--theme-accent, #1D3B6E)' }}
                >
                  <Download className="w-3.5 h-3.5" />
                  {t.footer.downloadApp}
                </a>
              </>
            )}
          </div>
        </div>
      </footer>

      {/* Table of Contents Slide-Over Drawer */}
      <TableOfContentsDrawer
        isOpen={tocOpen}
        onClose={() => setTocOpen(false)}
        activeChapter={highlightedChapter}
        experienceMode={experienceMode}
        layoutMode={layoutMode}
        onSelectChapter={navigateToChapter}
        onChangeExperienceMode={handleChangeExperienceMode}
        onChangeLayoutMode={handleChangeLayoutMode}
      />

      {/* Unified Style Menu Drawer (Experience Mode, Theme, Layout, Fonts, Reading Size) */}
      <StyleMenu
        isOpen={styleMenuOpen}
        onClose={() => setStyleMenuOpen(false)}
        experienceMode={experienceMode}
        onChangeExperienceMode={handleChangeExperienceMode}
        theme={theme}
        previewTheme={previewTheme}
        onChangeTheme={setTheme}
        onPreviewTheme={setPreviewTheme}
        layoutMode={layoutMode}
        onChangeLayoutMode={handleChangeLayoutMode}
        siteFont={siteFont}
        previewSiteFont={previewSiteFont}
        onChangeSiteFont={setSiteFont}
        onPreviewSiteFont={setPreviewSiteFont}
        hebrewFont={hebrewFont}
        previewHebrewFont={previewHebrewFont}
        onChangeHebrewFont={setHebrewFont}
        onPreviewHebrewFont={setPreviewHebrewFont}
        fontScale={fontScale}
        previewFontScale={previewFontScale}
        onChangeFontScale={setFontScale}
        onPreviewFontScale={setPreviewFontScale}
        onResetDefaults={handleResetStyle}
      />

      {/* Mobile Bottom Thumb-Zone Tab Bar (Strictly < 15% mobile viewport height) */}
      <nav
        aria-label="Mobile quick navigation"
        className="no-print md:hidden fixed bottom-0 inset-x-0 z-40 backdrop-blur-md border-t pb-safe"
        style={{
          backgroundColor: 'var(--theme-header, rgba(249, 246, 240, 0.95))',
          borderColor: 'var(--theme-border, #E2DBD0)',
        }}
      >
        <div
          className={`grid ${isBeginner ? 'grid-cols-4' : 'grid-cols-5'} items-center h-[60px] px-1`}
        >
          {(isBeginner
            ? ([
                { id: 'home', label: navCopy.contentsLabel, icon: BookOpen },
                { id: 'menorah', label: t.nav.mobileMenorah, icon: Flame },
                { id: 'siddur', label: navCopy.navBlessings, icon: ScrollText },
                { id: 'music', label: t.nav.mobileMusic, icon: Music },
              ] as const)
            : ([
                { id: 'home', label: navCopy.contentsLabel, icon: BookOpen },
                { id: 'menorah', label: t.nav.mobileMenorah, icon: Flame },
                { id: 'siddur', label: navCopy.navBlessings, icon: ScrollText },
                { id: 'music', label: t.nav.mobileMusic, icon: Music },
                { id: 'coloring', label: t.nav.mobileColor, icon: Palette },
              ] as const)
          ).map((item) => {
            const Icon = item.icon;
            const active = highlightedChapter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateToChapter(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`flex flex-col items-center justify-center min-h-[48px] rounded-lg transition-colors cursor-pointer touch-manipulation ${
                  active ? '' : 'text-[#57534E] active:text-[#1C1917]'
                }`}
                style={active ? { color: 'var(--theme-accent, #1D3B6E)' } : undefined}
              >
                <Icon className="w-[20px] h-[20px]" strokeWidth={active ? 2.2 : 1.75} />
                <span
                  className={`text-[10px] tracking-tight mt-1 whitespace-nowrap ${
                    active ? 'font-semibold' : 'font-medium text-[#57534E]'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
      {/* Persistent Compact Floating Mini-Player Bar (Visible while exploring other chapters) */}
      {effectiveLayoutMode === 'focused' &&
        activeChapter !== 'music' &&
        miniPlayer.hasStarted &&
        miniPlayer.trackTitle && (
          <aside
            aria-label="Now playing mini-player"
            className="no-print fixed bottom-[68px] md:bottom-4 inset-x-3 md:inset-x-auto md:end-5 md:w-[380px] z-40 rounded-xl bg-[#111D36]/95 backdrop-blur-md text-[#F9F6F0] border border-white/15 shadow-xl px-3 py-2 flex items-center justify-between gap-2.5"
          >
            <button
              type="button"
              onClick={() => navigateToChapter('music')}
              className="flex items-center gap-2.5 min-w-0 flex-1 text-start cursor-pointer"
            >
              <span className="w-8 h-8 rounded-lg bg-[#D98218] text-[#111827] flex items-center justify-center shrink-0">
                <Music className="w-4 h-4" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-medium text-white truncate">
                  {miniPlayer.trackTitle}
                </span>
                <span className="block text-[11px] text-[#CBD5E1] truncate tabular-nums">
                  {miniPlayer.trackArtist}
                  {miniPlayer.sleepRemainingSec !== null &&
                    ` · ${Math.floor(miniPlayer.sleepRemainingSec / 60)}:${String(
                      miniPlayer.sleepRemainingSec % 60
                    ).padStart(2, '0')}`}
                </span>
              </span>
            </button>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => miniPlayerControllerRef.current?.prev()}
                aria-label={t.music.previous}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#CBD5E1] hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <SkipBack className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => miniPlayerControllerRef.current?.togglePlay()}
                aria-label={miniPlayer.isPlaying ? 'Pause' : 'Play'}
                className="w-9 h-9 rounded-full bg-[#D98218] text-[#111827] hover:bg-[#E89B2D] flex items-center justify-center cursor-pointer"
              >
                {miniPlayer.isPlaying ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4 ms-0.5 fill-current" />
                )}
              </button>
              <button
                type="button"
                onClick={() => miniPlayerControllerRef.current?.next()}
                aria-label={t.music.nextTrack}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#CBD5E1] hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <SkipForward className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => miniPlayerControllerRef.current?.stop()}
                aria-label="Close mini-player"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#94A3B8] hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </aside>
        )}

      {/* Dedicated Print-Only 8-Day Chanukah Schedule & Foldable Pocket Blessing Card */}
      <ChanukahSchedulePrintView />
      <PocketBlessingPrintView />

      {/* Offline Connectivity Banner */}
      <OfflineIndicator />
    </div>
  );
}
