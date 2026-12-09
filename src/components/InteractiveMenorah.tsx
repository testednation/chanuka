import { CSSProperties, useEffect, useMemo, useState } from 'react';
import {
  Flame,
  RotateCcw,
  Sparkles,
  Check,
  Music,
  Volume2,
  VolumeX,
  ArrowRight,
  ArrowLeft,
  Download,
  Type,
  Moon,
  GraduationCap,
  Printer,
  Share2,
} from 'lucide-react';
import {
  HEBREW_FONTS,
  HebrewFontId,
  NUSACH_CONFIGS,
  NUSACH_ORDER,
  NusachId,
  SiteFontId,
} from '../data/chanukahData';
import { ChapterId, ExperienceMode } from '../data/siteNavigation';
import { BlessingCardStudio } from './BlessingCardStudio';
import { ZmanimWidget } from './ZmanimWidget';
import { HalachicQuickCheck } from './HalachicQuickCheck';
import { AtTheMenorahModal } from './AtTheMenorahModal';
import { BlessingReadAlong } from './BlessingReadAlong';
import { ShareModuleButton } from './ShareModuleButton';
import { GuidedLightingModal } from './GuidedLightingModal';
import { TonightShareCardModal } from './TonightShareCardModal';
import {
  getPocketPrintLabel,
  triggerPrintPocketBlessings,
} from './PocketBlessingPrintView';
import { getDefaultChanukahNight, markFamilyNightLit } from '../utils/zmanim';
import { useLanguage } from '../i18n/LanguageContext';
import type { SiteLangId } from '../i18n/translations';
import {
  getLocalizedBlessings,
  getLocalizedCardCopy,
  getLocalizedChabadLaws,
  getLocalizedHaneirot,
  getLocalizedLightingSteps,
  getLocalizedMaozTzur,
  getLocalizedNusachInfo,
  getLocalizedPsalm30,
} from '../i18n/liturgyTranslations';

const TYPO_UI_COPY: Record<
  SiteLangId,
  {
    title: string;
    shortTitle: string;
    fontSize: string;
    tracking: string;
    trackingFull: string;
    leading: string;
    leadingFull: string;
    reset: string;
    compact: string;
    comfortable: string;
    largePrint: string;
    guidedFlow: string;
    shareNightCard: string;
  }
> = {
  en: {
    title: 'Reading Typography · Font Size, Tracking & Leading',
    shortTitle: 'Text Size, Tracking & Leading',
    fontSize: 'Font Size',
    tracking: 'Tracking',
    trackingFull: 'Tracking (Letter Spacing)',
    leading: 'Leading',
    leadingFull: 'Leading (Line Spacing)',
    reset: 'Reset',
    compact: 'Compact',
    comfortable: 'Comfortable',
    largePrint: 'Large Print',
    guidedFlow: 'Step-by-Step Guide',
    shareNightCard: 'Share Night Card',
  },
  he: {
    title: 'עיצוב קריאה · גודל גופן, ריווח אותיות ושורות',
    shortTitle: 'גודל טקסט וריווח',
    fontSize: 'גודל גופן',
    tracking: 'ריווח אותיות',
    trackingFull: 'ריווח אותיות',
    leading: 'גובה שורה',
    leadingFull: 'ריווח בין שורות',
    reset: 'איפוס',
    compact: 'קומפקטי',
    comfortable: 'נוח',
    largePrint: 'אותיות גדולות',
    guidedFlow: 'מדריך צעד אחר צעד',
    shareNightCard: 'כרטיס שיתוף לערב',
  },
  fr: {
    title: 'Typographie · Taille, espacement et interligne',
    shortTitle: 'Taille et espacement',
    fontSize: 'Taille',
    tracking: 'Approche',
    trackingFull: 'Espacement des lettres',
    leading: 'Interligne',
    leadingFull: 'Interligne',
    reset: 'Réinitialiser',
    compact: 'Compact',
    comfortable: 'Confort',
    largePrint: 'Grands caractères',
    guidedFlow: 'Guide pas à pas',
    shareNightCard: 'Carte du soir',
  },
  es: {
    title: 'Tipografía · Tamaño, espaciado e interlineado',
    shortTitle: 'Tamaño y espaciado',
    fontSize: 'Tamaño',
    tracking: 'Espaciado',
    trackingFull: 'Espaciado de letras',
    leading: 'Interlineado',
    leadingFull: 'Interlineado',
    reset: 'Restablecer',
    compact: 'Compacto',
    comfortable: 'Cómodo',
    largePrint: 'Letra grande',
    guidedFlow: 'Guía paso a paso',
    shareNightCard: 'Tarjeta de la noche',
  },
  ru: {
    title: 'Типографика · Размер шрифта, трекинг и интерлиньяж',
    shortTitle: 'Размер, трекинг и интерлиньяж',
    fontSize: 'Размер шрифта',
    tracking: 'Трекинг',
    trackingFull: 'Трекинг (межбуквенный)',
    leading: 'Интерлиньяж',
    leadingFull: 'Интерлиньяж (межстрочный)',
    reset: 'Сбросить',
    compact: 'Компактный',
    comfortable: 'Обычный',
    largePrint: 'Крупный шрифт',
    guidedFlow: 'Пошаговый режим',
    shareNightCard: 'Открытка на вечер',
  },
};

interface InteractiveMenorahProps {
  sectionView?: 'all' | 'menorah' | 'siddur' | 'card';
  experienceMode?: ExperienceMode;
  onSwitchToAdvanced?: () => void;
  onOpenChapter?: (chapter: ChapterId) => void;
  onPlayTrack: (trackId: string) => void;
  onPlayChime: (step: number) => void;
  siteFont: SiteFontId;
  previewSiteFont: SiteFontId | null;
  onChangeSiteFont: (font: SiteFontId) => void;
  onPreviewSiteFont: (font: SiteFontId | null) => void;
  hebrewFont: HebrewFontId;
  previewHebrewFont: HebrewFontId | null;
  onChangeHebrewFont: (font: HebrewFontId) => void;
  onPreviewHebrewFont: (font: HebrewFontId | null) => void;
  onOpenFontStudio: () => void;
  requestedSub?: string | null;
  requestedNight?: number | null;
}

interface BranchGeometry {
  slot: number; // Halachic night number: 1 (far right) to 8 (far left)
  x: number;
  junctionY: number;
}

const BRANCHES: BranchGeometry[] = [
  { slot: 8, x: 76, junctionY: 324 },
  { slot: 7, x: 136, junctionY: 294 },
  { slot: 6, x: 196, junctionY: 264 },
  { slot: 5, x: 256, junctionY: 234 },
  { slot: 4, x: 384, junctionY: 234 },
  { slot: 3, x: 444, junctionY: 264 },
  { slot: 2, x: 504, junctionY: 294 },
  { slot: 1, x: 564, junctionY: 324 },
];

const CUP_Y = 186;
const SHAMASH_X = 320;
const SHAMASH_CUP_Y = 148;

