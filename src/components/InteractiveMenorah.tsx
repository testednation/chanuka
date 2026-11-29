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
} from 'lucide-react';
import {
  CHABAD_LAWS,
  HEBREW_FONTS,
  HEBREW_FONT_ORDER,
  HebrewFontId,
  MAOZ_TZUR,
  NUSACH_CONFIGS,
  NUSACH_ORDER,
  NusachId,
  PSALM_30,
  SITE_FONTS,
  SITE_FONT_ORDER,
  SiteFontId,
} from '../data/chanukahData';
import { BlessingCardStudio } from './BlessingCardStudio';

interface InteractiveMenorahProps {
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
}: InteractiveMenorahProps) {
  const [night, setNight] = useState<number>(1);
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
  const visibleBlessings = activeNusach.blessings.filter(
    (b) => !b.onlyNightOne || includeShehecheyanu
  );

  // Subtle glow ambient intensity based on lit flames
  const totalFlamesLit = (shamashLit ? 1 : 0) + litSlots.length;
  const ambientGlowOpacity = Math.min(0.45, totalFlamesLit * 0.05);

  const effectiveHebrewFont = HEBREW_FONTS[previewHebrewFont ?? hebrewFont];
  const effectiveSiteFont = SITE_FONTS[previewSiteFont ?? siteFont];
  const isPreviewingFonts = previewSiteFont !== null || previewHebrewFont !== null;

  return (
    <section
      id="candle-guide"
      className={`py-12 sm:py-16 lg:py-24 scroll-mt-4 md:scroll-mt-16 border-t border-[#E2DBD0] print:py-0 print:border-0 ${effectiveHebrewFont.className}`}
      aria-labelledby="candle-guide-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 print:max-w-none print:px-0">
        <div className="no-print">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <p className="text-[11px] sm:text-xs font-medium tracking-widest uppercase text-[#57534E] mb-2.5 sm:mb-3">
              Interactive Rambam Menorah · {activeNusach.label}
            </p>
            <h2
              id="candle-guide-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-serif font-medium text-[#1C1917] tracking-tight"
            >
              Interactive Candle Lighting Guide
            </h2>
            <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-[#57534E] leading-relaxed">
              Choose your Nusach (Chabad, Ashkenaz, Sephardi, or Yemenite) and night of Chanukah,
              ignite the raised center Shamash, recite the blessings, and kindle each candle from
              left to right.
            </p>
          </div>

          {/* Nusach & Night Selectors */}
          <div className="flex flex-col items-stretch lg:items-end gap-4 w-full lg:w-auto">
            <div className="flex flex-col items-stretch lg:items-end gap-1.5">
              <span className="text-xs text-[#57534E] font-medium">
                Select Nusach (Tradition)
              </span>
              <div
                className="grid grid-cols-2 sm:inline-flex sm:flex-wrap items-center gap-1 p-1 bg-[#EFEAE0] rounded-xl sm:rounded-lg border border-[#E2DBD0]"
                role="group"
                aria-label="Select Nusach tradition"
              >
                {NUSACH_ORDER.map((id) => {
                  const cfg = NUSACH_CONFIGS[id];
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
                      {cfg.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col items-stretch lg:items-end gap-1.5">
              <span className="text-xs text-[#57534E] font-medium">
                Select Chanukah Night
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
                    Night {night} of 8
                  </span>
                  <span className="text-white/30" aria-hidden="true">·</span>
                  <span className="text-[#CBD5E1] tabular-nums">
                    {litSlots.length}/{night} {night === 1 ? 'candle' : 'candles'} lit
                  </span>
                </div>

                <div className="flex items-center gap-1.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => setShowOrderHints((v) => !v)}
                    className="text-xs text-[#CBD5E1] hover:text-white transition-colors px-2.5 min-h-[40px] sm:min-h-0 py-1 rounded whitespace-nowrap cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-white"
                  >
                    {showOrderHints ? 'Hide Numbers' : 'Show Numbers'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setChimeEnabled((v) => !v)}
                    aria-label={chimeEnabled ? 'Mute candle chime' : 'Enable candle chime'}
                    className="min-w-[40px] min-h-[40px] sm:min-w-0 sm:min-h-0 flex items-center justify-center p-2 rounded-md text-[#CBD5E1] hover:text-white hover:bg-white/10 transition-colors cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-white"
                  >
                    {chimeEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Interactive SVG Straight-Branch Rambam Menorah */}
              <div className="relative px-3 pt-4 pb-2 select-none">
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
                <div className="px-4 pb-3 min-h-[42px] flex items-center justify-center text-center">
                  {guidedTip ? (
                    <p className="text-xs sm:text-sm text-[#FDE68A] font-medium">
                      {guidedTip}
                    </p>
                  ) : allCandlesLit ? (
                    <p className="text-xs sm:text-sm text-[#FDE68A] font-medium">
                      Chanukah Sameach! All {night} {night === 1 ? 'light is' : 'lights are'} kindled. Sing Haneirot Halalu and Maoz Tzur together.
                    </p>
                  ) : !shamashLit ? (
                    <p className="text-xs sm:text-sm text-[#CBD5E1]">
                      Step 1: Click the raised center Shamash candle (or press “Light Shamash”) to begin.
                    </p>
                  ) : (
                    <p className="text-xs sm:text-sm text-[#CBD5E1]">
                      Click Candle #{nextExpectedSlot} (labeled {night - (nextExpectedSlot ?? 1) + 1}) — moving from left to right.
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
                        ? 'Light Shamash'
                        : `Light Candle ${litSlots.length + 1} of ${night}`}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onPlayTrack('haneirot-halalu')}
                      className="inline-flex items-center justify-center gap-2 px-4 min-h-[48px] sm:min-h-0 py-2.5 text-sm font-medium rounded-xl sm:rounded-lg bg-[#D98218] text-[#111827] hover:bg-[#E89B2D] active:scale-[0.99] transition-all whitespace-nowrap cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE68A]"
                    >
                      <Music className="w-4 h-4" />
                      Play Haneirot Halalu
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
                        Light All
                      </button>
                    )}

                    {allCandlesLit && (
                      <button
                        type="button"
                        onClick={() => onPlayTrack('maoz-tzur')}
                        className="inline-flex items-center justify-center gap-2 px-3.5 min-h-[44px] sm:min-h-0 py-2.5 text-sm font-medium rounded-xl sm:rounded-lg bg-white/10 text-[#F9F6F0] hover:bg-white/15 transition-colors whitespace-nowrap cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-white"
                      >
                        <Music className="w-4 h-4" />
                        Play Maoz Tzur
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex sm:hidden items-center justify-center gap-1.5 px-3 min-h-[44px] py-2 text-xs font-medium text-[#CBD5E1] bg-white/5 hover:text-white transition-colors rounded-xl hover:bg-white/10 whitespace-nowrap cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Reset Night
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#CBD5E1] hover:text-white transition-colors rounded-md hover:bg-white/5 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset Night
                </button>
              </div>
            </div>

            {/* Quiet Direction Reference Bar */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2.5 sm:gap-4 px-4 sm:px-5 py-3.5 rounded-xl bg-[#EFEAE0] border border-[#E2DBD0] text-xs text-[#44403C]">
              <div className="flex items-center gap-2">
                <ArrowLeft className="w-3.5 h-3.5 text-[#1D3B6E] shrink-0" />
                <span>
                  <strong className="font-semibold text-[#1C1917]">Placement:</strong> Add candles right to left
                </span>
              </div>
              <div className="flex items-center gap-2">
                <ArrowRight className="w-3.5 h-3.5 text-[#B86F14] shrink-0" />
                <span>
                  <strong className="font-semibold text-[#1C1917]">Lighting:</strong> Kindle newest (leftmost) first, moving right
                </span>
              </div>
            </div>
          </div>

          {/* Right Zone: Guided Steps, Blessings & Chabad Laws Deck (5 cols) */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E2DBD0] overflow-hidden">
            {/* Clean Segmented Tabs */}
            <div className="grid grid-cols-3 items-center border-b border-[#E2DBD0] bg-[#F9F6F0]/60 p-1.5 gap-1">
              {(
                [
                  { id: 'steps', label: 'Steps', desktopLabel: 'Lighting Steps' },
                  { id: 'blessings', label: 'Blessings', desktopLabel: 'Blessings & Songs' },
                  { id: 'laws', label: 'Customs', desktopLabel: 'Customs & Laws' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[44px] sm:min-h-0 py-2.5 px-2 sm:px-3 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-[#1D3B6E] ${
                    activeTab === tab.id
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
              {activeTab === 'steps' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between text-xs text-[#57534E]">
                    <span>Night {night} Checklist</span>
                    <span>
                      {includeShehecheyanu ? '3 Blessings Tonight' : '2 Blessings Tonight'}
                    </span>
                  </div>

                  <ol className="space-y-4">
                    {[
                      {
                        step: 1,
                        title: 'Prepare & Light the Shamash',
                        desc: `Set ${night} ${
                          night === 1 ? 'candle' : 'candles'
                        } starting from the far right, plus the raised center Shamash. Light the Shamash first.`,
                        done: shamashLit,
                      },
                      {
                        step: 2,
                        title: `Recite the ${includeShehecheyanu ? 'Three' : 'Two'} Blessings`,
                        desc: includeShehecheyanu
                          ? 'Holding the lit Shamash, recite Lehadlik Ner Chanukah, She’asah Nissim, and Shehecheyanu.'
                          : 'Holding the lit Shamash, recite Lehadlik Ner Chanukah and She’asah Nissim.',
                        done: litSlots.length > 0,
                      },
                      {
                        step: 3,
                        title: 'Kindle Left to Right',
                        desc: `Light the newest candle on the left first, then move rightward across all ${night} ${
                          night === 1 ? 'branch' : 'branches'
                        }.`,
                        done: allCandlesLit,
                      },
                      {
                        step: 4,
                        title: 'Sing Haneirot Halalu & Sit by the Lights',
                        desc: 'Place the Shamash in its center cup, recite Haneirot Halalu, sing Maoz Tzur, and enjoy 30 minutes of candlelight.',
                        done: allCandlesLit,
                      },
                    ].map((item) => {
                      const isCurrent = currentStepNumber === item.step && !allCandlesLit;
                      return (
                        <li
                          key={item.step}
                          className={`pb-4 border-b border-[#EFEAE0] last:border-b-0 last:pb-0 transition-opacity ${
                            item.done ? 'opacity-85' : 'opacity-100'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <span
                              className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 tabular-nums ${
                                item.done
                                  ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                                  : isCurrent
                                  ? 'bg-[#D98218] text-white'
                                  : 'bg-[#EFEAE0] text-[#57534E]'
                              }`}
                            >
                              {item.done ? <Check className="w-3.5 h-3.5" /> : item.step}
                            </span>
                            <div>
                              <h3 className="text-sm font-semibold text-[#1C1917] font-sans">
                                {item.title}
                              </h3>
                              <p className="mt-1 text-sm text-[#57534E] leading-relaxed">
                                {item.desc}
                              </p>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ol>

                  {/* Quick Blessing Preview + Link to Full Text */}
                  <div className="pt-4 border-t border-[#E2DBD0] space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-[#57534E]">
                        First Blessing ({activeNusach.label})
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveTab('blessings')}
                        className="text-xs font-medium text-[#1D3B6E] hover:underline cursor-pointer"
                      >
                        View all blessings
                      </button>
                    </div>
                    <p className="font-hebrew text-lg leading-loose text-[#1C1917]">
                      {activeNusach.blessings[0].hebrew}
                    </p>
                    <p className="text-xs text-[#57534E] italic leading-relaxed">
                      {activeNusach.blessings[0].transliteration}
                    </p>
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
                      <span>This is my first time lighting Chanukah candles this year (include Shehecheyanu)</span>
                    </label>
                  )}
                </div>
              )}

              {/* TAB 2: FULL BLESSINGS, HANEIROT HALALU & MAOZ TZUR */}
              {activeTab === 'blessings' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EFEAE0]">
                    <span className="text-xs font-medium text-[#57534E]">
                      Display Format
                    </span>
                    <div className="inline-flex p-0.5 bg-[#EFEAE0] rounded-md text-xs">
                      {(
                        [
                          { id: 'all', label: 'All' },
                          { id: 'hebrew', label: 'Hebrew' },
                          { id: 'english', label: 'English' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setBlessingLang(opt.id)}
                          className={`px-2.5 py-1 rounded font-medium cursor-pointer transition-colors ${
                            blessingLang === opt.id
                              ? 'bg-white text-[#1C1917] shadow-xs'
                              : 'text-[#57534E] hover:text-[#1C1917]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {visibleBlessings.map((blessing, idx) => (
                    <div
                      key={blessing.id}
                      className="pb-5 border-b border-[#EFEAE0] space-y-2.5"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="text-base font-serif font-medium text-[#1C1917]">
                          0{idx + 1}. {blessing.title}
                        </h3>
                        <span className="text-xs text-[#57534E]">
                          {blessing.onlyNightOne ? 'Night 1' : 'All Nights'}
                        </span>
                      </div>
                      {(blessingLang === 'all' || blessingLang === 'hebrew') && (
                        <p className="font-hebrew text-xl leading-loose text-[#1C1917]">
                          {blessing.hebrew}
                        </p>
                      )}
                      {blessingLang === 'all' && (
                        <p className="text-xs text-[#57534E] italic leading-relaxed">
                          {blessing.transliteration}
                        </p>
                      )}
                      {(blessingLang === 'all' || blessingLang === 'english') && (
                        <p className="text-sm text-[#44403C] leading-relaxed">
                          {blessing.english}
                        </p>
                      )}
                    </div>
                  ))}

                  {/* Haneirot Halalu */}
                  <div className="pb-5 border-b border-[#EFEAE0] space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-serif font-medium text-[#1C1917]">
                        {activeNusach.haneirotHalalu.title} ({activeNusach.shortLabel})
                      </h3>
                      <button
                        type="button"
                        onClick={() => onPlayTrack('haneirot-halalu')}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D3B6E] hover:underline cursor-pointer"
                      >
                        <Music className="w-3.5 h-3.5" />
                        Play Melody
                      </button>
                    </div>
                    {(blessingLang === 'all' || blessingLang === 'hebrew') && (
                      <p className="font-hebrew text-lg leading-loose text-[#1C1917]">
                        {activeNusach.haneirotHalalu.hebrew}
                      </p>
                    )}
                    {blessingLang === 'all' && (
                      <p className="text-xs text-[#57534E] italic leading-relaxed">
                        {activeNusach.haneirotHalalu.transliteration}
                      </p>
                    )}
                    {(blessingLang === 'all' || blessingLang === 'english') && (
                      <p className="text-sm text-[#44403C] leading-relaxed">
                        {activeNusach.haneirotHalalu.english}
                      </p>
                    )}
                  </div>

                  {/* Maoz Tzur */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-serif font-medium text-[#1C1917]">
                        {MAOZ_TZUR.title}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onPlayTrack('maoz-tzur')}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D3B6E] hover:underline cursor-pointer"
                      >
                        <Music className="w-3.5 h-3.5" />
                        Play Melody
                      </button>
                    </div>
                    {MAOZ_TZUR.stanzas.map((stanza) => (
                      <div key={stanza.label} className="space-y-2">
                        <p className="text-xs font-medium text-[#57534E]">{stanza.label}</p>
                        {(blessingLang === 'all' || blessingLang === 'hebrew') && (
                          <p className="font-hebrew text-lg leading-loose text-[#1C1917]">
                            {stanza.hebrew}
                          </p>
                        )}
                        {blessingLang === 'all' && (
                          <p className="text-xs text-[#57534E] italic leading-relaxed">
                            {stanza.transliteration}
                          </p>
                        )}
                        {(blessingLang === 'all' || blessingLang === 'english') && (
                          <p className="text-sm text-[#44403C] leading-relaxed">
                            {stanza.english}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: TRADITION CUSTOMS & LAWS */}
              {activeTab === 'laws' && (
                <div className="space-y-5">
                  <div className="p-4 rounded-xl bg-[#F9F6F0] border border-[#E2DBD0] space-y-2">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-xs font-semibold text-[#1D3B6E]">
                        {activeNusach.label} Key Customs
                      </p>
                      <span className="font-hebrew text-sm text-[#57534E]">
                        {activeNusach.hebrewLabel}
                      </span>
                    </div>
                    <p className="text-xs text-[#44403C] leading-relaxed">
                      <strong className="text-[#1C1917]">Nusach Text:</strong> {activeNusach.customSummary}
                    </p>
                    <p className="text-xs text-[#44403C] leading-relaxed">
                      <strong className="text-[#1C1917]">Who Lights:</strong> {activeNusach.householdRule}
                    </p>
                    <p className="text-xs text-[#44403C] leading-relaxed">
                      <strong className="text-[#1C1917]">Timing:</strong> {activeNusach.lightingTimeNote}
                    </p>
                  </div>

                  {CHABAD_LAWS.map((law, idx) => (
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

        {/* Complete Side-by-Side Hebrew & English Candle Lighting Siddur Guide */}
        <div
          id="blessings-guide"
          className="mt-14 pt-12 border-t border-[#E2DBD0]"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-widest uppercase text-[#57534E] mb-2">
                Complete Chanukah Siddur · {activeNusach.label}
              </p>
              <h3 className="text-2xl lg:text-3xl font-serif font-medium text-[#1C1917] tracking-tight">
                Blessings, Haneirot Halalu & Maoz Tzur
              </h3>
              <p className="mt-2 text-sm text-[#57534E] leading-relaxed">
                {activeNusach.tagline}. Switch between Chabad, Ashkenaz, Sephardi, and Yemenite
                traditions with full Hebrew vowels, transliteration, and English.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 w-full lg:w-auto">
              {/* Nusach Switcher */}
              <div
                className="grid grid-cols-2 sm:inline-flex sm:flex-wrap items-center p-1 bg-[#EFEAE0] rounded-xl sm:rounded-lg border border-[#E2DBD0] gap-1"
                role="group"
                aria-label="Choose Siddur Nusach"
              >
                {NUSACH_ORDER.map((id) => {
                  const cfg = NUSACH_CONFIGS[id];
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
                      {cfg.shortLabel}
                    </button>
                  );
                })}
              </div>

              {/* Language Switcher */}
              <div
                className="grid grid-cols-3 sm:inline-flex items-center p-1 bg-[#EFEAE0] rounded-xl sm:rounded-lg border border-[#E2DBD0] gap-1 sm:gap-0"
                role="group"
                aria-label="Language view for blessings and prayers"
              >
                {(
                  [
                    { id: 'all', mobileLabel: 'All', label: 'Hebrew + English' },
                    { id: 'hebrew', mobileLabel: 'Hebrew', label: 'Hebrew Only' },
                    { id: 'english', mobileLabel: 'English', label: 'English Only' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setBlessingLang(opt.id)}
                    className={`px-2.5 sm:px-3 min-h-[40px] sm:min-h-0 py-1.5 text-xs font-medium rounded-lg sm:rounded-md transition-colors whitespace-nowrap cursor-pointer touch-manipulation ${
                      blessingLang === opt.id
                        ? 'bg-white text-[#1D3B6E] shadow-xs'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    <span className="sm:hidden">{opt.mobileLabel}</span>
                    <span className="hidden sm:inline">{opt.label}</span>
                  </button>
                ))}
              </div>

              {/* Jump to Printable Blessing Card Generator */}
              <a
                href="#blessing-card-studio"
                className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[44px] sm:min-h-0 py-2 text-xs font-medium rounded-xl sm:rounded-lg bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                Download Blessing Card
              </a>
            </div>
          </div>

          {/* Live Typography Switcher & Instant Preview Bar (Site + Hebrew) */}
          <div className="mb-6 rounded-2xl bg-white border border-[#E2DBD0] overflow-hidden">
            <div className="p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#57534E]">
                  <span className="font-semibold text-[#1C1917]">
                    Live Font Preview &amp; Switcher
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {isPreviewingFonts
                      ? `Previewing ${effectiveSiteFont.label} & ${effectiveHebrewFont.label} — click to apply`
                      : 'Hover any font for instant live preview across the entire site & card'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onOpenFontStudio}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D3B6E] hover:underline whitespace-nowrap cursor-pointer"
                >
                  <Type className="w-3.5 h-3.5" />
                  Try Custom Text Studio
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                {/* Font Controls (7 cols) */}
                <div className="lg:col-span-7 space-y-3">
                  {/* Hebrew Script Buttons */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                    <span className="text-[11px] font-medium text-[#57534E] sm:w-24 shrink-0">
                      Hebrew Script
                    </span>
                    <div
                      className="flex sm:inline-flex overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-1 p-1 bg-[#F9F6F0] rounded-lg border border-[#E2DBD0] max-w-full"
                      role="group"
                      aria-label="Choose Hebrew typeface"
                      onMouseLeave={() => onPreviewHebrewFont(null)}
                    >
                      {HEBREW_FONT_ORDER.map((fid) => {
                        const fontOpt = HEBREW_FONTS[fid];
                        const active = hebrewFont === fid;
                        const hovered = previewHebrewFont === fid;
                        return (
                          <button
                            key={`siddur-font-${fid}`}
                            type="button"
                            onClick={() => {
                              onChangeHebrewFont(fid);
                              onPreviewHebrewFont(null);
                            }}
                            onMouseEnter={() => onPreviewHebrewFont(fid)}
                            onFocus={() => onPreviewHebrewFont(fid)}
                            onBlur={() => onPreviewHebrewFont(null)}
                            className={`inline-flex items-center gap-1.5 px-3 sm:px-2.5 min-h-[40px] sm:min-h-0 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer touch-manipulation ${
                              active
                                ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                                : hovered
                                ? 'bg-white text-[#B86F14] ring-1 ring-[#B86F14]/50'
                                : 'text-[#44403C] hover:text-[#1C1917] hover:bg-white'
                            }`}
                            aria-pressed={active}
                          >
                            <span>{fontOpt.label}</span>
                            <span
                              className={`font-hebrew text-sm ${fontOpt.className}`}
                              style={{ fontFamily: fontOpt.cssFamily }}
                            >
                              אב
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Site Typography Buttons */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                    <span className="text-[11px] font-medium text-[#57534E] sm:w-24 shrink-0">
                      Site English
                    </span>
                    <div
                      className="flex sm:inline-flex overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-1 p-1 bg-[#F9F6F0] rounded-lg border border-[#E2DBD0] max-w-full"
                      role="group"
                      aria-label="Choose site English typography"
                      onMouseLeave={() => onPreviewSiteFont(null)}
                    >
                      {SITE_FONT_ORDER.map((sid) => {
                        const sOpt = SITE_FONTS[sid];
                        const active = siteFont === sid;
                        const hovered = previewSiteFont === sid;
                        return (
                          <button
                            key={`siddur-site-font-${sid}`}
                            type="button"
                            onClick={() => {
                              onChangeSiteFont(sid);
                              onPreviewSiteFont(null);
                            }}
                            onMouseEnter={() => onPreviewSiteFont(sid)}
                            onFocus={() => onPreviewSiteFont(sid)}
                            onBlur={() => onPreviewSiteFont(null)}
                            className={`inline-flex items-center gap-1.5 px-3 sm:px-2.5 min-h-[40px] sm:min-h-0 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer touch-manipulation ${
                              active
                                ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                                : hovered
                                ? 'bg-white text-[#B86F14] ring-1 ring-[#B86F14]/50'
                                : 'text-[#44403C] hover:text-[#1C1917] hover:bg-white'
                            }`}
                            aria-pressed={active}
                          >
                            <span style={{ fontFamily: sOpt.displayFamily }}>
                              {sOpt.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Live Bilingual Specimen Strip (5 cols) */}
                <div
                  className={`lg:col-span-5 rounded-xl p-3.5 border transition-colors ${
                    isPreviewingFonts
                      ? 'border-[#B86F14] bg-[#FBF8F1]'
                      : 'border-[#E2DBD0] bg-[#F9F6F0]'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] text-[#57534E] mb-1.5">
                    <span className="font-medium text-[#B86F14]">
                      {isPreviewingFonts ? 'Live Preview' : 'Active Typography'}
                    </span>
                    <span>
                      {effectiveSiteFont.label} · {effectiveHebrewFont.label}
                    </span>
                  </div>
                  <p
                    className="font-hebrew text-lg sm:text-xl leading-relaxed text-[#1C1917] text-right"
                    style={{ fontFamily: effectiveHebrewFont.cssFamily }}
                  >
                    {activeNusach.blessings[0].hebrew.slice(0, 62)}...
                  </p>
                  <p
                    className="mt-1 text-xs text-[#44403C] leading-snug"
                    style={{ fontFamily: effectiveSiteFont.bodyFamily }}
                  >
                    <span
                      className="font-semibold text-[#1D3B6E] mr-1.5"
                      style={{ fontFamily: effectiveSiteFont.displayFamily }}
                    >
                      {activeNusach.shortLabel} Siddur:
                    </span>
                    Blessed are You, L-rd our G-d, King of the universe...
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Active Nusach Highlight Strip */}
          <div className="mb-8 p-5 rounded-2xl bg-[#EFEAE0]/70 border border-[#E2DBD0] grid grid-cols-1 md:grid-cols-3 gap-5 text-xs sm:text-sm">
            <div>
              <p className="text-xs font-medium text-[#B86F14] mb-1">
                {activeNusach.label} Text Variant
              </p>
              <p className="text-[#292524] leading-relaxed">{activeNusach.customSummary}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#B86F14] mb-1">Household Lighting Custom</p>
              <p className="text-[#292524] leading-relaxed">{activeNusach.householdRule}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#B86F14] mb-1">Timing & Post-Lighting</p>
              <p className="text-[#292524] leading-relaxed">{activeNusach.postLightingNote}</p>
            </div>
          </div>

          <div className="space-y-8">
            {/* Part 1: The Three Candle Lighting Blessings */}
            <div className="bg-white rounded-2xl border border-[#E2DBD0] overflow-hidden">
              <div className="px-4 sm:px-6 py-4 bg-[#F9F6F0]/70 border-b border-[#E2DBD0] flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h4 className="text-base sm:text-lg font-serif font-medium text-[#1C1917]">
                    01. Candle Lighting Blessings ({activeNusach.label})
                  </h4>
                  <p className="text-xs text-[#57534E]">
                    Recited while holding the lit Shamash before kindling the Chanukah candles
                  </p>
                </div>
                <span className="font-hebrew text-base text-[#1D3B6E]">
                  {activeNusach.hebrewLabel}
                </span>
              </div>

              <div className="divide-y divide-[#EFEAE0]">
                {activeNusach.blessings.map((blessing, idx) => (
                  <div
                    key={`full-${nusach}-${blessing.id}`}
                    className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-start"
                  >
                    <div className="lg:col-span-3">
                      <p className="text-xs font-medium text-[#B86F14]">
                        Blessing {idx + 1}
                      </p>
                      <h5 className="text-base font-serif font-medium text-[#1C1917] mt-0.5">
                        {blessing.subtitle}
                      </h5>
                      <p className="text-xs text-[#57534E] mt-1">
                        {blessing.nightRule}
                      </p>
                    </div>

                    <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                      {(blessingLang === 'all' || blessingLang === 'hebrew') && (
                        <div className={blessingLang === 'hebrew' ? 'md:col-span-2' : ''}>
                          <p className="font-hebrew text-lg sm:text-2xl leading-[1.95] sm:leading-[2] text-[#1C1917]">
                            {blessing.hebrew}
                          </p>
                          {blessingLang === 'all' && (
                            <p className="mt-2.5 text-xs text-[#57534E] italic leading-relaxed">
                              {blessing.transliteration}
                            </p>
                          )}
                        </div>
                      )}
                      {(blessingLang === 'all' || blessingLang === 'english') && (
                        <div className={blessingLang === 'english' ? 'md:col-span-2' : ''}>
                          <p className="text-sm sm:text-base text-[#292524] leading-relaxed">
                            {blessing.english}
                          </p>
                          {blessingLang === 'english' && (
                            <p className="mt-2 text-xs text-[#57534E] italic leading-relaxed">
                              {blessing.transliteration}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Part 2: Haneirot Halalu */}
            <div className="bg-white rounded-2xl border border-[#E2DBD0] overflow-hidden">
              <div className="px-6 py-4 bg-[#F9F6F0]/70 border-b border-[#E2DBD0] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="text-lg font-serif font-medium text-[#1C1917]">
                    02. Haneirot Halalu — These Sacred Lights ({activeNusach.shortLabel})
                  </h4>
                  <p className="text-xs text-[#57534E]">
                    {activeNusach.haneirotHalalu.subtitle}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-hebrew text-base text-[#1D3B6E]">הַנֵּרוֹת הַלָּלוּ</span>
                  <button
                    type="button"
                    onClick={() => onPlayTrack('haneirot-halalu')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Music className="w-3.5 h-3.5" />
                    Play Melody
                  </button>
                </div>
              </div>

              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                {(blessingLang === 'all' || blessingLang === 'hebrew') && (
                  <div className={blessingLang === 'hebrew' ? 'md:col-span-2' : ''}>
                    <p className="font-hebrew text-xl leading-[2.05] text-[#1C1917]">
                      {activeNusach.haneirotHalalu.hebrew}
                    </p>
                    {blessingLang === 'all' && (
                      <p className="mt-3 text-xs text-[#57534E] italic leading-relaxed">
                        {activeNusach.haneirotHalalu.transliteration}
                      </p>
                    )}
                  </div>
                )}
                {(blessingLang === 'all' || blessingLang === 'english') && (
                  <div className={blessingLang === 'english' ? 'md:col-span-2' : ''}>
                    <p className="text-sm sm:text-base text-[#292524] leading-[1.85]">
                      {activeNusach.haneirotHalalu.english}
                    </p>
                    {blessingLang === 'english' && (
                      <p className="mt-3 text-xs text-[#57534E] italic leading-relaxed">
                        {activeNusach.haneirotHalalu.transliteration}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Optional Part 2b: Psalm 30 (Mizmor Shir Chanukat HaBayit) for Sephardi & Yemenite */}
            {activeNusach.showPsalm30 && (
              <div className="bg-white rounded-2xl border border-[#E2DBD0] overflow-hidden">
                <div className="px-6 py-4 bg-[#F9F6F0]/70 border-b border-[#E2DBD0] flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h4 className="text-lg font-serif font-medium text-[#1C1917]">
                      Mizmor Shir Chanukat HaBayit (Psalm 30)
                    </h4>
                    <p className="text-xs text-[#57534E]">{PSALM_30.subtitle}</p>
                  </div>
                  <span className="font-hebrew text-base text-[#1D3B6E]">מִזְמוֹר שִׁיר חֲנֻכַּת הַבַּיִת</span>
                </div>

                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                  {(blessingLang === 'all' || blessingLang === 'hebrew') && (
                    <div className={blessingLang === 'hebrew' ? 'md:col-span-2' : ''}>
                      <p className="font-hebrew text-xl leading-[2.05] text-[#1C1917]">
                        {PSALM_30.hebrew}
                      </p>
                      {blessingLang === 'all' && (
                        <p className="mt-3 text-xs text-[#57534E] italic leading-relaxed">
                          {PSALM_30.transliteration}
                        </p>
                      )}
                    </div>
                  )}
                  {(blessingLang === 'all' || blessingLang === 'english') && (
                    <div className={blessingLang === 'english' ? 'md:col-span-2' : ''}>
                      <p className="text-sm sm:text-base text-[#292524] leading-[1.85]">
                        {PSALM_30.english}
                      </p>
                      {blessingLang === 'english' && (
                        <p className="mt-3 text-xs text-[#57534E] italic leading-relaxed">
                          {PSALM_30.transliteration}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Part 3: Complete Maoz Tzur (All 6 Stanzas) */}
            <div className="bg-white rounded-2xl border border-[#E2DBD0] overflow-hidden">
              <div className="px-6 py-4 bg-[#F9F6F0]/70 border-b border-[#E2DBD0] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="text-lg font-serif font-medium text-[#1C1917]">
                    03. Maoz Tzur — Mighty Rock of My Salvation
                  </h4>
                  <p className="text-xs text-[#57534E]">
                    {MAOZ_TZUR.subtitle}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-hebrew text-base text-[#1D3B6E]">מָעוֹז צוּר</span>
                  <button
                    type="button"
                    onClick={() => onPlayTrack('maoz-tzur')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Music className="w-3.5 h-3.5" />
                    Play Maoz Tzur
                  </button>
                </div>
              </div>

              <div className="divide-y divide-[#EFEAE0]">
                {MAOZ_TZUR.stanzas.map((stanza, idx) => (
                  <div key={stanza.label} className="p-6 space-y-3">
                    <p className="text-xs font-medium text-[#B86F14]">
                      0{idx + 1} · {stanza.label}
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                      {(blessingLang === 'all' || blessingLang === 'hebrew') && (
                        <div className={blessingLang === 'hebrew' ? 'md:col-span-2' : ''}>
                          <p className="font-hebrew text-xl leading-[2] text-[#1C1917]">
                            {stanza.hebrew}
                          </p>
                          {blessingLang === 'all' && (
                            <p className="mt-2.5 text-xs text-[#57534E] italic leading-relaxed">
                              {stanza.transliteration}
                            </p>
                          )}
                        </div>
                      )}
                      {(blessingLang === 'all' || blessingLang === 'english') && (
                        <div className={blessingLang === 'english' ? 'md:col-span-2' : ''}>
                          <p className="text-sm sm:text-base text-[#292524] leading-[1.8]">
                            {stanza.english}
                          </p>
                          {blessingLang === 'english' && (
                            <p className="mt-2.5 text-xs text-[#57534E] italic leading-relaxed">
                              {stanza.transliteration}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        </div>

        {/* Printable & Downloadable Blessing Card Generator */}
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
        />
      </div>
    </section>
  );
}
