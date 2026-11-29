import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Music,
  ArrowRight,
  Flame,
  BookOpen,
  Palette,
  Mail,
  Download,
  Type,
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
import { SafeImage } from './components/SafeImage';
import { InteractiveMenorah } from './components/InteractiveMenorah';
import { ChabadMusicPlayer } from './components/ChabadMusicPlayer';
import { DailyInspiration } from './components/DailyInspiration';
import { ColoringStudio } from './components/ColoringStudio';
import { ContactFeedback } from './components/ContactFeedback';
import { SiteFontStudio } from './components/SiteFontStudio';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { useLanguage } from './i18n/LanguageContext';

const STORAGE_SITE_FONT = 'ohr-chanukah-site-font';
const STORAGE_HEBREW_FONT = 'ohr-chanukah-hebrew-font';
const STORAGE_FONT_SCALE = 'ohr-chanukah-font-scale';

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

export default function App() {
  const { t, langMeta } = useLanguage();
  const engineRef = useRef<ChabadAudioEngine | null>(null);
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
  const [activeSection, setActiveSection] = useState<string>('candle-guide');

  // Global site typography, Hebrew script & reading size with live hover preview
  const [siteFont, setSiteFont] = useState<SiteFontId>(() => readStoredSiteFont());
  const [previewSiteFont, setPreviewSiteFont] = useState<SiteFontId | null>(null);
  const [hebrewFont, setHebrewFont] = useState<HebrewFontId>(() => readStoredHebrewFont());
  const [previewHebrewFont, setPreviewHebrewFont] = useState<HebrewFontId | null>(null);
  const [fontScale, setFontScale] = useState<FontScaleId>(() => readStoredFontScale());
  const [previewFontScale, setPreviewFontScale] = useState<FontScaleId | null>(null);
  const [fontStudioOpen, setFontStudioOpen] = useState<boolean>(false);

  const currentTrackRef = useRef<ChabadTrack>(currentTrack);
  currentTrackRef.current = currentTrack;

  const effectiveSiteFont = SITE_FONTS[previewSiteFont ?? siteFont];
  const effectiveHebrewFont = HEBREW_FONTS[previewHebrewFont ?? hebrewFont];
  const effectiveFontScale = FONT_SCALES[previewFontScale ?? fontScale];

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--font-serif', effectiveSiteFont.displayFamily);
    root.style.setProperty('--font-sans', effectiveSiteFont.bodyFamily);
    root.style.setProperty('--active-hebrew-font', effectiveHebrewFont.cssFamily);
    root.style.fontSize = `${effectiveFontScale.percent}%`;
  }, [effectiveSiteFont, effectiveHebrewFont, effectiveFontScale]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SITE_FONT, siteFont);
      localStorage.setItem(STORAGE_HEBREW_FONT, hebrewFont);
      localStorage.setItem(STORAGE_FONT_SCALE, fontScale);
    } catch {
      // Ignore storage access restrictions
    }
  }, [siteFont, hebrewFont, fontScale]);

  const handleResetFonts = useCallback(() => {
    setSiteFont('editorial');
    setHebrewFont('frank');
    setFontScale('standard');
    setPreviewSiteFont(null);
    setPreviewHebrewFont(null);
    setPreviewFontScale(null);
  }, []);

  useEffect(() => {
    const sectionIds = [
      'candle-guide',
      'chabad-music',
      'daily-inspiration',
      'kids-coloring',
      'contact',
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.05, 0.2, 0.4] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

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
        // Advance smoothly to the next track in the repertoire
        const idx = CHABAD_TRACKS.findIndex((t) => t.id === currentTrackRef.current.id);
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
      const found = CHABAD_TRACKS.find((t) => t.id === trackId);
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
    const idx = CHABAD_TRACKS.findIndex((t) => t.id === currentTrack.id);
    const prev = CHABAD_TRACKS[(idx - 1 + CHABAD_TRACKS.length) % CHABAD_TRACKS.length];
    handleSelectTrack(prev, isPlaying);
  }, [currentTrack.id, handleSelectTrack, isPlaying]);

  const handleNextTrack = useCallback(() => {
    const idx = CHABAD_TRACKS.findIndex((t) => t.id === currentTrack.id);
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

  const handleChangeTempo = useCallback(
    (nextTempo: TempoMood) => {
      setTempoMood(nextTempo);
      engineRef.current?.setTempoMood(nextTempo);
      setTotalSec(getTrackDurationSeconds(currentTrackRef.current, nextTempo));
    },
    []
  );

  const handleChangeVolume = useCallback((vol: number) => {
    setVolume(vol);
    engineRef.current?.setVolume(vol);
  }, []);

  const handlePlayChime = useCallback((step: number) => {
    engineRef.current?.playCandleChime(step);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F6F0] text-[#1C1917]">
      {/* Top Bar Contract: Strict 3-Zone Header (Brand · Nav Links · 1 Primary Action) */}
      <header className="no-print md:sticky md:top-0 z-30 bg-[#F9F6F0]/95 backdrop-blur-sm border-b border-[#E2DBD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#top"
            className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D3B6E] rounded-xs"
          >
            {t.brandName}
          </a>

          {/* Zone 2: Clean Single-Line Navigation Links (Desktop) */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#57534E]"
          >
            <a
              href="#candle-guide"
              className="hover:text-[#1C1917] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.candleGuide}
            </a>
            <a
              href="#chabad-music"
              className="hover:text-[#1C1917] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.chabadMusic}
            </a>
            <a
              href="#daily-inspiration"
              className="hover:text-[#1C1917] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.dailyLight}
            </a>
            <a
              href="#kids-coloring"
              className="hover:text-[#1C1917] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.kidsColoring}
            </a>
            <a
              href="#contact"
              className="hover:text-[#1C1917] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.contact}
            </a>
          </nav>

          {/* Zone 3: Language Flag Switcher + Primary Action */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <LanguageSwitcher />
            <button
              type="button"
              onClick={() => scrollToSection('candle-guide')}
              className="px-3.5 sm:px-4 min-h-[40px] md:min-h-0 py-2 text-xs sm:text-sm font-medium text-[#F9F6F0] bg-[#1D3B6E] rounded-lg hover:bg-[#13284D] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E]"
            >
              {t.nav.lightTonight}
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Editorial Hero Section (Balanced 2-Column Split) */}
        <section className="no-print pt-8 pb-10 sm:pt-12 sm:pb-14 lg:pt-20 lg:pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left Narrative Column */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-[11px] sm:text-xs font-medium tracking-widest uppercase text-[#57534E] mb-3 sm:mb-4">
                  {t.hero.kicker}
                </p>
                <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-serif font-medium text-[#1C1917] leading-[1.12] tracking-tight max-w-xl">
                  {t.hero.headline}
                </h1>
                <p className="mt-4 sm:mt-5 text-sm sm:text-lg text-[#44403C] leading-relaxed max-w-xl">
                  {t.hero.description}
                </p>

                <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToSection('candle-guide')}
                    className="inline-flex items-center justify-center gap-2 px-5 min-h-[48px] py-3 text-sm font-medium text-[#F9F6F0] bg-[#1D3B6E] rounded-xl sm:rounded-lg hover:bg-[#13284D] active:scale-[0.99] transition-all whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E]"
                  >
                    {t.hero.openGuide}
                    <ArrowRight className={`w-4 h-4 ${langMeta.dir === 'rtl' ? 'rotate-180' : ''}`} />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('chabad-music')}
                    className="inline-flex items-center justify-center gap-2 px-5 min-h-[48px] py-3 text-sm font-medium text-[#1C1917] bg-white border border-[#D6CEBE] rounded-xl sm:rounded-lg hover:bg-[#EFEAE0] active:scale-[0.99] transition-all whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E]"
                  >
                    <Music className="w-4 h-4 text-[#B86F14]" />
                    {t.hero.listenMusic}
                  </button>
                </div>

                {/* Quiet Editorial Site & Hebrew Typography Trigger */}
                <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#57534E]">
                  <span>
                    {t.hero.fontsLabel}{' '}
                    <strong className="font-medium text-[#1C1917]">{SITE_FONTS[siteFont].label}</strong> ·{' '}
                    <strong className="font-medium text-[#1C1917]">{HEBREW_FONTS[hebrewFont].label}</strong>
                  </span>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => setFontStudioOpen(true)}
                    className="inline-flex items-center gap-1.5 font-medium text-[#1D3B6E] hover:underline py-1 cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E] rounded-xs"
                  >
                    <Type className="w-3.5 h-3.5" />
                    {t.hero.changeFonts}
                  </button>
                </div>
              </div>

              {/* Right Focal Hero Media Column */}
              <div className="lg:col-span-6 flex flex-col">
                <div className="relative flex-1 rounded-2xl overflow-hidden border border-[#E2DBD0] bg-[#14223B] min-h-[240px] sm:min-h-[300px] lg:min-h-[420px]">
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

            {/* Full-Width 4-Column Festival Overview Strip below Hero Split */}
            <div className="mt-10 sm:mt-14 pt-7 sm:pt-8 border-t border-[#E2DBD0] grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
              {t.hero.cards.map((item) => (
                <a
                  key={item.num}
                  href={item.href}
                  className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D3B6E] rounded-lg"
                >
                  <p className="text-xs font-medium text-[#B86F14] tabular-nums mb-1">
                    {item.num}.
                  </p>
                  <h2 className="text-base font-serif font-medium text-[#1C1917] group-hover:text-[#1D3B6E] transition-colors">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#57534E] leading-relaxed">
                    {item.desc}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Section 1: Interactive Candle Lighting Guide & Printable Blessing Card */}
        <InteractiveMenorah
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
          onOpenFontStudio={() => setFontStudioOpen(true)}
        />

        {/* Section 2: Chabad Music Player */}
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
            isActiveSection={activeSection === 'chabad-music'}
            shortcutsDisabled={fontStudioOpen}
          />
        </div>

        {/* Section 3: 8 Days Daily Inspiration */}
        <div className="no-print">
          <DailyInspiration />
        </div>

        {/* Section 4: Kids Coloring Book Worksheets (Handles both interactive view and @media print) */}
        <ColoringStudio />

        {/* Section 5: Contact & Feedback Form */}
        <ContactFeedback />
      </main>

      {/* Quiet Editorial Footer (extra bottom clearance on mobile for thumb-zone tab bar) */}
      <footer className="no-print border-t border-[#E2DBD0] bg-[#F9F6F0] pt-10 pb-24 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-serif text-lg font-medium text-[#1C1917]">
              {t.brandName}
            </p>
            <p className="text-xs text-[#57534E] mt-1">
              {t.footer.greeting} ·{' '}
              <span className="font-hebrew text-sm text-[#1C1917]">חֲנֻכָּה שָׂמֵחַ</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#57534E]">
            <a href="#candle-guide" className="hover:text-[#1C1917] transition-colors py-1">
              {t.nav.candleGuide}
            </a>
            <a href="#chabad-music" className="hover:text-[#1C1917] transition-colors py-1">
              {t.nav.chabadMusic}
            </a>
            <a href="#daily-inspiration" className="hover:text-[#1C1917] transition-colors py-1">
              {t.nav.dailyLight}
            </a>
            <a href="#kids-coloring" className="hover:text-[#1C1917] transition-colors py-1">
              {t.nav.kidsColoring}
            </a>
            <a href="#contact" className="hover:text-[#1C1917] transition-colors py-1">
              {t.nav.contact}
            </a>
            <button
              type="button"
              onClick={() => setFontStudioOpen(true)}
              className="inline-flex items-center gap-1.5 text-[#57534E] hover:text-[#1C1917] transition-colors py-1 whitespace-nowrap cursor-pointer"
            >
              <Type className="w-3.5 h-3.5" />
              {t.fontStudio.siteFontsLink}
            </button>
            <a
              href="/ohr-chanukah-app.zip"
              download="ohr-chanukah-app.zip"
              className="inline-flex items-center gap-1.5 text-[#1D3B6E] hover:underline py-1 whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              {t.footer.downloadApp}
            </a>
          </div>
        </div>
      </footer>

      {/* Desktop Quick Floating Site & Hebrew Font Live Preview Launcher */}
      <button
        type="button"
        onClick={() => setFontStudioOpen(true)}
        aria-label="Open Site and Hebrew Font Live Preview Studio"
        className="no-print hidden md:inline-flex fixed bottom-4 start-4 z-40 items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F9F6F0]/95 backdrop-blur-sm border border-[#D6CEBE] shadow-md text-xs font-medium text-[#1C1917] hover:border-[#1D3B6E] hover:bg-white transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E]"
      >
        <span className="font-serif text-sm font-semibold text-[#1D3B6E]">Aa</span>
        <span>{t.fontStudio.floatingLabel}</span>
      </button>

      {/* Site & Hebrew Typography Live Preview Drawer */}
      <SiteFontStudio
        isOpen={fontStudioOpen}
        onClose={() => setFontStudioOpen(false)}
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
        onResetDefaults={handleResetFonts}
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
            {isPlaying ? <Pause className="w-4 h-4 md:w-3.5 md:h-3.5" /> : <Play className="w-4 h-4 md:w-3.5 md:h-3.5" />}
          </button>
          <a
            href="#chabad-music"
            className="min-w-0 flex-1 hover:opacity-90 transition-opacity py-1 rounded-xs focus-visible:outline-2 focus-visible:outline-[#E89B2D]"
          >
            <p className="text-xs font-medium truncate">{currentTrack.title}</p>
            <p className="text-[11px] text-[#CBD5E1] truncate">
              {currentTrack.category}
            </p>
          </a>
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
        className="no-print md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#F9F6F0]/95 backdrop-blur-md border-t border-[#E2DBD0] pb-safe"
      >
        <div className="grid grid-cols-5 items-center h-[60px] px-1">
          {(
            [
              { id: 'candle-guide', label: t.nav.mobileMenorah, icon: Flame },
              { id: 'chabad-music', label: t.nav.mobileMusic, icon: Music },
              { id: 'daily-inspiration', label: t.nav.mobileLight, icon: BookOpen },
              { id: 'kids-coloring', label: t.nav.mobileColor, icon: Palette },
              { id: 'contact', label: t.nav.mobileContact, icon: Mail },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveSection(item.id);
                  scrollToSection(item.id);
                }}
                aria-current={active ? 'location' : undefined}
                className={`flex flex-col items-center justify-center min-h-[48px] rounded-lg transition-colors cursor-pointer touch-manipulation ${
                  active ? 'text-[#1D3B6E]' : 'text-[#57534E] active:text-[#1C1917]'
                }`}
              >
                <Icon
                  className="w-[20px] h-[20px]"
                  strokeWidth={active ? 2.2 : 1.75}
                />
                <span
                  className={`text-[10px] tracking-tight mt-1 whitespace-nowrap ${
                    active ? 'font-semibold text-[#1D3B6E]' : 'font-medium text-[#57534E]'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
