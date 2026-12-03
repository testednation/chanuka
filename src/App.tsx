import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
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
} from 'lucide-react';
import {
  CHABAD_TRACKS,
  ChabadAudioEngine,
  ChabadTrack,
  InstrumentVoicing,
  TempoMood,
  getTrackDurationSeconds,
} from './audio/chabadMusicEngine';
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
  CHAPTER_LIST,
  ChapterId,
  LayoutMode,
  SITE_THEMES,
  SiteThemeId,
  getNavigationCopy,
} from './data/siteNavigation';
import { SafeImage } from './components/SafeImage';
import { InteractiveMenorah } from './components/InteractiveMenorah';
import { ChabadMusicPlayer } from './components/ChabadMusicPlayer';
import { DailyInspiration } from './components/DailyInspiration';
import { ColoringStudio } from './components/ColoringStudio';
import { ContactFeedback } from './components/ContactFeedback';
import { FamilyTableHub } from './components/FamilyTableHub';
import { ChanukahKitchen } from './components/ChanukahKitchen';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';
import { StyleMenu } from './components/StyleMenu';
import { TableOfContentsDrawer } from './components/TableOfContentsDrawer';
import { LanguageSwitcher } from './components/LanguageSwitcher';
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
import { useLanguage } from './i18n/LanguageContext';

const STORAGE_SITE_FONT = 'ohr-chanukah-site-font';
const STORAGE_HEBREW_FONT = 'ohr-chanukah-hebrew-font';
const STORAGE_FONT_SCALE = 'ohr-chanukah-font-scale';
const STORAGE_THEME = 'ohr-chanukah-theme';
const STORAGE_LAYOUT_MODE = 'ohr-chanukah-layout-mode';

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