export function InteractiveMenorah({
  sectionView = 'all',
  experienceMode = 'advanced',
  onSwitchToAdvanced,
  onOpenChapter,
  onPlayTrack,
  onPlayChime,
  siteFont,
  previewSiteFont,
  onChangeSiteFont,
  onPreviewSiteFont,
  hebrewFont,
  previewHebrewFont,
  onChangeHebrewFont,
  onPreviewHebrewFont,
  onOpenFontStudio,
  requestedSub,
  requestedNight,
}: InteractiveMenorahProps) {
  const { t, lang } = useLanguage();
  const typoUi = TYPO_UI_COPY[lang] ?? TYPO_UI_COPY.en;
  const isBeginner = experienceMode === 'beginner';
  const [night, setNight] = useState<number>(() =>
    requestedNight && requestedNight >= 1 && requestedNight <= 8
      ? requestedNight
      : getDefaultChanukahNight()
  );
  const [nusach, setNusach] = useState<NusachId>('chabad');
  const [shamashLit, setShamashLit] = useState<boolean>(false);
  const [litSlots, setLitSlots] = useState<number[]>([]);
  const [igniteDelays, setIgniteDelays] = useState<Record<number, number>>({});
  const [firstTimeThisYear, setFirstTimeThisYear] = useState<boolean>(false);
  const [showOrderHints, setShowOrderHints] = useState<boolean>(true);
  const [chimeEnabled, setChimeEnabled] = useState<boolean>(true);
  const [guidedTip, setGuidedTip] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'steps' | 'blessings' | 'laws'>('steps');
  const [blessingLang, setBlessingLang] = useState<'all' | 'hebrew' | 'english'>('all');
  const [siddurPrayerTab, setSiddurPrayerTab] = useState<
    'blessings' | 'haneirot' | 'psalm30' | 'maoz' | 'all'
  >('blessings');
  const [nightModeOpen, setNightModeOpen] = useState<boolean>(
    () => requestedSub === 'night-mode'
  );
  const [readAlongOpen, setReadAlongOpen] = useState<boolean>(
    () => requestedSub === 'read-along'
  );
  const [guidedFlowOpen, setGuidedFlowOpen] = useState<boolean>(
    () => requestedSub === 'guided'
  );
  const [shareCardOpen, setShareCardOpen] = useState<boolean>(
    () => requestedSub === 'share-card'
  );

  // Live Siddur & Brachos typography controls (larger mobile default + Font Size / Tracking / Leading sliders)
  const [siddurFontScale, setSiddurFontScale] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem('ohr-chanukah-siddur-font-scale'));
      if (Number.isFinite(saved) && saved >= 85 && saved <= 160) return saved;
    } catch {
      // Ignore storage restrictions
    }
    return 100;
  });
  const [siddurTracking, setSiddurTracking] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem('ohr-chanukah-siddur-tracking'));
      if (Number.isFinite(saved) && saved >= -0.02 && saved <= 0.12) return saved;
    } catch {
      // Ignore storage restrictions
    }
    return 0;
  });
  const [siddurLeading, setSiddurLeading] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem('ohr-chanukah-siddur-leading'));
      if (Number.isFinite(saved) && saved >= 1.35 && saved <= 2.5) return saved;
    } catch {
      // Ignore storage restrictions
    }
    return 1.85;
  });

  useEffect(() => {
    try {
      localStorage.setItem('ohr-chanukah-siddur-font-scale', String(siddurFontScale));
      localStorage.setItem('ohr-chanukah-siddur-tracking', String(siddurTracking));
      localStorage.setItem('ohr-chanukah-siddur-leading', String(siddurLeading));
    } catch {
      // Ignore storage restrictions
    }
  }, [siddurFontScale, siddurTracking, siddurLeading]);

  const siddurTypoCustomized =
    siddurFontScale !== 100 || siddurTracking !== 0 || siddurLeading !== 1.85;

  const resetSiddurTypography = () => {
    setSiddurFontScale(100);
    setSiddurTracking(0);
    setSiddurLeading(1.85);
  };

  const scaleFactor = siddurFontScale / 100;
  const hebrewBrachaStyle: CSSProperties = {
    fontSize: `${(1.65 * scaleFactor).toFixed(3)}rem`,
    lineHeight: Number((siddurLeading + 0.25).toFixed(2)),
    letterSpacing: `${siddurTracking.toFixed(2)}em`,
  };
  const translitBrachaStyle: CSSProperties = {
    fontSize: `${(0.95 * scaleFactor).toFixed(3)}rem`,
    lineHeight: Number((siddurLeading - 0.1).toFixed(2)),
    letterSpacing: `${siddurTracking.toFixed(2)}em`,
  };
  const translationBrachaStyle: CSSProperties = {
    fontSize: `${(1.08 * scaleFactor).toFixed(3)}rem`,
    lineHeight: Number(siddurLeading.toFixed(2)),
    letterSpacing: `${siddurTracking.toFixed(2)}em`,
  };

  // Sync deep-linked night or sub-module when URL target changes
  useEffect(() => {
    if (requestedNight && requestedNight >= 1 && requestedNight <= 8) {
      setNight(requestedNight);
    }
  }, [requestedNight]);

  useEffect(() => {
    if (!requestedSub) return;
    if (requestedSub === 'night-mode') {
      setNightModeOpen(true);
    } else if (requestedSub === 'read-along') {
      setReadAlongOpen(true);
    } else if (requestedSub === 'guided') {
      setGuidedFlowOpen(true);
    } else if (requestedSub === 'share-card') {
      setShareCardOpen(true);
    } else if (
      requestedSub === 'blessings' ||
      requestedSub === 'haneirot' ||
      requestedSub === 'psalm30' ||
      requestedSub === 'maoz' ||
      requestedSub === 'all'
    ) {
      setSiddurPrayerTab(requestedSub);
    }
  }, [requestedSub]);

  // Automatically record tonight in Family Check-Off when all candles for this night are lit
  useEffect(() => {
    if (shamashLit && litSlots.length === night) {
      markFamilyNightLit(night);
    }
  }, [shamashLit, litSlots.length, night]);

  // Reset lighting state when night changes
  useEffect(() => {
    setShamashLit(false);
    setLitSlots([]);
    setIgniteDelays({});
    setGuidedTip(null);
  }, [night]);

  // Lighting order: from newest (slot === night, leftmost) down to slot 1 (rightmost)
  const expectedOrder = useMemo(() => {
    const order: number[] = [];
    for (let s = night; s >= 1; s--) {
      order.push(s);
    }
    return order;
  }, [night]);

  const nextExpectedSlot = useMemo(() => {
    for (const slot of expectedOrder) {
      if (!litSlots.includes(slot)) return slot;
    }
    return null;
  }, [expectedOrder, litSlots]);

  const allCandlesLit = litSlots.length === night && shamashLit;
  const includeShehecheyanu = night === 1 || firstTimeThisYear;

  const handleLightShamash = () => {
    if (!shamashLit) {
      setIgniteDelays((prev) => ({ ...prev, 0: 0 }));
      setShamashLit(true);
      setGuidedTip(null);
      if (chimeEnabled) onPlayChime(0);
    }
  };

  const handleCandleClick = (slot: number) => {
    if (slot > night) {
      setGuidedTip(
        `On Night ${night}, candles are placed only in the ${night} rightmost ${
          night === 1 ? 'branch' : 'branches'
        }.`
      );
      return;
    }
    if (!shamashLit) {
      setGuidedTip('First light the raised center Shamash (helper candle), then recite the blessings.');
      return;
    }
    if (litSlots.includes(slot)) {
      return;
    }
    if (nextExpectedSlot !== null && slot !== nextExpectedSlot) {
      setGuidedTip(
        `Chabad & Halachic order: kindle from left to right, starting with the newest candle (Candle #${nextExpectedSlot}).`
      );
      return;
    }
    setGuidedTip(null);
    setIgniteDelays((prev) => ({ ...prev, [slot]: 0 }));
    setLitSlots((prev) => [...prev, slot]);
    if (chimeEnabled) onPlayChime(litSlots.length + 1);
  };

  const handleLightNextStep = () => {
    if (!shamashLit) {
      handleLightShamash();
      return;
    }
    if (nextExpectedSlot !== null) {
      setGuidedTip(null);
      setIgniteDelays((prev) => ({ ...prev, [nextExpectedSlot]: 0 }));
      setLitSlots((prev) => [...prev, nextExpectedSlot]);
      if (chimeEnabled) onPlayChime(litSlots.length + 1);
    }
  };

  const handleLightAll = () => {
    const nextDelays: Record<number, number> = { ...igniteDelays };
    let cascadeStep = 0;
    if (!shamashLit) {
      nextDelays[0] = 0;
      cascadeStep = 1;
    }
    for (const slot of expectedOrder) {
      if (!litSlots.includes(slot)) {
        nextDelays[slot] = cascadeStep * 85;
        cascadeStep += 1;
      }
    }
    setIgniteDelays(nextDelays);
    setShamashLit(true);
    setLitSlots(expectedOrder);
    setGuidedTip(null);
    if (chimeEnabled) onPlayChime(night);
  };

  const handleReset = () => {
    setShamashLit(false);
    setLitSlots([]);
    setIgniteDelays({});
    setGuidedTip(null);
  };

  const currentStepNumber = !shamashLit ? 1 : litSlots.length === 0 ? 2 : allCandlesLit ? 4 : 3;

  const activeNusach = NUSACH_CONFIGS[nusach];
  const localizedNusach = getLocalizedNusachInfo(nusach, lang);
  const localizedBlessings = getLocalizedBlessings(nusach, lang);
  const localizedHaneirot = getLocalizedHaneirot(nusach, lang);
  const localizedPsalm30 = getLocalizedPsalm30(lang);
  const localizedMaozTzur = getLocalizedMaozTzur(lang);
  const localizedLaws = getLocalizedChabadLaws(lang);
  const localizedSteps = getLocalizedLightingSteps(lang);
  const cardCopy = getLocalizedCardCopy(lang);
  const hasSeparateTranslation = lang !== 'he';

  const visibleBlessings = localizedBlessings.filter(
    (b) => !b.onlyNightOne || includeShehecheyanu
  );

  // Subtle glow ambient intensity based on lit flames
  const totalFlamesLit = (shamashLit ? 1 : 0) + litSlots.length;
  const ambientGlowOpacity = Math.min(0.45, totalFlamesLit * 0.05);

  const effectiveHebrewFont = HEBREW_FONTS[previewHebrewFont ?? hebrewFont];
  const showMenorah = sectionView === 'all' || sectionView === 'menorah';
  const showSiddur = sectionView === 'all' || sectionView === 'siddur';
  const showCard = sectionView === 'all' || sectionView === 'card';
  const isSingleChapter = sectionView !== 'all';
  const effectiveDeckTab: 'steps' | 'blessings' | 'laws' =
    isBeginner && activeTab === 'laws' ? 'steps' : activeTab;
  const effectiveBlessingLang: 'all' | 'hebrew' | 'english' = isBeginner ? 'all' : blessingLang;

  return (
    <section
      id={showMenorah ? 'candle-guide' : undefined}
      className={`${
        isSingleChapter ? 'py-8 sm:py-12' : 'py-12 sm:py-16 lg:py-24 border-t border-[#E2DBD0]'
      } scroll-mt-4 md:scroll-mt-16 print:py-0 print:border-0 ${effectiveHebrewFont.className}`}
      aria-labelledby={showMenorah ? 'candle-guide-heading' : undefined}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 print:max-w-none print:px-0">
        {(showMenorah || showSiddur) && (
        <div className="no-print">
        {showMenorah && (
        <>
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <p className="text-[11px] sm:text-xs font-medium tracking-widest uppercase text-[#57534E] mb-2.5 sm:mb-3">
              {isBeginner ? t.menorah.kickerPrefix : `${t.menorah.kickerPrefix} · ${localizedNusach.label}`}
            </p>
            <h2
              id="candle-guide-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-serif font-medium text-[#1C1917] tracking-tight"
            >
              {t.menorah.heading}
            </h2>
            <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-[#57534E] leading-relaxed">
              {t.menorah.description}
            </p>
          </div>

          {/* Nusach (Advanced) & Night Selectors */}
          <div className="flex flex-col items-stretch lg:items-end gap-4 w-full lg:w-auto">
            {!isBeginner && (
              <div className="flex flex-col items-stretch lg:items-end gap-1.5">
                <span className="text-xs text-[#57534E] font-medium">
                  {t.menorah.selectNusach}
                </span>
                <div
                  className="grid grid-cols-2 sm:inline-flex sm:flex-wrap items-center gap-1 p-1 bg-[#EFEAE0] rounded-xl sm:rounded-lg border border-[#E2DBD0]"
                  role="group"
                  aria-label={t.menorah.selectNusach}
                >
                  {NUSACH_ORDER.map((id) => {
                    const cfgInfo = getLocalizedNusachInfo(id, lang);
                    const active = nusach === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setNusach(id)}
                        className={`px-3 min-h-[44px] sm:min-h-0 sm:h-9 text-xs sm:text-sm font-medium rounded-lg sm:rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E] ${
                          active
                            ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                            : 'text-[#44403C] hover:text-[#1C1917] hover:bg-[#F9F6F0]/70'
                        }`}
                        aria-pressed={active}
                      >
                        {cfgInfo.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="flex flex-col items-stretch lg:items-end gap-1.5">
              <span className="text-xs text-[#57534E] font-medium">
                {t.menorah.selectNight}
              </span>
            <div
              className="grid grid-cols-4 sm:inline-flex sm:flex-wrap items-center gap-1 p-1 bg-[#EFEAE0] rounded-xl sm:rounded-lg border border-[#E2DBD0]"
              role="group"
              aria-label="Select Chanukah Night"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => {
                const active = night === n;
                return (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setNight(n)}
                    className={`min-w-[40px] min-h-[44px] sm:min-h-0 sm:h-10 px-3 text-sm font-medium rounded-lg sm:rounded-md transition-colors tabular-nums whitespace-nowrap shrink-0 cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E] ${
                      active
                        ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                        : 'text-[#44403C] hover:text-[#1C1917] hover:bg-[#F9F6F0]/70'
                    }`}
                    aria-pressed={active}
                  >
                    {n}
                  </button>
                );
              })}
            </div>
            </div>
          </div>
        </div>

        {/* Two-Zone Educational Sandbox Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Zone: Interactive Menorah Stage (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#0E1A30] via-[#152645] to-[#1D2F52] border border-[#24395F] shadow-sm">
              {/* Top Operational Header inside Night Stage */}
              <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4 px-4 sm:px-5 py-3 sm:py-4 border-b border-white/10 text-[#F9F6F0]">
                <div className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm">
                  <span className="font-serif text-sm sm:text-base font-medium text-[#F9F6F0]">
                    {t.menorah.nightOf8(night)}
                  </span>
                  <span className="text-white/30" aria-hidden="true">·</span>
                  <span className="text-[#CBD5E1] tabular-nums">
                    {t.menorah.candlesLit(litSlots.length, night)}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => setShowOrderHints((v) => !v)}
                    className="text-xs text-[#CBD5E1] hover:text-white transition-colors px-2.5 min-h-[40px] sm:min-h-0 py-1 rounded whitespace-nowrap cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-white"
                  >
                    {showOrderHints ? t.menorah.hideNumbers : t.menorah.showNumbers}
                  </button>
                  <button
                    type="button"
                    onClick={() => setChimeEnabled((v) => !v)}
                    aria-label={chimeEnabled ? 'Mute candle chime' : 'Enable candle chime'}
                    className="min-w-[40px] min-h-[40px] sm:min-w-0 sm:min-h-0 flex items-center justify-center p-2 rounded-md text-[#CBD5E1] hover:text-white hover:bg-white/10 transition-colors cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-white"
                  >
                    {chimeEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                  </button>
                  <ShareModuleButton
                    target={{ chapter: 'menorah', night, anchor: 'candle-guide' }}
                    title={`${t.menorah.heading} (${t.menorah.nightOf8(night)})`}
                    variant="dark"
                    className="min-h-[34px] py-1 px-2.5"
                  />
                </div>
              </div>

              {/* Interactive SVG Straight-Branch Rambam Menorah (Always physical LTR for Halachic R->L placement & L->R lighting) */}
              <div dir="ltr" className="relative px-3 pt-4 pb-2 select-none">
                <svg
                  viewBox="0 0 640 430"
                  className="w-full h-auto max-h-[430px] block mx-auto"
                  role="img"
                  aria-label={`Interactive Rambam Menorah for Night ${night}. ${litSlots.length} of ${night} candles lit.`}
                >
                  <defs>
                    <linearGradient id="rambamBrass" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#9E6E2B" />
                      <stop offset="35%" stopColor="#E6BE70" />
                      <stop offset="65%" stopColor="#C8963E" />
                      <stop offset="100%" stopColor="#855A1F" />
                    </linearGradient>
                    <linearGradient id="brassDark" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#D6A954" />
                      <stop offset="100%" stopColor="#7C521B" />
                    </linearGradient>
                    <linearGradient id="waxCandle" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#E6CF9E" />
                      <stop offset="45%" stopColor="#FFF6E0" />
                      <stop offset="100%" stopColor="#D5B87E" />
                    </linearGradient>
                    <linearGradient id="shamashCandle" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#3B6BB8" />
                      <stop offset="45%" stopColor="#6B9BE3" />
                      <stop offset="100%" stopColor="#264C8C" />
                    </linearGradient>
                    <radialGradient id="flameGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#FFD97D" stopOpacity="0.85" />
                      <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.32" />
                      <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
                    </radialGradient>
                    <radialGradient id="windowAmbient" cx="50%" cy="38%" r="55%">
                      <stop offset="0%" stopColor="#FBBF24" stopOpacity={ambientGlowOpacity} />
                      <stop offset="100%" stopColor="#FBBF24" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="flameBody" x1="0%" y1="100%" x2="0%" y2="0%">
                      <stop offset="0%" stopColor="#EA580C" />
                      <stop offset="45%" stopColor="#F59E0B" />
                      <stop offset="85%" stopColor="#FEF08A" />
                      <stop offset="100%" stopColor="#FFFFFF" />
                    </linearGradient>
                  </defs>

                  {/* Night Sky Stars */}
                  {[
                    [58, 42, 1.4],
                    [112, 74, 1.1],
                    [184, 34, 1.6],
                    [265, 58, 1.0],
                    [408, 44, 1.5],
                    [476, 70, 1.2],
                    [548, 36, 1.7],
                    [596, 86, 1.1],
                    [92, 128, 1.0],
                    [575, 134, 1.3],
                  ].map(([cx, cy, r], idx) => (
                    <circle
                      key={idx}
                      cx={cx}
                      cy={cy}
                      r={r}
                      fill="#E2E8F0"
                      opacity={0.45 + (idx % 3) * 0.15}
                    />
                  ))}

                  {/* Subtle Window Mullion Lines */}
                  <line x1="20" y1="388" x2="620" y2="388" stroke="#FFFFFF" strokeOpacity="0.12" strokeWidth="1" />
                  <rect x="20" y="388" width="600" height="30" fill="#0B1324" opacity="0.65" />

                  {/* Warm Ambient Illumination when flames burn */}
                  <rect x="0" y="0" width="640" height="390" fill="url(#windowAmbient)" />

                  {/* Direction Guides */}
                  <g opacity="0.72" fontSize="11" fill="#CBD5E1" fontFamily="var(--font-sans)">
                    <text x="64" y="32" textAnchor="start">
                      Light Left → Right
                    </text>
                    <text x="576" y="32" textAnchor="end">
                      Place Right → Left
                    </text>
                  </g>

                  {/* Straight Diagonal Rambam Menorah Branches */}
                  <g strokeLinecap="square">
                    {BRANCHES.map((b) => {
                      const midX = (b.x + SHAMASH_X) / 2;
                      const midY = (CUP_Y + 8 + b.junctionY) / 2;
                      return (
                        <g key={`branch-${b.slot}`}>
                          {/* Straight diagonal branch */}
                          <line
                            x1={SHAMASH_X}
                            y1={b.junctionY}
                            x2={b.x}
                            y2={CUP_Y + 8}
                            stroke="url(#rambamBrass)"
                            strokeWidth="8"
                          />
                          {/* Subtle highlight edge */}
                          <line
                            x1={SHAMASH_X}
                            y1={b.junctionY - 1.5}
                            x2={b.x}
                            y2={CUP_Y + 6.5}
                            stroke="#FDE68A"
                            strokeOpacity="0.35"
                            strokeWidth="1.5"
                          />
                          {/* Decorative Rambam knob (kaftor) along straight branch */}
                          <circle
                            cx={midX}
                            cy={midY}
                            r="5.5"
                            fill="url(#brassDark)"
                            stroke="#F3D083"
                            strokeWidth="1"
                          />
                          {/* Horizontal cup seat */}
                          <rect
                            x={b.x - 12}
                            y={CUP_Y}
                            width="24"
                            height="10"
                            rx="2"
                            fill="url(#rambamBrass)"
                            stroke="#7C521B"
                            strokeWidth="0.8"
                          />
                          <path
                            d={`M ${b.x - 15} ${CUP_Y} L ${b.x + 15} ${CUP_Y} L ${b.x + 11} ${CUP_Y + 7} L ${b.x - 11} ${CUP_Y + 7} Z`}
                            fill="url(#brassDark)"
                          />
                        </g>
                      );
                    })}

                    {/* Center Vertical Stem */}
                    <rect
                      x={SHAMASH_X - 7}
                      y={SHAMASH_CUP_Y + 8}
                      width="14"
                      height={362 - (SHAMASH_CUP_Y + 8)}
                      fill="url(#rambamBrass)"
                    />
                    {/* Decorative Knobs on Center Stem */}
                    {[200, 234, 264, 294, 324].map((ky) => (
                      <ellipse
                        key={ky}
                        cx={SHAMASH_X}
                        cy={ky}
                        rx="11"
                        ry="6"
                        fill="url(#brassDark)"
                        stroke="#F3D083"
                        strokeWidth="1"
                      />
                    ))}

                    {/* Elevated Shamash Cup */}
                    <rect
                      x={SHAMASH_X - 14}
                      y={SHAMASH_CUP_Y}
                      width="28"
                      height="11"
                      rx="2"
                      fill="url(#rambamBrass)"
                    />
                    <path
                      d={`M ${SHAMASH_X - 18} ${SHAMASH_CUP_Y} L ${SHAMASH_X + 18} ${SHAMASH_CUP_Y} L ${SHAMASH_X + 12} ${SHAMASH_CUP_Y + 8} L ${SHAMASH_X - 12} ${SHAMASH_CUP_Y + 8} Z`}
                      fill="url(#brassDark)"
                    />

                    {/* Rambam Stepped Triangular Base */}
                    <polygon
                      points="268,388 372,388 352,368 288,368"
                      fill="url(#rambamBrass)"
                      stroke="#7C521B"
                      strokeWidth="1"
                    />
                    <polygon
                      points="284,368 356,368 338,352 302,352"
                      fill="url(#brassDark)"
                      stroke="#F3D083"
                      strokeWidth="0.8"
                    />
                  </g>

                  {/* Center Shamash Candle (Interactive) */}
                  <g
                    onClick={handleLightShamash}
                    role="button"
                    tabIndex={0}
                    aria-label={shamashLit ? 'Shamash is lit' : 'Click to light the Shamash helper candle'}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleLightShamash();
                      }
                    }}
                    className="cursor-pointer touch-manipulation focus:outline-none"
                  >
                    {/* Generous invisible touch hit area */}
                    <rect x={SHAMASH_X - 28} y={50} width="56" height="108" fill="transparent" />
                    {/* Candle body */}
                    <rect
                      x={SHAMASH_X - 7.5}
                      y={SHAMASH_CUP_Y - 56}
                      width="15"
                      height="56"
                      rx="2"
                      fill="url(#shamashCandle)"
                      stroke={shamashLit ? '#93C5FD' : '#60A5FA'}
                      strokeWidth="0.8"
                    />
                    {/* Wick */}
                    <line
                      x1={SHAMASH_X}
                      y1={SHAMASH_CUP_Y - 56}
                      x2={SHAMASH_X}
                      y2={SHAMASH_CUP_Y - 64}
                      stroke="#1E293B"
                      strokeWidth="2"
                    />
                    {/* Target highlight ring when Shamash is the next step */}
                    {!shamashLit && (
                      <circle
                        cx={SHAMASH_X}
                        cy={SHAMASH_CUP_Y - 72}
                        r="14"
                        fill="none"
                        stroke="#FBBF24"
                        strokeWidth="1.5"
                        strokeDasharray="3 3"
                        className="animate-target-ring"
                      />
                    )}
                    {/* Lit Flame with subtle magical light-up ignition */}
                    {shamashLit && (
                      <g
                        style={
                          {
                            '--ignite-delay': `${igniteDelays[0] ?? 0}ms`,
                          } as CSSProperties
                        }
                      >
                        {/* Warm expanding glow bloom */}
                        <g className="animate-halo-ignite">
                          <circle
                            cx={SHAMASH_X}
                            cy={SHAMASH_CUP_Y - 76}
                            r="38"
                            fill="url(#flameGlow)"
                            className="animate-halo"
                          />
                        </g>
                        {/* Subtle one-shot golden spark ring */}
                        <circle
                          cx={SHAMASH_X}
                          cy={SHAMASH_CUP_Y - 72}
                          r="12"
                          fill="none"
                          stroke="#FDE68A"
                          strokeWidth="1.4"
                          className="animate-spark-ring"
                        />
                        {/* Delicate rising micro-embers */}
                        <circle
                          cx={SHAMASH_X - 3}
                          cy={SHAMASH_CUP_Y - 78}
                          r="1.4"
                          fill="#FEF08A"
                          className="animate-ember-left"
                        />
                        <circle
                          cx={SHAMASH_X}
                          cy={SHAMASH_CUP_Y - 82}
                          r="1.3"
                          fill="#FFFFFF"
                          className="animate-ember-center"
                        />
                        <circle
                          cx={SHAMASH_X + 3}
                          cy={SHAMASH_CUP_Y - 76}
                          r="1.2"
                          fill="#FDE68A"
                          className="animate-ember-right"
                        />
                        {/* Flame body blooming upward from wick tip */}
                        <g className="animate-flame-ignite">
                          <path
                            d={`M ${SHAMASH_X} ${SHAMASH_CUP_Y - 96} C ${SHAMASH_X + 10} ${SHAMASH_CUP_Y - 80}, ${SHAMASH_X + 9} ${SHAMASH_CUP_Y - 64}, ${SHAMASH_X} ${SHAMASH_CUP_Y - 62} C ${SHAMASH_X - 9} ${SHAMASH_CUP_Y - 64}, ${SHAMASH_X - 10} ${SHAMASH_CUP_Y - 80}, ${SHAMASH_X} ${SHAMASH_CUP_Y - 96} Z`}
                            fill="url(#flameBody)"
                            className="animate-flame"
                          />
                          <ellipse
                            cx={SHAMASH_X}
                            cy={SHAMASH_CUP_Y - 71}
                            rx="2.8"
                            ry="6"
                            fill="#FFFFFF"
                            opacity="0.88"
                            className="animate-flame"
                          />
                        </g>
                      </g>
                    )}
                    {/* Label */}
                    <text
                      x={SHAMASH_X}
                      y={SHAMASH_CUP_Y + 26}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="600"
                      fill={shamashLit ? '#FDE68A' : '#93C5FD'}
                      fontFamily="var(--font-sans)"
                    >
                      Shamash
                    </text>
                  </g>

                  {/* 8 Chanukah Candles (Placed right-to-left for slots <= night) */}
                  {BRANCHES.map((b) => {
                    const isPlaced = b.slot <= night;
                    const isLit = litSlots.includes(b.slot);
                    const isNextTarget = shamashLit && nextExpectedSlot === b.slot;
                    const lightingSequenceNum = isPlaced ? night - b.slot + 1 : null;

                    return (
                      <g
                        key={`candle-${b.slot}`}
                        onClick={() => handleCandleClick(b.slot)}
                        role="button"
                        tabIndex={isPlaced ? 0 : -1}
                        aria-label={
                          !isPlaced
                            ? `Empty branch ${b.slot}`
                            : isLit
                            ? `Candle ${b.slot} is lit`
                            : `Light candle ${b.slot} (lighting order ${lightingSequenceNum})`
                        }
                        onKeyDown={(e) => {
                          if ((e.key === 'Enter' || e.key === ' ') && isPlaced) {
                            e.preventDefault();
                            handleCandleClick(b.slot);
                          }
                        }}
                        className={isPlaced ? 'cursor-pointer touch-manipulation focus:outline-none' : 'cursor-default'}
                      >
                        {/* Touch-friendly hit box */}
                        <rect x={b.x - 28} y={92} width="56" height="114" fill="transparent" />

                        {isPlaced && (
                          <>
                            {/* Wax Candle Body */}
                            <rect
                              x={b.x - 7}
                              y={CUP_Y - 54}
                              width="14"
                              height="54"
                              rx="2"
                              fill="url(#waxCandle)"
                              stroke={isNextTarget ? '#FBBF24' : '#B89B63'}
                              strokeWidth={isNextTarget ? '1.5' : '0.7'}
                            />
                            {/* Wick */}
                            <line
                              x1={b.x}
                              y1={CUP_Y - 54}
                              x2={b.x}
                              y2={CUP_Y - 62}
                              stroke="#1E293B"
                              strokeWidth="1.8"
                            />

                            {/* Guided target indicator on next candle to light */}
                            {isNextTarget && (
                              <circle
                                cx={b.x}
                                cy={CUP_Y - 70}
                                r="13"
                                fill="none"
                                stroke="#FBBF24"
                                strokeWidth="1.5"
                                strokeDasharray="3 3"
                                className="animate-target-ring"
                              />
                            )}

                            {/* Animated Flame with subtle magical light-up ignition */}
                            {isLit && (
                              <g
                                style={
                                  {
                                    '--ignite-delay': `${igniteDelays[b.slot] ?? 0}ms`,
                                  } as CSSProperties
                                }
                              >
                                {/* Warm expanding glow bloom */}
                                <g className="animate-halo-ignite">
                                  <circle
                                    cx={b.x}
                                    cy={CUP_Y - 74}
                                    r="35"
                                    fill="url(#flameGlow)"
                                    className="animate-halo"
                                    style={{ animationDelay: `${(b.slot % 4) * 280}ms` }}
                                  />
                                </g>
                                {/* Subtle one-shot golden spark ring */}
                                <circle
                                  cx={b.x}
                                  cy={CUP_Y - 70}
                                  r="11"
                                  fill="none"
                                  stroke="#FDE68A"
                                  strokeWidth="1.3"
                                  className="animate-spark-ring"
                                />
                                {/* Delicate rising micro-embers */}
                                <circle
                                  cx={b.x - 2.5}
                                  cy={CUP_Y - 75}
                                  r="1.3"
                                  fill="#FEF08A"
                                  className="animate-ember-left"
                                />
                                <circle
                                  cx={b.x}
                                  cy={CUP_Y - 79}
                                  r="1.2"
                                  fill="#FFFFFF"
                                  className="animate-ember-center"
                                />
                                <circle
                                  cx={b.x + 2.5}
                                  cy={CUP_Y - 74}
                                  r="1.1"
                                  fill="#FDE68A"
                                  className="animate-ember-right"
                                />
                                {/* Flame body blooming upward from wick tip */}
                                <g className="animate-flame-ignite">
                                  <path
                                    d={`M ${b.x} ${CUP_Y - 92} C ${b.x + 9} ${CUP_Y - 77}, ${b.x + 8} ${CUP_Y - 62}, ${b.x} ${CUP_Y - 60} C ${b.x - 8} ${CUP_Y - 62}, ${b.x - 9} ${CUP_Y - 77}, ${b.x} ${CUP_Y - 92} Z`}
                                    fill="url(#flameBody)"
                                    className="animate-flame"
                                    style={{ animationDelay: `${(b.slot % 5) * 220}ms` }}
                                  />
                                  <ellipse
                                    cx={b.x}
                                    cy={CUP_Y - 69}
                                    rx="2.5"
                                    ry="5.5"
                                    fill="#FFFFFF"
                                    opacity="0.88"
                                    className="animate-flame"
                                    style={{ animationDelay: `${(b.slot % 5) * 220}ms` }}
                                  />
                                </g>
                              </g>
                            )}
                          </>
                        )}

                        {/* Optional Order Indicator Beneath Cup */}
                        {showOrderHints && (
                          <text
                            x={b.x}
                            y={CUP_Y + 28}
                            textAnchor="middle"
                            fontSize="11"
                            fontWeight={isNextTarget ? '700' : '500'}
                            fill={
                              !isPlaced
                                ? '#64748B'
                                : isLit
                                ? '#FDE68A'
                                : isNextTarget
                                ? '#FBBF24'
                                : '#CBD5E1'
                            }
                            fontFamily="var(--font-sans)"
                          >
                            {isPlaced ? `${lightingSequenceNum}` : '·'}
                          </text>
                        )}
                      </g>
                    );
                  })}
                </svg>

                {/* Contextual Halachic Hint or Completion Note */}
                <div className="px-4 pb-3 min-h-[42px] flex items-center justify-center text-center" dir="auto">
                  {guidedTip ? (
                    <p className="text-xs sm:text-sm text-[#FDE68A] font-medium">
                      {guidedTip}
                    </p>
                  ) : allCandlesLit ? (
                    <p className="text-xs sm:text-sm text-[#FDE68A] font-medium">
                      {t.menorah.allLitMessage(night)}
                    </p>
                  ) : !shamashLit ? (
                    <p className="text-xs sm:text-sm text-[#CBD5E1]">
                      {t.menorah.step1Prompt}
                    </p>
                  ) : (
                    <p className="text-xs sm:text-sm text-[#CBD5E1]">
                      {t.menorah.clickNextPrompt(
                        nextExpectedSlot ?? 1,
                        night - (nextExpectedSlot ?? 1) + 1
                      )}
                    </p>
                  )}
                </div>
              </div>

              {/* Action Controls Bar */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2.5 sm:gap-3 px-4 sm:px-5 py-3.5 sm:py-4 bg-[#0B1426] border-t border-white/10">
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2">
                  {!allCandlesLit ? (
                    <button
                      type="button"
                      onClick={handleLightNextStep}
                      className="inline-flex items-center justify-center gap-2 px-4 min-h-[48px] sm:min-h-0 py-2.5 text-sm font-medium rounded-xl sm:rounded-lg bg-[#D98218] text-[#111827] hover:bg-[#E89B2D] active:scale-[0.99] transition-all whitespace-nowrap cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE68A]"
                    >
                      <Flame className="w-4 h-4" />
                      {!shamashLit
                        ? t.menorah.lightShamash
                        : t.menorah.lightCandleOf(litSlots.length + 1, night)}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onPlayTrack('haneirot-halalu')}
                      className="inline-flex items-center justify-center gap-2 px-4 min-h-[48px] sm:min-h-0 py-2.5 text-sm font-medium rounded-xl sm:rounded-lg bg-[#D98218] text-[#111827] hover:bg-[#E89B2D] active:scale-[0.99] transition-all whitespace-nowrap cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE68A]"
                    >
                      <Music className="w-4 h-4" />
                      {t.menorah.playHaneirot}
                    </button>
                  )}

                  <div className="grid grid-cols-2 sm:flex items-center gap-2">
                    {!allCandlesLit && (
                      <button
                        type="button"
                        onClick={handleLightAll}
                        className="inline-flex items-center justify-center gap-2 px-3.5 min-h-[44px] sm:min-h-0 py-2.5 text-sm font-medium rounded-xl sm:rounded-lg bg-white/10 text-[#F9F6F0] hover:bg-white/15 transition-colors whitespace-nowrap cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-white"
                      >
                        <Sparkles className="w-4 h-4" />
                        {t.menorah.lightAll}
                      </button>
                    )}

                    {allCandlesLit && (
                      <button
                        type="button"
                        onClick={() => onPlayTrack('maoz-tzur')}
                        className="inline-flex items-center justify-center gap-2 px-3.5 min-h-[44px] sm:min-h-0 py-2.5 text-sm font-medium rounded-xl sm:rounded-lg bg-white/10 text-[#F9F6F0] hover:bg-white/15 transition-colors whitespace-nowrap cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-white"
                      >
                        <Music className="w-4 h-4" />
                        {t.menorah.playMaoz}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setGuidedFlowOpen(true)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[44px] sm:min-h-0 py-2 text-xs font-medium rounded-xl sm:rounded-lg bg-white/10 text-[#FDE68A] hover:bg-white/15 transition-colors whitespace-nowrap cursor-pointer touch-manipulation"
                    >
                      <Flame className="w-3.5 h-3.5" />
                      <span>{typoUi.guidedFlow}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShareCardOpen(true)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[44px] sm:min-h-0 py-2 text-xs font-medium rounded-xl sm:rounded-lg bg-white/10 text-[#F9F6F0] hover:bg-white/15 transition-colors whitespace-nowrap cursor-pointer touch-manipulation"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>{typoUi.shareNightCard}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex sm:hidden items-center justify-center gap-1.5 px-3 min-h-[44px] py-2 text-xs font-medium text-[#CBD5E1] bg-white/5 hover:text-white transition-colors rounded-xl hover:bg-white/10 whitespace-nowrap cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      {t.menorah.resetNight}
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#CBD5E1] hover:text-white transition-colors rounded-md hover:bg-white/5 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  {t.menorah.resetNight}
                </button>
              </div>
            </div>

            {/* Quiet Direction Reference Bar */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2.5 sm:gap-4 px-4 sm:px-5 py-3.5 rounded-xl bg-[#EFEAE0] border border-[#E2DBD0] text-xs text-[#44403C]">
              <div className="flex items-center gap-2">
                <ArrowLeft className="w-3.5 h-3.5 text-[#1D3B6E] shrink-0" />
                <span>
                  <strong className="font-semibold text-[#1C1917]">{t.menorah.placementLabel}</strong>{' '}
                  {t.menorah.placementText}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <ArrowRight className="w-3.5 h-3.5 text-[#B86F14] shrink-0" />
                <span>
                  <strong className="font-semibold text-[#1C1917]">{t.menorah.lightingLabel}</strong>{' '}
                  {t.menorah.lightingText}
                </span>
              </div>
            </div>
          </div>

          {/* Right Zone: Guided Steps, Blessings & Chabad Laws Deck (5 cols) */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E2DBD0] overflow-hidden">
            {/* Clean Segmented Tabs */}
            <div
              className={`grid ${
                isBeginner ? 'grid-cols-2' : 'grid-cols-3'
              } items-center border-b border-[#E2DBD0] bg-[#F9F6F0]/60 p-1.5 gap-1`}
            >
              {(
                [
                  { id: 'steps', label: t.menorah.tabStepsMobile, desktopLabel: t.menorah.tabSteps },
                  { id: 'blessings', label: t.menorah.tabBlessingsMobile, desktopLabel: t.menorah.tabBlessings },
                  ...(!isBeginner
                    ? [{ id: 'laws' as const, label: t.menorah.tabLawsMobile, desktopLabel: t.menorah.tabLaws }]
                    : []),
                ] as Array<{ id: 'steps' | 'blessings' | 'laws'; label: string; desktopLabel: string }>
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[44px] sm:min-h-0 py-2.5 px-2 sm:px-3 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-[#1D3B6E] ${
                    effectiveDeckTab === tab.id
                      ? 'bg-white text-[#1D3B6E] shadow-xs border border-[#E2DBD0]/80'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  <span className="sm:hidden">{tab.label}</span>
                  <span className="hidden sm:inline">{tab.desktopLabel}</span>
                </button>
              ))}
            </div>

            <div className="p-4 sm:p-6 lg:max-h-[540px] lg:overflow-y-auto">
              {/* TAB 1: STEP-BY-STEP LIGHTING GUIDE */}
              {effectiveDeckTab === 'steps' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between text-xs text-[#57534E]">
                    <span>{t.menorah.checklistLabel(night)}</span>
                    <span>
                      {t.menorah.blessingsTonight(includeShehecheyanu ? 3 : 2)}
                    </span>
                  </div>

                  <ol className="space-y-4">
                    {localizedSteps.map((stepObj, idx) => {
                      const stepNum = idx + 1;
                      const done =
                        stepNum === 1
                          ? shamashLit
                          : stepNum === 2
                          ? litSlots.length > 0
                          : allCandlesLit;
                      const isCurrent = currentStepNumber === stepNum && !allCandlesLit;
                      return (
                        <li
                          key={stepObj.num}
                          className={`pb-4 border-b border-[#EFEAE0] last:border-b-0 last:pb-0 transition-opacity ${
                            done ? 'opacity-85' : 'opacity-100'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <span
                              className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 tabular-nums ${
                                done
                                  ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                                  : isCurrent
                                  ? 'bg-[#D98218] text-white'
                                  : 'bg-[#EFEAE0] text-[#57534E]'
                              }`}
                            >
                              {done ? <Check className="w-3.5 h-3.5" /> : stepNum}
                            </span>
                            <div>
                              <h3 className="text-sm font-semibold text-[#1C1917] font-sans">
                                {stepObj.title}
                              </h3>
                              <p className="mt-1 text-sm text-[#57534E] leading-relaxed">
                                {stepObj.text}
                              </p>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ol>

                  {/* Quick Blessing Preview + Link to Full Text */}
                  <div className="pt-4 border-t border-[#E2DBD0] space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-[#57534E]">
                        {cardCopy.firstBlessingPrefix} ({localizedNusach.label})
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveTab('blessings')}
                        className="text-xs font-medium text-[#1D3B6E] hover:underline cursor-pointer shrink-0"
                      >
                        {t.menorah.viewAllBlessings}
                      </button>
                    </div>
                    <p
                      className="font-hebrew text-[#1C1917]"
                      style={hebrewBrachaStyle}
                      dir="rtl"
                    >
                      {localizedBlessings[0].hebrew}
                    </p>
                    <p
                      className="text-[#57534E] italic"
                      style={translitBrachaStyle}
                      dir="ltr"
                    >
                      {localizedBlessings[0].transliteration}
                    </p>
                    {localizedBlessings[0].translation && (
                      <p className="text-[#292524]" style={translationBrachaStyle}>
                        {localizedBlessings[0].translation}
                      </p>
                    )}
                  </div>

                  {/* Shehecheyanu Option for Nights 2-8 */}
                  {night > 1 && (
                    <label className="flex items-center gap-2.5 pt-2 text-xs text-[#44403C] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={firstTimeThisYear}
                        onChange={(e) => setFirstTimeThisYear(e.target.checked)}
                        className="w-4 h-4 accent-[#1D3B6E] rounded cursor-pointer"
                      />
                      <span>{t.menorah.firstTimeCheckbox}</span>
                    </label>
                  )}
                </div>
              )}

              {/* TAB 2: FULL BLESSINGS, HANEIROT HALALU & MAOZ TZUR */}
              {effectiveDeckTab === 'blessings' && (
                <div className="space-y-6">
                  {!isBeginner && (
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EFEAE0]">
                      <span className="text-xs font-medium text-[#57534E]">
                        {t.menorah.displayAll}
                      </span>
                      <div className="inline-flex p-0.5 bg-[#EFEAE0] rounded-md text-xs">
                        {(
                          [
                            { id: 'all', label: t.menorah.displayAll },
                            { id: 'hebrew', label: t.menorah.displayHebrew },
                            ...(hasSeparateTranslation
                              ? [{ id: 'english' as const, label: t.menorah.displayEnglish }]
                              : []),
                          ] as Array<{ id: 'all' | 'hebrew' | 'english'; label: string }>
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setBlessingLang(opt.id)}
                            className={`px-2.5 py-1 rounded font-medium cursor-pointer transition-colors ${
                              (effectiveBlessingLang === opt.id ||
                                (!hasSeparateTranslation && effectiveBlessingLang === 'english' && opt.id === 'all'))
                                ? 'bg-white text-[#1C1917] shadow-xs'
                                : 'text-[#57534E] hover:text-[#1C1917]'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Compact Font Size, Tracking & Leading Sliders + Reading Presets */}
                  <div className="rounded-xl border border-[#E2DBD0] bg-[#F9F6F0] p-3.5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1C1917]">
                        <Type className="w-3.5 h-3.5 text-[#1D3B6E]" />
                        <span>{typoUi.shortTitle}</span>
                      </span>
                      <div className="flex flex-wrap items-center gap-1">
                        {(
                          [
                            { label: typoUi.compact, size: 90, track: 0, lead: 1.6 },
                            { label: typoUi.comfortable, size: 105, track: 0, lead: 1.85 },
                            { label: typoUi.largePrint, size: 135, track: 0.02, lead: 2.15 },
                          ] as const
                        ).map((preset) => {
                          const active =
                            siddurFontScale === preset.size &&
                            Math.abs(siddurLeading - preset.lead) < 0.05;
                          return (
                            <button
                              key={preset.label}
                              type="button"
                              onClick={() => {
                                setSiddurFontScale(preset.size);
                                setSiddurTracking(preset.track);
                                setSiddurLeading(preset.lead);
                              }}
                              className={`px-2 py-1 text-[11px] font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                                active
                                  ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                                  : 'bg-white text-[#57534E] border border-[#E2DBD0] hover:text-[#1C1917]'
                              }`}
                            >
                              {preset.label}
                            </button>
                          );
                        })}
                        {siddurTypoCustomized && (
                          <button
                            type="button"
                            onClick={resetSiddurTypography}
                            className="inline-flex items-center gap-1 px-1.5 py-1 text-[11px] font-medium text-[#1D3B6E] hover:underline cursor-pointer"
                          >
                            <RotateCcw className="w-3 h-3" />
                            <span>{typoUi.reset}</span>
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <label className="block space-y-1">
                        <span className="flex items-center justify-between text-[11px] font-medium text-[#57534E]">
                          <span>{typoUi.fontSize}</span>
                          <span className="tabular-nums text-[#1C1917]">{siddurFontScale}%</span>
                        </span>
                        <input
                          type="range"
                          min={85}
                          max={160}
                          step={5}
                          value={siddurFontScale}
                          onChange={(e) => setSiddurFontScale(Number(e.target.value))}
                          className="w-full h-2 accent-[#1D3B6E] cursor-pointer touch-manipulation"
                        />
                      </label>
                      <label className="block space-y-1">
                        <span className="flex items-center justify-between text-[11px] font-medium text-[#57534E]">
                          <span>{typoUi.tracking}</span>
                          <span className="tabular-nums text-[#1C1917]">
                            {siddurTracking > 0 ? `+${siddurTracking.toFixed(2)}` : siddurTracking.toFixed(2)}em
                          </span>
                        </span>
                        <input
                          type="range"
                          min={-0.02}
                          max={0.12}
                          step={0.01}
                          value={siddurTracking}
                          onChange={(e) => setSiddurTracking(Number(e.target.value))}
                          className="w-full h-2 accent-[#1D3B6E] cursor-pointer touch-manipulation"
                        />
                      </label>
                      <label className="block space-y-1">
                        <span className="flex items-center justify-between text-[11px] font-medium text-[#57534E]">
                          <span>{typoUi.leading}</span>
                          <span className="tabular-nums text-[#1C1917]">{siddurLeading.toFixed(2)}</span>
                        </span>
                        <input
                          type="range"
                          min={1.35}
                          max={2.5}
                          step={0.05}
                          value={siddurLeading}
                          onChange={(e) => setSiddurLeading(Number(e.target.value))}
                          className="w-full h-2 accent-[#1D3B6E] cursor-pointer touch-manipulation"
                        />
                      </label>
                    </div>
                  </div>

                  {visibleBlessings.map((blessing, idx) => {
                    const effectiveView =
                      !hasSeparateTranslation && effectiveBlessingLang === 'english'
                        ? 'all'
                        : effectiveBlessingLang;
                    return (
                      <div
                        key={blessing.id}
                        className="pb-5 border-b border-[#EFEAE0] space-y-3"
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="text-base font-serif font-medium text-[#1C1917]">
                            0{idx + 1}. {blessing.title}
                          </h3>
                          <span className="text-xs text-[#57534E] shrink-0">
                            {blessing.nightRule}
                          </span>
                        </div>
                        {(effectiveView === 'all' || effectiveView === 'hebrew') && (
                          <p
                            className="font-hebrew text-[#1C1917]"
                            style={hebrewBrachaStyle}
                            dir="rtl"
                          >
                            {blessing.hebrew}
                          </p>
                        )}
                        {effectiveView === 'all' && (
                          <p
                            className="text-[#57534E] italic"
                            style={translitBrachaStyle}
                            dir="ltr"
                          >
                            {blessing.transliteration}
                          </p>
                        )}
                        {(effectiveView === 'all' || effectiveView === 'english') &&
                          blessing.translation && (
                            <p className="text-[#292524]" style={translationBrachaStyle}>
                              {blessing.translation}
                            </p>
                          )}
                      </div>
                    );
                  })}

                  {/* Haneirot Halalu */}
                  <div className="pb-5 border-b border-[#EFEAE0] space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-serif font-medium text-[#1C1917]">
                        {localizedHaneirot.title} ({localizedNusach.shortLabel})
                      </h3>
                      <button
                        type="button"
                        onClick={() => onPlayTrack('haneirot-halalu')}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D3B6E] hover:underline cursor-pointer shrink-0"
                      >
                        <Music className="w-3.5 h-3.5" />
                        {cardCopy.playMelody}
                      </button>
                    </div>
                    {(effectiveBlessingLang === 'all' ||
                      effectiveBlessingLang === 'hebrew' ||
                      !hasSeparateTranslation) && (
                      <p
                        className="font-hebrew text-[#1C1917]"
                        style={hebrewBrachaStyle}
                        dir="rtl"
                      >
                        {localizedHaneirot.hebrew}
                      </p>
                    )}
                    {effectiveBlessingLang === 'all' && (
                      <p
                        className="text-[#57534E] italic"
                        style={translitBrachaStyle}
                        dir="ltr"
                      >
                        {localizedHaneirot.transliteration}
                      </p>
                    )}
                    {(effectiveBlessingLang === 'all' || effectiveBlessingLang === 'english') &&
                      localizedHaneirot.translation && (
                        <p className="text-[#292524]" style={translationBrachaStyle}>
                          {localizedHaneirot.translation}
                        </p>
                      )}
                  </div>

                  {/* Maoz Tzur */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-serif font-medium text-[#1C1917]">
                        {localizedMaozTzur.title}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onPlayTrack('maoz-tzur')}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D3B6E] hover:underline cursor-pointer shrink-0"
                      >
                        <Music className="w-3.5 h-3.5" />
                        {cardCopy.playMelody}
                      </button>
                    </div>
                    {localizedMaozTzur.stanzas.map((stanza) => (
                      <div key={stanza.label} className="space-y-2.5">
                        <p className="text-xs font-medium text-[#57534E]">{stanza.label}</p>
                        {(effectiveBlessingLang === 'all' ||
                          effectiveBlessingLang === 'hebrew' ||
                          !hasSeparateTranslation) && (
                          <p
                            className="font-hebrew text-[#1C1917]"
                            style={hebrewBrachaStyle}
                            dir="rtl"
                          >
                            {stanza.hebrew}
                          </p>
                        )}
                        {effectiveBlessingLang === 'all' && (
                          <p
                            className="text-[#57534E] italic"
                            style={translitBrachaStyle}
                            dir="ltr"
                          >
                            {stanza.transliteration}
                          </p>
                        )}
                        {(effectiveBlessingLang === 'all' || effectiveBlessingLang === 'english') &&
                          stanza.translation && (
                            <p className="text-[#292524]" style={translationBrachaStyle}>
                              {stanza.translation}
                            </p>
                          )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: TRADITION CUSTOMS & LAWS (Advanced Mode) */}
              {effectiveDeckTab === 'laws' && (
                <div className="space-y-5">
                  <div className="p-4 rounded-xl bg-[#F9F6F0] border border-[#E2DBD0] space-y-2">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-xs font-semibold text-[#1D3B6E]">
                        {localizedNusach.label}
                      </p>
                      <span className="font-hebrew text-sm text-[#57534E]" dir="rtl">
                        {activeNusach.hebrewLabel}
                      </span>
                    </div>
                    <p className="text-xs text-[#44403C] leading-relaxed">
                      {localizedNusach.customSummary}
                    </p>
                    <p className="text-xs text-[#44403C] leading-relaxed">
                      <strong className="text-[#1C1917]">{cardCopy.householdCustomLabel}:</strong>{' '}
                      {localizedNusach.householdRule}
                    </p>
                    <p className="text-xs text-[#44403C] leading-relaxed">
                      <strong className="text-[#1C1917]">{cardCopy.timingLabel}:</strong>{' '}
                      {localizedNusach.lightingTimeNote}
                    </p>
                  </div>

                  {localizedLaws.map((law, idx) => (
                    <article
                      key={law.id}
                      className="pb-5 border-b border-[#EFEAE0] last:border-b-0 last:pb-0"
                    >
                      <p className="text-xs text-[#57534E] mb-1">
                        0{idx + 1} · {law.summary}
                      </p>
                      <h3 className="text-base font-serif font-medium text-[#1C1917] mb-1.5">
                        {law.title}
                      </h3>
                      <p className="text-sm text-[#44403C] leading-relaxed">
                        {law.detail}
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {!isBeginner ? (
          <>
            {/* Local Candle-Lighting Times & Live Countdown */}
            <ZmanimWidget selectedNight={night} onSelectNight={setNight} />

            {/* Interactive Halachic Quick-Check ("What if...?") */}
            <HalachicQuickCheck />
          </>
        ) : (
          onSwitchToAdvanced && (
            <div className="mt-8 pt-5 border-t border-[#E2DBD0] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-[#57534E]">
              <p>
                Want local candle-lighting times (Zmanim), Nusach customs (Chabad, Ashkenaz,
                Sephardi, Yemenite), or Halachic Q&amp;A?
              </p>
              <button
                type="button"
                onClick={onSwitchToAdvanced}
                className="inline-flex items-center justify-center px-3.5 min-h-[40px] py-2 text-xs font-medium rounded-lg border border-[#1D3B6E]/30 bg-white text-[#1D3B6E] hover:bg-[#1D3B6E] hover:text-[#F9F6F0] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
              >
                Switch to Advanced Mode
              </button>
            </div>
          )
        )}
        </>
        )}

        {/* Complete Side-by-Side Hebrew & Translated Candle Lighting Siddur Guide */}
        {showSiddur && (
        <div
          id="blessings-guide"
          className={showMenorah ? 'mt-14 pt-12 border-t border-[#E2DBD0]' : ''}
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-widest uppercase text-[#57534E] mb-2">
                {isBeginner ? t.menorah.siddurKicker : `${t.menorah.siddurKicker} · ${localizedNusach.label}`}
              </p>
              <h3 className="text-2xl lg:text-3xl font-serif font-medium text-[#1C1917] tracking-tight">
                {t.menorah.siddurHeading}
              </h3>
              <p className="mt-2 text-sm text-[#57534E] leading-relaxed">
                {t.menorah.siddurDesc}
              </p>
            </div>

            {!isBeginner && (
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 w-full lg:w-auto">
                {/* Nusach Switcher */}
                <div
                  className="grid grid-cols-2 sm:inline-flex sm:flex-wrap items-center p-1 bg-[#EFEAE0] rounded-xl sm:rounded-lg border border-[#E2DBD0] gap-1"
                  role="group"
                  aria-label={t.menorah.selectNusach}
                >
                  {NUSACH_ORDER.map((id) => {
                    const cfgInfo = getLocalizedNusachInfo(id, lang);
                    const active = nusach === id;
                    return (
                      <button
                        key={`siddur-${id}`}
                        type="button"
                        onClick={() => setNusach(id)}
                        className={`px-3 min-h-[40px] sm:min-h-0 py-1.5 text-xs font-medium rounded-lg sm:rounded-md transition-colors whitespace-nowrap cursor-pointer touch-manipulation ${
                          active
                            ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                            : 'text-[#57534E] hover:text-[#1C1917]'
                        }`}
                      >
                        {cfgInfo.shortLabel}
                      </button>
                    );
                  })}
                </div>

                {/* Language Display Switcher */}
                <div
                  className={`grid ${hasSeparateTranslation ? 'grid-cols-3' : 'grid-cols-2'} sm:inline-flex items-center p-1 bg-[#EFEAE0] rounded-xl sm:rounded-lg border border-[#E2DBD0] gap-1 sm:gap-0`}
                  role="group"
                  aria-label="Language view for blessings and prayers"
                >
                  {(
                    [
                      { id: 'all', label: t.menorah.displayAll },
                      { id: 'hebrew', label: t.menorah.displayHebrew },
                      ...(hasSeparateTranslation
                        ? [{ id: 'english' as const, label: t.menorah.displayEnglish }]
                        : []),
                    ] as Array<{ id: 'all' | 'hebrew' | 'english'; label: string }>
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setBlessingLang(opt.id)}
                      className={`px-2.5 sm:px-3 min-h-[40px] sm:min-h-0 py-1.5 text-xs font-medium rounded-lg sm:rounded-md transition-colors whitespace-nowrap cursor-pointer touch-manipulation ${
                        (blessingLang === opt.id ||
                          (!hasSeparateTranslation && blessingLang === 'english' && opt.id === 'all'))
                          ? 'bg-white text-[#1D3B6E] shadow-xs'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      <span className="truncate">{opt.label}</span>
                    </button>
                  ))}
                </div>

                {/* Jump to Printable Blessing Card Generator */}
                {onOpenChapter && sectionView === 'siddur' ? (
                  <button
                    type="button"
                    onClick={() => onOpenChapter('card')}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[44px] sm:min-h-0 py-2 text-xs font-medium rounded-xl sm:rounded-lg bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    {t.menorah.downloadBlessingCard}
                  </button>
                ) : (
                  <a
                    href="#blessing-card-studio"
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[44px] sm:min-h-0 py-2 text-xs font-medium rounded-xl sm:rounded-lg bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] transition-colors whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" />
                    {t.menorah.downloadBlessingCard}
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Clean Single-Row Prayer Filter & Reading Tools */}
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E2DBD0]">
            {!isBeginner ? (
              <div
                className="flex items-center gap-1 overflow-x-auto no-scrollbar p-1 bg-[#EFEAE0] rounded-lg border border-[#E2DBD0]"
                role="tablist"
                aria-label="Choose prayer section"
              >
                {(
                  [
                    { id: 'blessings', label: cardCopy.tabBlessings },
                    { id: 'haneirot', label: cardCopy.tabHaneirot },
                    ...(activeNusach.showPsalm30 ? [{ id: 'psalm30', label: cardCopy.tabPsalm30 }] : []),
                    { id: 'maoz', label: cardCopy.tabMaoz },
                    { id: 'all', label: cardCopy.tabAll },
                  ] as Array<{ id: 'blessings' | 'haneirot' | 'psalm30' | 'maoz' | 'all'; label: string }>
                ).map((tab) => {
                  const active =
                    siddurPrayerTab === tab.id ||
                    (siddurPrayerTab === 'psalm30' && !activeNusach.showPsalm30 && tab.id === 'blessings');
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSiddurPrayerTab(tab.id)}
                      className={`px-3 min-h-[38px] sm:min-h-0 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer touch-manipulation ${
                        active
                          ? 'bg-white text-[#1D3B6E] shadow-xs'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="text-xs font-medium text-[#57534E]">
                Essential Candle Blessings &amp; Haneirot Halalu — Hebrew, pronunciation &amp; translation
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setNightModeOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 min-h-[38px] py-1.5 text-xs font-medium rounded-lg bg-[#111D36] text-[#FDE68A] hover:bg-[#192B4F] transition-colors whitespace-nowrap cursor-pointer"
              >
                <Moon className="w-3.5 h-3.5" />
                <span>At the Menorah Mode</span>
              </button>

              <button
                type="button"
                onClick={() => setReadAlongOpen((v) => !v)}
                aria-pressed={readAlongOpen}
                className={`inline-flex items-center gap-1.5 px-3 min-h-[38px] py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                  readAlongOpen
                    ? 'bg-[#1D3B6E] text-[#F9F6F0] border-[#1D3B6E]'
                    : 'bg-white text-[#1C1917] border-[#D6CEBE] hover:border-[#1D3B6E]'
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Read-Along Coach</span>
              </button>

              <button
                type="button"
                onClick={() => triggerPrintPocketBlessings(nusach)}
                className="inline-flex items-center gap-1.5 px-3 min-h-[38px] py-1.5 text-xs font-medium rounded-lg border bg-white text-[#1C1917] border-[#D6CEBE] hover:border-[#1D3B6E] transition-colors whitespace-nowrap cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-[#B86F14]" />
                <span>{getPocketPrintLabel(lang)}</span>
              </button>

              {!isBeginner && (
                <>
                  <button
                    type="button"
                    onClick={onOpenFontStudio}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D3B6E] hover:underline whitespace-nowrap cursor-pointer py-1"
                  >
                    <Type className="w-3.5 h-3.5" />
                    {t.menorah.tryCustomStudio}
                  </button>

                  <ShareModuleButton
                    target={{
                      chapter: 'siddur',
                      sub: readAlongOpen ? 'read-along' : siddurPrayerTab,
                      anchor: 'blessings-guide',
                    }}
                    title={readAlongOpen ? 'Blessing Read-Along Coach' : t.menorah.siddurHeading}
                    variant="subtle"
                  />
                </>
              )}
            </div>
          </div>

          {readAlongOpen && <BlessingReadAlong nusach={nusach} />}

          {/* Live Brachos & Translation Typography Sliders + One-Tap Reading Presets */}
          <div className="mb-6 rounded-2xl border border-[#E2DBD0] bg-white px-4 sm:px-5 py-4 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Type className="w-4 h-4 text-[#1D3B6E] shrink-0" aria-hidden="true" />
                <span className="text-xs sm:text-sm font-medium text-[#1C1917]">
                  {typoUi.title}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { label: typoUi.compact, size: 90, track: 0, lead: 1.6 },
                    { label: typoUi.comfortable, size: 105, track: 0, lead: 1.85 },
                    { label: typoUi.largePrint, size: 135, track: 0.02, lead: 2.15 },
                  ] as const
                ).map((preset) => {
                  const active =
                    siddurFontScale === preset.size &&
                    Math.abs(siddurLeading - preset.lead) < 0.05;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => {
                        setSiddurFontScale(preset.size);
                        setSiddurTracking(preset.track);
                        setSiddurLeading(preset.lead);
                      }}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                          : 'bg-[#F9F6F0] text-[#57534E] border border-[#E2DBD0] hover:text-[#1C1917]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
                {siddurTypoCustomized && (
                  <button
                    type="button"
                    onClick={resetSiddurTypography}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md text-[#1D3B6E] hover:bg-[#F9F6F0] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{typoUi.reset}</span>
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
              <label className="block space-y-1.5">
                <span className="flex items-center justify-between text-xs font-medium text-[#57534E]">
                  <span>{typoUi.fontSize}</span>
                  <span className="tabular-nums font-semibold text-[#1C1917]">
                    {siddurFontScale}%
                  </span>
                </span>
                <input
                  type="range"
                  min={85}
                  max={160}
                  step={5}
                  value={siddurFontScale}
                  onChange={(e) => setSiddurFontScale(Number(e.target.value))}
                  aria-label="Adjust brachos and translation font size"
                  className="w-full h-2 bg-[#EFEAE0] rounded-lg accent-[#1D3B6E] cursor-pointer touch-manipulation"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="flex items-center justify-between text-xs font-medium text-[#57534E]">
                  <span>{typoUi.trackingFull}</span>
                  <span className="tabular-nums font-semibold text-[#1C1917]">
                    {siddurTracking > 0
                      ? `+${siddurTracking.toFixed(2)}`
                      : siddurTracking.toFixed(2)}
                    em
                  </span>
                </span>
                <input
                  type="range"
                  min={-0.02}
                  max={0.12}
                  step={0.01}
                  value={siddurTracking}
                  onChange={(e) => setSiddurTracking(Number(e.target.value))}
                  aria-label="Adjust letter spacing tracking"
                  className="w-full h-2 bg-[#EFEAE0] rounded-lg accent-[#1D3B6E] cursor-pointer touch-manipulation"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="flex items-center justify-between text-xs font-medium text-[#57534E]">
                  <span>{typoUi.leadingFull}</span>
                  <span className="tabular-nums font-semibold text-[#1C1917]">
                    {siddurLeading.toFixed(2)}
                  </span>
                </span>
                <input
                  type="range"
                  min={1.35}
                  max={2.5}
                  step={0.05}
                  value={siddurLeading}
                  onChange={(e) => setSiddurLeading(Number(e.target.value))}
                  aria-label="Adjust line spacing leading"
                  className="w-full h-2 bg-[#EFEAE0] rounded-lg accent-[#1D3B6E] cursor-pointer touch-manipulation"
                />
              </label>
            </div>
          </div>

          <div className="space-y-8">
            {/* Part 1: The Three Candle Lighting Blessings */}
            {(isBeginner ||
              siddurPrayerTab === 'all' ||
              siddurPrayerTab === 'blessings' ||
              (siddurPrayerTab === 'psalm30' && !activeNusach.showPsalm30)) && (
            <div className="bg-white rounded-2xl border border-[#E2DBD0] overflow-hidden">
              <div className="px-4 sm:px-6 py-4 bg-[#F9F6F0]/70 border-b border-[#E2DBD0] flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h4 className="text-base sm:text-lg font-serif font-medium text-[#1C1917]">
                    01. {cardCopy.blessingsHeading} ({localizedNusach.label})
                  </h4>
                  <p className="text-xs text-[#57534E]">
                    {cardCopy.blessingsSubheading}
                  </p>
                </div>
                <span className="font-hebrew text-base text-[#1D3B6E]" dir="rtl">
                  {activeNusach.hebrewLabel}
                </span>
              </div>

              <div className="divide-y divide-[#EFEAE0]">
                {localizedBlessings.map((blessing, idx) => {
                  const effectiveView =
                    !hasSeparateTranslation && effectiveBlessingLang === 'english'
                      ? 'all'
                      : effectiveBlessingLang;
                  const showTranslationCol =
                    Boolean(blessing.translation) &&
                    (effectiveView === 'all' || effectiveView === 'english');
                  return (
                    <div
                      key={`full-${nusach}-${blessing.id}`}
                      className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-start"
                    >
                      <div className="lg:col-span-3">
                        <p className="text-xs font-medium text-[#B86F14]">
                          {cardCopy.blessingNum(idx + 1)}
                        </p>
                        <h5 className="text-base font-serif font-medium text-[#1C1917] mt-0.5">
                          {blessing.subtitle}
                        </h5>
                        <p className="text-xs text-[#57534E] mt-1">
                          {blessing.nightRule}
                        </p>
                      </div>

                      <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                        {(effectiveView === 'all' || effectiveView === 'hebrew') && (
                          <div className={!showTranslationCol ? 'md:col-span-2' : ''}>
                            <p
                              className="font-hebrew text-[#1C1917]"
                              style={hebrewBrachaStyle}
                              dir="rtl"
                            >
                              {blessing.hebrew}
                            </p>
                            {effectiveView === 'all' && (
                              <p
                                className="mt-3 text-[#57534E] italic"
                                style={translitBrachaStyle}
                                dir="ltr"
                              >
                                {blessing.transliteration}
                              </p>
                            )}
                          </div>
                        )}
                        {showTranslationCol && (
                          <div className={effectiveView === 'english' ? 'md:col-span-2' : ''}>
                            <p className="text-[#292524]" style={translationBrachaStyle}>
                              {blessing.translation}
                            </p>
                            {effectiveView === 'english' && (
                              <p
                                className="mt-3 text-[#57534E] italic"
                                style={translitBrachaStyle}
                                dir="ltr"
                              >
                                {blessing.transliteration}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            )}

            {/* Part 2: Haneirot Halalu */}
            {(isBeginner || siddurPrayerTab === 'all' || siddurPrayerTab === 'haneirot') && (() => {
              const effectiveView =
                !hasSeparateTranslation && effectiveBlessingLang === 'english'
                  ? 'all'
                  : effectiveBlessingLang;
              const showTranslationCol =
                Boolean(localizedHaneirot.translation) &&
                (effectiveView === 'all' || effectiveView === 'english');
              return (
              <div className="bg-white rounded-2xl border border-[#E2DBD0] overflow-hidden">
                <div className="px-6 py-4 bg-[#F9F6F0]/70 border-b border-[#E2DBD0] flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h4 className="text-lg font-serif font-medium text-[#1C1917]">
                      02. {cardCopy.haneirotHeading} ({localizedNusach.shortLabel})
                    </h4>
                    <p className="text-xs text-[#57534E]">
                      {localizedHaneirot.subtitle}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-hebrew text-base text-[#1D3B6E]" dir="rtl">הַנֵּרוֹת הַלָּלוּ</span>
                    <button
                      type="button"
                      onClick={() => onPlayTrack('haneirot-halalu')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Music className="w-3.5 h-3.5" />
                      {cardCopy.playMelody}
                    </button>
                  </div>
                </div>

                <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                  {(effectiveView === 'all' || effectiveView === 'hebrew') && (
                    <div className={!showTranslationCol ? 'md:col-span-2' : ''}>
                      <p
                        className="font-hebrew text-[#1C1917]"
                        style={hebrewBrachaStyle}
                        dir="rtl"
                      >
                        {localizedHaneirot.hebrew}
                      </p>
                      {effectiveView === 'all' && (
                        <p
                          className="mt-3 text-[#57534E] italic"
                          style={translitBrachaStyle}
                          dir="ltr"
                        >
                          {localizedHaneirot.transliteration}
                        </p>
                      )}
                    </div>
                  )}
                  {showTranslationCol && (
                    <div className={effectiveView === 'english' ? 'md:col-span-2' : ''}>
                      <p className="text-[#292524]" style={translationBrachaStyle}>
                        {localizedHaneirot.translation}
                      </p>
                      {effectiveView === 'english' && (
                        <p
                          className="mt-3 text-[#57534E] italic"
                          style={translitBrachaStyle}
                          dir="ltr"
                        >
                          {localizedHaneirot.transliteration}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
              );
            })()}

            {/* Optional Part 2b: Psalm 30 (Mizmor Shir Chanukat HaBayit) for Sephardi & Yemenite */}
            {!isBeginner &&
              activeNusach.showPsalm30 &&
              (siddurPrayerTab === 'all' || siddurPrayerTab === 'psalm30') && (() => {
              const effectiveView =
                !hasSeparateTranslation && effectiveBlessingLang === 'english'
                  ? 'all'
                  : effectiveBlessingLang;
              const showTranslationCol =
                Boolean(localizedPsalm30.translation) &&
                (effectiveView === 'all' || effectiveView === 'english');
              return (
              <div className="bg-white rounded-2xl border border-[#E2DBD0] overflow-hidden">
                <div className="px-6 py-4 bg-[#F9F6F0]/70 border-b border-[#E2DBD0] flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h4 className="text-lg font-serif font-medium text-[#1C1917]">
                      {cardCopy.psalm30Heading}
                    </h4>
                    <p className="text-xs text-[#57534E]">{localizedPsalm30.subtitle}</p>
                  </div>
                  <span className="font-hebrew text-base text-[#1D3B6E]" dir="rtl">מִזְמוֹר שִׁיר חֲנֻכַּת הַבַּיִת</span>
                </div>

                <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                  {(effectiveView === 'all' || effectiveView === 'hebrew') && (
                    <div className={!showTranslationCol ? 'md:col-span-2' : ''}>
                      <p
                        className="font-hebrew text-[#1C1917]"
                        style={hebrewBrachaStyle}
                        dir="rtl"
                      >
                        {localizedPsalm30.hebrew}
                      </p>
                      {effectiveView === 'all' && (
                        <p
                          className="mt-3 text-[#57534E] italic"
                          style={translitBrachaStyle}
                          dir="ltr"
                        >
                          {localizedPsalm30.transliteration}
                        </p>
                      )}
                    </div>
                  )}
                  {showTranslationCol && (
                    <div className={effectiveView === 'english' ? 'md:col-span-2' : ''}>
                      <p className="text-[#292524]" style={translationBrachaStyle}>
                        {localizedPsalm30.translation}
                      </p>
                      {effectiveView === 'english' && (
                        <p
                          className="mt-3 text-[#57534E] italic"
                          style={translitBrachaStyle}
                          dir="ltr"
                        >
                          {localizedPsalm30.transliteration}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
              );
            })()}

            {/* Part 3: Complete Maoz Tzur (All 6 Stanzas · Advanced Mode) */}
            {!isBeginner && (siddurPrayerTab === 'all' || siddurPrayerTab === 'maoz') && (
            <div className="bg-white rounded-2xl border border-[#E2DBD0] overflow-hidden">
              <div className="px-6 py-4 bg-[#F9F6F0]/70 border-b border-[#E2DBD0] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="text-lg font-serif font-medium text-[#1C1917]">
                    03. {cardCopy.maozHeading}
                  </h4>
                  <p className="text-xs text-[#57534E]">
                    {localizedMaozTzur.subtitle}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-hebrew text-base text-[#1D3B6E]" dir="rtl">מָעוֹז צוּר</span>
                  <button
                    type="button"
                    onClick={() => onPlayTrack('maoz-tzur')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Music className="w-3.5 h-3.5" />
                    {cardCopy.playMaozTzur}
                  </button>
                </div>
              </div>

              <div className="divide-y divide-[#EFEAE0]">
                {localizedMaozTzur.stanzas.map((stanza, idx) => {
                  const effectiveView =
                    !hasSeparateTranslation && blessingLang === 'english' ? 'all' : blessingLang;
                  const showTranslationCol =
                    Boolean(stanza.translation) &&
                    (effectiveView === 'all' || effectiveView === 'english');
                  return (
                    <div key={stanza.label} className="p-4 sm:p-6 space-y-3">
                      <p className="text-xs font-medium text-[#B86F14]">
                        0{idx + 1} · {stanza.label}
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-start">
                        {(effectiveView === 'all' || effectiveView === 'hebrew') && (
                          <div className={!showTranslationCol ? 'md:col-span-2' : ''}>
                            <p
                              className="font-hebrew text-[#1C1917]"
                              style={hebrewBrachaStyle}
                              dir="rtl"
                            >
                              {stanza.hebrew}
                            </p>
                            {effectiveView === 'all' && (
                              <p
                                className="mt-3 text-[#57534E] italic"
                                style={translitBrachaStyle}
                                dir="ltr"
                              >
                                {stanza.transliteration}
                              </p>
                            )}
                          </div>
                        )}
                        {showTranslationCol && (
                          <div className={effectiveView === 'english' ? 'md:col-span-2' : ''}>
                            <p className="text-[#292524]" style={translationBrachaStyle}>
                              {stanza.translation}
                            </p>
                            {effectiveView === 'english' && (
                              <p
                                className="mt-3 text-[#57534E] italic"
                                style={translitBrachaStyle}
                                dir="ltr"
                              >
                                {stanza.transliteration}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            )}

            {/* Quiet Beginner Unlock Row for Full Siddur & Printable Cards */}
            {isBeginner && onSwitchToAdvanced && (
              <div className="pt-5 border-t border-[#E2DBD0] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-[#57534E]">
                <p>
                  Looking for all 6 stanzas of Maoz Tzur, Psalm 30, 4 Nusach variants, or Printable
                  10-Language Blessing Cards?
                </p>
                <button
                  type="button"
                  onClick={onSwitchToAdvanced}
                  className="inline-flex items-center justify-center px-3.5 min-h-[40px] py-2 text-xs font-medium rounded-lg border border-[#1D3B6E]/30 bg-white text-[#1D3B6E] hover:bg-[#1D3B6E] hover:text-[#F9F6F0] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
                >
                  Switch to Advanced Mode
                </button>
              </div>
            )}
          </div>
        </div>
        )}
        </div>
        )}

        {/* Printable & Downloadable Blessing Card Generator */}
        {showCard && (
          <div className={!showMenorah && !showSiddur ? '-mt-14 [&>#blessing-card-studio]:border-t-0 [&>#blessing-card-studio]:pt-0' : ''}>
            <BlessingCardStudio
              nusach={nusach}
              onChangeNusach={setNusach}
              siteFont={siteFont}
              previewSiteFont={previewSiteFont}
              onChangeSiteFont={onChangeSiteFont}
              onPreviewSiteFont={onPreviewSiteFont}
              hebrewFont={hebrewFont}
              previewHebrewFont={previewHebrewFont}
              onChangeHebrewFont={onChangeHebrewFont}
              onPreviewHebrewFont={onPreviewHebrewFont}
              requestedStudioMode={
                requestedSub === 'greeting' || requestedSub === 'blessing'
                  ? requestedSub
                  : null
              }
            />
          </div>
        )}
      </div>

      <AtTheMenorahModal
        isOpen={nightModeOpen}
        onClose={() => setNightModeOpen(false)}
        night={night}
        onChangeNight={setNight}
        nusach={nusach}
        hebrewFont={previewHebrewFont ?? hebrewFont}
        includeShehecheyanu={includeShehecheyanu}
        onToggleShehecheyanu={() => setFirstTimeThisYear((v) => !v)}
      />

      <GuidedLightingModal
        isOpen={guidedFlowOpen}
        onClose={() => setGuidedFlowOpen(false)}
        night={night}
        onChangeNight={setNight}
        nusach={nusach}
        hebrewFont={previewHebrewFont ?? hebrewFont}
        onPlayMaozTzur={() => onPlayTrack('maoz-tzur')}
      />

      <TonightShareCardModal
        isOpen={shareCardOpen}
        onClose={() => setShareCardOpen(false)}
        night={night}
      />
    </section>
  );
}