export default function App() {
  const { t, lang, langMeta } = useLanguage();
  const navCopy = getNavigationCopy(lang);
  const engineRef = useRef<ChabadAudioEngine | null>(null);
  const lastNonZeroVolumeRef = useRef<number>(0.72);

  const [currentTrack, setCurrentTrack] = useState<ChabadTrack>(CHABAD_TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [totalSec, setTotalSec] = useState<number>(() =>
    getTrackDurationSeconds(CHABAD_TRACKS[0], 'traditional')
  );
  const [energy, setEnergy] = useState<number>(0.25);
  const [sectionLabel, setSectionLabel] = useState<string | undefined>(
    CHABAD_TRACKS[0].notes[0]?.sectionLabel
  );
  const [voicing, setVoicing] = useState<InstrumentVoicing>(CHABAD_TRACKS[0].defaultVoicing);
  const [tempoMood, setTempoMood] = useState<TempoMood>('traditional');
  const [volume, setVolume] = useState<number>(0.72);

  // Navigation: Focused chapter mode (simple & uncluttered default) or All on One Page
  const [layoutMode, setLayoutMode] = useState<LayoutMode>(() => readStoredLayoutMode());
  const [activeChapter, setActiveChapter] = useState<ChapterId>('home');
  const [scrollActiveChapter, setScrollActiveChapter] = useState<ChapterId>('home');
  const [tocOpen, setTocOpen] = useState<boolean>(false);
  const [requestedDailyDay, setRequestedDailyDay] = useState<number | null>(null);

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

  const currentTrackRef = useRef<ChabadTrack>(currentTrack);
  currentTrackRef.current = currentTrack;
  if (volume > 0) {
    lastNonZeroVolumeRef.current = volume;
  }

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
      localStorage.setItem(STORAGE_THEME, theme);
      localStorage.setItem(STORAGE_LAYOUT_MODE, layoutMode);
      localStorage.setItem(STORAGE_SITE_FONT, siteFont);
      localStorage.setItem(STORAGE_HEBREW_FONT, hebrewFont);
      localStorage.setItem(STORAGE_FONT_SCALE, fontScale);
    } catch {
      // Ignore storage access restrictions
    }
  }, [theme, layoutMode, siteFont, hebrewFont, fontScale]);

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

  // Track visible section only when in continuous scroll mode
  useEffect(() => {
    if (layoutMode !== 'scroll') return;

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
  }, [layoutMode]);

  useEffect(() => {
    const engine = new ChabadAudioEngine();
    engineRef.current = engine;

    engine.setCallbacks(
      (prog, elapsed, total, level, label) => {
        setProgress(prog);
        setElapsedSec(elapsed);
        setTotalSec(total);
        setEnergy(level);
        if (label) setSectionLabel(label);
      },
      () => {
        const idx = CHABAD_TRACKS.findIndex((tr) => tr.id === currentTrackRef.current.id);
        const nextTrack = CHABAD_TRACKS[(idx + 1) % CHABAD_TRACKS.length];
        setCurrentTrack(nextTrack);
        setVoicing(nextTrack.defaultVoicing);
        engine.setVoicing(nextTrack.defaultVoicing);
        engine.loadTrack(nextTrack, true);
        setIsPlaying(true);
      }
    );

    engine.loadTrack(CHABAD_TRACKS[0], false);

    return () => {
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

  const handleSelectTrack = useCallback((track: ChabadTrack, autoPlay = true) => {
    setCurrentTrack(track);
    setVoicing(track.defaultVoicing);
    const engine = engineRef.current;
    if (!engine) return;
    engine.setVoicing(track.defaultVoicing);
    engine.loadTrack(track, autoPlay);
    setIsPlaying(autoPlay);
  }, []);

  const handlePlayTrackById = useCallback(
    (trackId: string) => {
      const found = CHABAD_TRACKS.find((tr) => tr.id === trackId);
      if (found) {
        handleSelectTrack(found, true);
      }
    },
    [handleSelectTrack]
  );

  const handleTogglePlay = useCallback(() => {
    const engine = engineRef.current;
    if (!engine) return;
    if (isPlaying) {
      engine.pause();
      setIsPlaying(false);
    } else {
      engine.play();
      setIsPlaying(true);
    }
  }, [isPlaying]);

  const handlePauseSynth = useCallback(() => {
    engineRef.current?.pause();
    setIsPlaying(false);
  }, []);

  const handlePrevTrack = useCallback(() => {
    const idx = CHABAD_TRACKS.findIndex((tr) => tr.id === currentTrack.id);
    const prev = CHABAD_TRACKS[(idx - 1 + CHABAD_TRACKS.length) % CHABAD_TRACKS.length];
    handleSelectTrack(prev, isPlaying);
  }, [currentTrack.id, handleSelectTrack, isPlaying]);

  const handleNextTrack = useCallback(() => {
    const idx = CHABAD_TRACKS.findIndex((tr) => tr.id === currentTrack.id);
    const next = CHABAD_TRACKS[(idx + 1) % CHABAD_TRACKS.length];
    handleSelectTrack(next, isPlaying);
  }, [currentTrack.id, handleSelectTrack, isPlaying]);

  const handleSeek = useCallback((fraction: number) => {
    engineRef.current?.seekToFraction(fraction);
  }, []);

  const handleChangeVoicing = useCallback((nextVoicing: InstrumentVoicing) => {
    setVoicing(nextVoicing);
    engineRef.current?.setVoicing(nextVoicing);
  }, []);

  const handleChangeTempo = useCallback((nextTempo: TempoMood) => {
    setTempoMood(nextTempo);
    engineRef.current?.setTempoMood(nextTempo);
    setTotalSec(getTrackDurationSeconds(currentTrackRef.current, nextTempo));
  }, []);

  const handleChangeVolume = useCallback((vol: number) => {
    setVolume(vol);
    engineRef.current?.setVolume(vol);
  }, []);

  const handlePlayChime = useCallback((step: number) => {
    engineRef.current?.playCandleChime(step);
  }, []);

  // Keep music keyboard shortcuts working across chapters when audio is playing in focused mode
  const isMusicPlayerMounted = layoutMode === 'scroll' || activeChapter === 'music';
  useEffect(() => {
    if (isMusicPlayerMounted || !isPlaying || styleMenuOpen || tocOpen) return;

    const handleGlobalMusicKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      const isSpace = e.code === 'Space' || e.key === ' ';
      if (isSpace || e.key === 'k' || e.key === 'K') {
        if (
          isSpace &&
          target?.closest(
            'button, a[href], summary, [role="button"], [role="tab"], [role="checkbox"], [role="switch"]'
          )
        ) {
          return;
        }
        e.preventDefault();
        handleTogglePlay();
        return;
      }
      if (!e.shiftKey && e.key === 'ArrowLeft') {
        if (target?.closest('[role="slider"]')) return;
        e.preventDefault();
        handlePrevTrack();
        return;
      }
      if (!e.shiftKey && e.key === 'ArrowRight') {
        if (target?.closest('[role="slider"]')) return;
        e.preventDefault();
        handleNextTrack();
        return;
      }
      if (!e.shiftKey && (e.key === 'm' || e.key === 'M')) {
        e.preventDefault();
        handleChangeVolume(volume > 0 ? 0 : lastNonZeroVolumeRef.current || 0.72);
      }
    };

    window.addEventListener('keydown', handleGlobalMusicKey);
    return () => window.removeEventListener('keydown', handleGlobalMusicKey);
  }, [
    handleChangeVolume,
    handleNextTrack,
    handlePrevTrack,
    handleTogglePlay,
    isMusicPlayerMounted,
    isPlaying,
    styleMenuOpen,
    tocOpen,
    volume,
  ]);

  const navigateToChapter = useCallback(
    (chapter: ChapterId) => {
      setActiveChapter(chapter);
      if (layoutMode === 'focused') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      setScrollActiveChapter(chapter);
      if (chapter === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const meta = CHAPTER_LIST.find((c) => c.id === chapter);
      if (meta) {
        const el = document.getElementById(meta.anchorId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    },
    [layoutMode]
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

  const highlightedChapter = layoutMode === 'focused' ? activeChapter : scrollActiveChapter;
  const currentChapterIndex =
    activeChapter === 'home'
      ? -1
      : CHAPTER_LIST.findIndex((item) => item.id === activeChapter);
  const currentChapterMeta =
    currentChapterIndex >= 0 ? CHAPTER_LIST[currentChapterIndex] : null;
  const prevChapterMeta =
    currentChapterIndex > 0 ? CHAPTER_LIST[currentChapterIndex - 1] : null;
  const nextChapterMeta =
    currentChapterIndex >= 0 && currentChapterIndex < CHAPTER_LIST.length - 1
      ? CHAPTER_LIST[currentChapterIndex + 1]
      : null;

  const isRtl = langMeta.dir === 'rtl';

  return (
    <div
      className="min-h-screen text-[#1C1917] flex flex-col transition-colors duration-200"
      style={{ backgroundColor: 'var(--theme-bg, #F9F6F0)' }}
    >
      {/* Clean 3-Zone Top Bar: Brand · 5 Concise Single-Line Links · Language & Style */}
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
            {(
              [
                { id: 'menorah', label: navCopy.chapters.menorah.shortTitle },
                { id: 'siddur', label: navCopy.navBlessings },
                { id: 'card', label: navCopy.navCard },
                { id: 'music', label: navCopy.chapters.music.shortTitle },
              ] as const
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

          {/* Zone 3: Compact Mobile Contents + Language Flag Switcher + Style Menu */}
          <div className="flex items-center gap-2 shrink-0">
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

            <LanguageSwitcher />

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
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* ================================================================ */}
        {/* FOCUSED CHAPTER BREADCRUMB (Only shown inside chapters 01–07)    */}
        {/* ================================================================ */}
        {layoutMode === 'focused' && currentChapterMeta && (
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
                  {currentChapterMeta.number} / 0{CHAPTER_LIST.length}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#1C1917] truncate">
                  {navCopy.chapters[currentChapterMeta.id].title}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setTocOpen(true)}
                className="inline-flex items-center gap-1.5 font-medium hover:underline whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1D3B6E] rounded-xs"
                style={{ color: 'var(--theme-accent, #1D3B6E)' }}
              >
                <List className="w-3.5 h-3.5" />
                <span>{navCopy.allChapters}</span>
              </button>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* OVERVIEW & TABLE OF CONTENTS (Calm, Simple Landing View)         */}
        {/* ================================================================ */}
        {(layoutMode === 'scroll' || activeChapter === 'home') && (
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

              {/* Clean Book-Style Table of Contents */}
              <div
                id="table-of-contents"
                className="mt-12 sm:mt-16 pt-10 border-t"
                style={{ borderColor: 'var(--theme-border, #E2DBD0)' }}
              >
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-serif font-medium text-[#1C1917] tracking-tight">
                      {navCopy.tableOfContents}
                    </h2>
                    <p className="mt-1 text-sm text-[#57534E]">{navCopy.contentsSubtitle}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 self-start sm:self-auto">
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
                </div>

                <ol
                  className="grid grid-cols-1 md:grid-cols-2 gap-x-10 border-t"
                  style={{ borderColor: 'var(--theme-border, #E2DBD0)' }}
                >
                  {CHAPTER_LIST.map((ch) => {
                    const info = navCopy.chapters[ch.id];
                    return (
                      <li
                        key={ch.id}
                        className="border-b"
                        style={{ borderColor: 'var(--theme-border, #E2DBD0)' }}
                      >
                        <button
                          type="button"
                          onClick={() => navigateToChapter(ch.id)}
                          className="group w-full py-4 sm:py-5 flex items-baseline justify-between gap-4 text-start transition-colors cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E] rounded-md"
                        >
                          <div className="flex items-baseline gap-4 min-w-0">
                            <span
                              className="text-xs font-mono tabular-nums font-semibold shrink-0"
                              style={{ color: 'var(--theme-secondary, #B86F14)' }}
                            >
                              {ch.number}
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
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </section>
        )}

        {/* ================================================================ */}
        {/* CHAPTERS 01–03: MENORAH · SIDDUR · BLESSING CARD STUDIO          */}
        {/* ================================================================ */}
        {(layoutMode === 'scroll' ||
          activeChapter === 'menorah' ||
          activeChapter === 'siddur' ||
          activeChapter === 'card') && (
          <InteractiveMenorah
            sectionView={
              layoutMode === 'scroll'
                ? 'all'
                : activeChapter === 'menorah' ||
                  activeChapter === 'siddur' ||
                  activeChapter === 'card'
                ? activeChapter
                : 'all'
            }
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
          />
        )}

        {/* ================================================================ */}
        {/* CHAPTER 04: CHABAD & YESHIVISH MUSIC PLAYER                      */}
        {/* ================================================================ */}
        {(layoutMode === 'scroll' || activeChapter === 'music') && (
          <div className="no-print">
            <ChabadMusicPlayer
              currentTrack={currentTrack}
              isPlaying={isPlaying}
              progress={progress}
              elapsedSec={elapsedSec}
              totalSec={totalSec}
              energy={energy}
              sectionLabel={sectionLabel}
              voicing={voicing}
              tempoMood={tempoMood}
              volume={volume}
              onSelectTrack={handleSelectTrack}
              onTogglePlay={handleTogglePlay}
              onPauseSynth={handlePauseSynth}
              onPrev={handlePrevTrack}
              onNext={handleNextTrack}
              onSeek={handleSeek}
              onChangeVoicing={handleChangeVoicing}
              onChangeTempo={handleChangeTempo}
              onChangeVolume={handleChangeVolume}
              isActiveSection={
                layoutMode === 'focused'
                  ? activeChapter === 'music'
                  : scrollActiveChapter === 'music'
              }
              shortcutsDisabled={styleMenuOpen || tocOpen}
            />
          </div>
        )}

        {/* ================================================================ */}
        {/* CHAPTER 05: EIGHT DAYS OF DAILY LIGHT                            */}
        {/* ================================================================ */}
        {(layoutMode === 'scroll' || activeChapter === 'daily') && (
          <div className="no-print">
            <DailyInspiration requestedDay={requestedDailyDay} />
          </div>
        )}

        {/* ================================================================ */}
        {/* CHAPTER 06: FAMILY TABLE — DREIDEL, STORY & TRIVIA               */}
        {/* ================================================================ */}
        {(layoutMode === 'scroll' || activeChapter === 'family') && <FamilyTableHub />}

        {/* ================================================================ */}
        {/* CHAPTER 07: CHANUKAH KITCHEN RECIPE CARDS                        */}
        {/* ================================================================ */}
        {(layoutMode === 'scroll' || activeChapter === 'kitchen') && <ChanukahKitchen />}

        {/* ================================================================ */}
        {/* CHAPTER 08: KIDS COLORING BOOK WORKSHEETS                        */}
        {/* ================================================================ */}
        {(layoutMode === 'scroll' || activeChapter === 'coloring') && <ColoringStudio />}

        {/* ================================================================ */}
        {/* CHAPTER 09: CONTACT & DOWNLOAD                                   */}
        {/* ================================================================ */}
        {(layoutMode === 'scroll' || activeChapter === 'contact') && <ContactFeedback />}

        {/* ================================================================ */}
        {/* QUIET PREVIOUS / NEXT CHAPTER FOOTER (Focused Mode)              */}
        {/* ================================================================ */}
        {layoutMode === 'focused' && currentChapterMeta && (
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

              <button
                type="button"
                onClick={() => setTocOpen(true)}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#57534E] hover:text-[#1C1917] border rounded-lg bg-white transition-colors cursor-pointer"
                style={{ borderColor: 'var(--theme-border, #E2DBD0)' }}
              >
                <List className="w-3.5 h-3.5" />
                {navCopy.tableOfContents}
              </button>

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
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#57534E]">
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
          </div>
        </div>
      </footer>

      {/* Table of Contents Slide-Over Drawer */}
      <TableOfContentsDrawer
        isOpen={tocOpen}
        onClose={() => setTocOpen(false)}
        activeChapter={highlightedChapter}
        layoutMode={layoutMode}
        onSelectChapter={navigateToChapter}
        onChangeLayoutMode={handleChangeLayoutMode}
      />

      {/* Unified Style Menu Drawer (Theme, Layout Simplicity, Site & Hebrew Fonts, Reading Size) */}
      <StyleMenu
        isOpen={styleMenuOpen}
        onClose={() => setStyleMenuOpen(false)}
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

      {/* Slim Floating Audio Mini-Bar (Only visible when music is actively playing) */}
      {isPlaying && (
        <div
          role="region"
          aria-label="Now playing music controls"
          data-music-minibar="true"
          className="no-print fixed bottom-[72px] left-3 right-3 md:left-auto md:bottom-4 md:right-4 z-40 md:max-w-sm bg-[#111D36] text-[#F9F6F0] rounded-xl border border-white/15 shadow-lg px-3.5 py-2 flex items-center gap-2.5"
        >
          <button
            type="button"
            onClick={handlePrevTrack}
            aria-label="Previous melody (Left Arrow)"
            aria-keyshortcuts="ArrowLeft"
            className="min-w-[36px] min-h-[36px] md:min-w-0 md:min-h-0 flex items-center justify-center p-1.5 text-[#CBD5E1] hover:text-white transition-colors shrink-0 cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-[#E89B2D]"
          >
            <SkipBack className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label="Pause music (Space)"
            aria-keyshortcuts="Space k"
            className="w-10 h-10 md:w-8 md:h-8 rounded-full bg-[#D98218] text-[#111827] flex items-center justify-center shrink-0 hover:bg-[#E89B2D] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE68A]"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 md:w-3.5 md:h-3.5" />
            ) : (
              <Play className="w-4 h-4 md:w-3.5 md:h-3.5" />
            )}
          </button>
          <button
            type="button"
            onClick={() => navigateToChapter('music')}
            className="min-w-0 flex-1 text-start hover:opacity-90 transition-opacity py-1 rounded-xs cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E89B2D]"
          >
            <p className="text-xs font-medium truncate">{currentTrack.title}</p>
            <p className="text-[11px] text-[#CBD5E1] truncate">{currentTrack.category}</p>
          </button>
          <button
            type="button"
            onClick={handleNextTrack}
            aria-label="Next melody (Right Arrow)"
            aria-keyshortcuts="ArrowRight"
            className="min-w-[36px] min-h-[36px] md:min-w-0 md:min-h-0 flex items-center justify-center p-1.5 text-[#CBD5E1] hover:text-white transition-colors shrink-0 cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-[#E89B2D]"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Mobile Bottom Thumb-Zone Tab Bar (Strictly < 15% mobile viewport height) */}
      <nav
        aria-label="Mobile quick navigation"
        className="no-print md:hidden fixed bottom-0 inset-x-0 z-40 backdrop-blur-md border-t pb-safe"
        style={{
          backgroundColor: 'var(--theme-header, rgba(249, 246, 240, 0.95))',
          borderColor: 'var(--theme-border, #E2DBD0)',
        }}
      >
        <div className="grid grid-cols-5 items-center h-[60px] px-1">
          {(
            [
              { id: 'home', label: navCopy.contentsLabel, icon: BookOpen },
              { id: 'menorah', label: t.nav.mobileMenorah, icon: Flame },
              { id: 'siddur', label: navCopy.navBlessings, icon: ScrollText },
              { id: 'music', label: t.nav.mobileMusic, icon: Music },
              { id: 'coloring', label: t.nav.mobileColor, icon: Palette },
            ] as const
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
      {/* Dedicated Print-Only 8-Day Chanukah Schedule & Checklist View */}
      <ChanukahSchedulePrintView />

      {/* Offline Connectivity Banner */}
      <OfflineIndicator />
    </div>
  );
}
