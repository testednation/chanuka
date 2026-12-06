import { ChangeEvent, useEffect, useRef, useState } from 'react';
import {
  Download,
  Printer,
  Copy,
  Check,
  FileText,
  Sparkles,
  RectangleVertical,
  RectangleHorizontal,
  ImagePlus,
  Trash2,
  SlidersHorizontal,
  RotateCcw,
} from 'lucide-react';
import {
  HEBREW_FONTS,
  HEBREW_FONT_ORDER,
  HebrewFontId,
  HebrewFontOption,
  NUSACH_CONFIGS,
  NUSACH_ORDER,
  NusachConfig,
  NusachId,
  SITE_FONTS,
  SITE_FONT_ORDER,
  SiteFontId,
  SiteFontOption,
} from '../data/chanukahData';
import { useLanguage } from '../i18n/LanguageContext';
import { SITE_LANGUAGES, SiteLangId } from '../i18n/translations';
import {
  CARD_LANGUAGES,
  CARD_LANG_ORDER,
  CardLangId,
  getCardBlessings,
  getCardCopy,
  getCardHaneirot,
  getCardLightingSteps,
  getCardMaozTzur,
  getCardNusachInfo,
  getCardPsalm30,
  isRtlCardLang,
} from '../i18n/cardExtraLanguages';
import { CountryFlag } from './LanguageSwitcher';
import { GreetingCardBuilder } from './GreetingCardBuilder';
import { ShareModuleButton } from './ShareModuleButton';

type CardThemeId = 'archival' | 'midnight' | 'inksaver';
type CardLangMode = 'full' | 'bilingual' | 'hebrew';
type MaozOption = 'none' | 'stanza1' | 'stanzas1and5' | 'all6';
type CardLayoutMode = 'single' | 'double';
type CardOrientation = 'portrait' | 'landscape';
type DoubleSidedArrangement = 'classic' | 'blessings-front';

export interface CardTypographySettings {
  fontScale: number; // 0.72 .. 1.30
  trackingEm: number; // -0.03 .. 0.12
  leadingScale: number; // 0.80 .. 1.45
}

const DEFAULT_TYPOGRAPHY: CardTypographySettings = {
  fontScale: 1,
  trackingEm: 0,
  leadingScale: 1,
};

type CardPhotoPlacement = 'masthead' | 'banner' | 'footer';
type CardPhotoShape = 'rounded' | 'circle' | 'wide';
type CardPhotoSize = 'sm' | 'md' | 'lg';
type CardPhotoSide = 'front' | 'back' | 'both';

export interface CardPhotoConfig {
  dataUrl: string;
  fileName: string;
  placement: CardPhotoPlacement;
  shape: CardPhotoShape;
  size: CardPhotoSize;
  side: CardPhotoSide;
  caption: string;
}

const ORIENTATION_LABELS: Record<
  SiteLangId,
  { label: string; portrait: string; landscape: string }
> = {
  en: { label: 'Orientation', portrait: 'Portrait', landscape: 'Landscape' },
  he: { label: 'כיוון דף', portrait: 'לאורך', landscape: 'לרוחב' },
  fr: { label: 'Orientation', portrait: 'Portrait', landscape: 'Paysage' },
  es: { label: 'Orientación', portrait: 'Vertical', landscape: 'Horizontal' },
  ru: { label: 'Ориентация', portrait: 'Книжная', landscape: 'Альбомная' },
};

interface CardThemePalette {
  id: CardThemeId;
  label: string;
  desc: string;
  bg: string;
  panelBg: string;
  borderOuter: string;
  borderInner: string;
  divider: string;
  titleColor: string;
  inkColor: string;
  mutedColor: string;
  accentColor: string;
  menorahStroke: string;
  flameOuter: string;
  flameInner: string;
}

const CARD_THEMES: Record<CardThemeId, CardThemePalette> = {
  archival: {
    id: 'archival',
    label: 'Archival Gold & Lapis',
    desc: 'Warm parchment, lapis ink & gold rules',
    bg: '#FBF8F1',
    panelBg: '#F3EDE0',
    borderOuter: '#1D3B6E',
    borderInner: '#C59A4B',
    divider: '#DDD3C2',
    titleColor: '#1D3B6E',
    inkColor: '#1C1917',
    mutedColor: '#57534E',
    accentColor: '#A86410',
    menorahStroke: '#B87A1F',
    flameOuter: '#E07A16',
    flameInner: '#FDE68A',
  },
  midnight: {
    id: 'midnight',
    label: 'Midnight Candlelight',
    desc: 'Deep lapis indigo with luminous gold',
    bg: '#12213D',
    panelBg: '#192C50',
    borderOuter: '#D9A74A',
    borderInner: '#4F6C9E',
    divider: '#2B426E',
    titleColor: '#F9F6F0',
    inkColor: '#F3EFE6',
    mutedColor: '#CBD5E1',
    accentColor: '#F0BC5E',
    menorahStroke: '#E5B454',
    flameOuter: '#F59E0B',
    flameInner: '#FEF08A',
  },
  inksaver: {
    id: 'inksaver',
    label: 'Printer Ink-Saver (B&W)',
    desc: 'Crisp monochrome for home printing',
    bg: '#FFFFFF',
    panelBg: '#F7F7F7',
    borderOuter: '#141414',
    borderInner: '#737373',
    divider: '#D4D4D4',
    titleColor: '#111111',
    inkColor: '#171717',
    mutedColor: '#4A4A4A',
    accentColor: '#262626',
    menorahStroke: '#1A1A1A',
    flameOuter: '#333333',
    flameInner: '#FFFFFF',
  },
};

export interface BlessingCardStudioProps {
  nusach: NusachId;
  onChangeNusach: (nusach: NusachId) => void;
  siteFont: SiteFontId;
  previewSiteFont: SiteFontId | null;
  onChangeSiteFont: (font: SiteFontId) => void;
  onPreviewSiteFont: (font: SiteFontId | null) => void;
  hebrewFont: HebrewFontId;
  previewHebrewFont: HebrewFontId | null;
  onChangeHebrewFont: (font: HebrewFontId) => void;
  onPreviewHebrewFont: (font: HebrewFontId | null) => void;
  requestedStudioMode?: 'blessing' | 'greeting' | null;
}

type CardSectionKey =
  | 'instructions'
  | 'customs'
  | 'directionStrip'
  | 'blessings'
  | 'haneirot'
  | 'psalm30'
  | 'maoz';

interface CardFaceSpec {
  sideId: 'single' | 'front' | 'back';
  sideTitle?: string;
  showFullMasthead: boolean;
  showEmblem: boolean;
  sections: CardSectionKey[];
  footerNote?: string;
  showDedicationFooter: boolean;
}

interface CardBuildOptions {
  nusachConfig: NusachConfig;
  cardLang: CardLangId;
  siteFont: SiteFontOption;
  hebrewFont: HebrewFontOption;
  theme: CardThemePalette;
  orientation: CardOrientation;
  langMode: CardLangMode;
  includeCoreBlessings: boolean;
  includeShehecheyanu: boolean;
  maozOption: MaozOption;
  dedication: string;
  typographyByFace: {
    single: CardTypographySettings;
    front: CardTypographySettings;
    back: CardTypographySettings;
  };
  photo: CardPhotoConfig | null;
}

function getTypographyForFace(
  face: CardFaceSpec,
  options: CardBuildOptions
): CardTypographySettings {
  return options.typographyByFace[face.sideId] ?? DEFAULT_TYPOGRAPHY;
}

function shouldShowPhotoOnFace(
  face: CardFaceSpec,
  photo: CardPhotoConfig | null
): photo is CardPhotoConfig {
  if (!photo || !photo.dataUrl) return false;
  if (face.sideId === 'single') return true;
  if (photo.side === 'both') return true;
  return photo.side === face.sideId;
}

function getSectionWeight(sec: CardSectionKey, maozOption: MaozOption): number {
  switch (sec) {
    case 'instructions':
      return 3;
    case 'directionStrip':
      return 1;
    case 'customs':
      return 1.5;
    case 'blessings':
      return 4.5;
    case 'haneirot':
      return 2.5;
    case 'psalm30':
      return 3;
    case 'maoz':
      return maozOption === 'all6' ? 5.5 : maozOption === 'stanzas1and5' ? 2.5 : 1.5;
  }
}

/**
 * Splits card sections into two balanced columns for Landscape orientation
 * while preserving natural liturgical reading order.
 */
function splitSectionsForLandscape(
  sections: CardSectionKey[],
  maozOption: MaozOption
): [CardSectionKey[], CardSectionKey[]] {
  if (sections.length <= 1) return [sections, []];
  const weights = sections.map((s) => getSectionWeight(s, maozOption));
  const total = weights.reduce((acc, w) => acc + w, 0);

  let bestIndex = 1;
  let bestDiff = Infinity;
  let running = 0;

  for (let i = 1; i < sections.length; i++) {
    running += weights[i - 1];
    const diff = Math.abs(total - running * 2);
    if (diff < bestDiff) {
      bestDiff = diff;
      bestIndex = i;
    }
  }

  return [sections.slice(0, bestIndex), sections.slice(bestIndex)];
}

function getSelectedMaozStanzas(maozOption: MaozOption, cardLang: CardLangId) {
  const localizedMaoz = getCardMaozTzur(cardLang);
  if (maozOption === 'none') return [];
  if (maozOption === 'stanza1') return [localizedMaoz.stanzas[0]];
  if (maozOption === 'stanzas1and5') return [localizedMaoz.stanzas[0], localizedMaoz.stanzas[4]];
  return localizedMaoz.stanzas;
}

function getSelectedBlessings(options: CardBuildOptions) {
  return getCardBlessings(options.nusachConfig.id, options.cardLang).filter((b) =>
    b.onlyNightOne ? options.includeShehecheyanu : options.includeCoreBlessings
  );
}

function RambamMenorahEmblem({
  stroke,
  flameOuter,
  flameInner,
  className = 'w-28 h-16',
}: {
  stroke: string;
  flameOuter: string;
  flameInner: string;
  className?: string;
}) {
  const branches = [
    { x: 22, jy: 66 },
    { x: 38, jy: 58 },
    { x: 54, jy: 50 },
    { x: 70, jy: 42 },
    { x: 110, jy: 42 },
    { x: 126, jy: 50 },
    { x: 142, jy: 58 },
    { x: 158, jy: 66 },
  ];

  return (
    <svg viewBox="0 0 180 96" className={className} aria-hidden="true">
      {branches.map((b, i) => (
        <g key={i}>
          <line
            x1="90"
            y1={b.jy}
            x2={b.x}
            y2="30"
            stroke={stroke}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <line
            x1={b.x - 4.5}
            y1="30"
            x2={b.x + 4.5}
            y2="30"
            stroke={stroke}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d={`M ${b.x} 16 C ${b.x + 3.2} 21, ${b.x + 2.6} 26, ${b.x} 27 C ${b.x - 2.6} 26, ${b.x - 3.2} 21, ${b.x} 16 Z`}
            fill={flameOuter}
          />
          <ellipse cx={b.x} cy="23.5" rx="1.1" ry="2.2" fill={flameInner} />
        </g>
      ))}
      <line x1="90" y1="20" x2="90" y2="82" stroke={stroke} strokeWidth="3.4" />
      <line x1="84" y1="20" x2="96" y2="20" stroke={stroke} strokeWidth="2.6" strokeLinecap="round" />
      <path
        d="M 90 5 C 93.8 10.5, 93 16, 90 17.5 C 87 16, 86.2 10.5, 90 5 Z"
        fill={flameOuter}
      />
      <ellipse cx="90" cy="13.5" rx="1.3" ry="2.6" fill={flameInner} />
      <polygon points="76,82 104,82 99,76 81,76" fill={stroke} />
      <polygon points="68,89 112,89 105,82 75,82" fill={stroke} />
    </svg>
  );
}

/**
 * Renders a single CardFaceSpec (Single, Front, or Back) to a crisp 1700px-wide PNG Blob.
 */
async function renderCardFaceToPngBlob(
  face: CardFaceSpec,
  options: CardBuildOptions
): Promise<Blob | null> {
  if (typeof document !== 'undefined' && 'fonts' in document) {
    try {
      await Promise.all([
        document.fonts.load(`600 34px ${options.hebrewFont.canvasFamily}`, 'בָּרוּךְ חֲנֻכָּה'),
        document.fonts.load(`700 44px ${options.hebrewFont.canvasFamily}`, 'סֵדֶר הַדְלָקַת'),
        document.fonts.load(
          `600 48px ${options.siteFont.displayFamily}`,
          'Chanukah Guide Ééáñ Барух'
        ),
        document.fonts.load(
          `500 22px ${options.siteFont.bodyFamily}`,
          'Blessed are You Ééáñ Барух Ата'
        ),
        document.fonts.load(
          `italic 20px ${options.siteFont.bodyFamily}`,
          'Ba-roukh Ba-ruj Барух Ата'
        ),
        document.fonts.ready,
      ]);
    } catch {
      // Continue with fallback fonts if browser blocks font API
    }
  }

  const isLandscape = options.orientation === 'landscape';
  const width = isLandscape ? 2200 : 1700;
  const minHeight = isLandscape ? 1700 : 2200;
  const outerMargin = isLandscape ? 54 : 62;
  const innerMargin = isLandscape ? 70 : 80;
  const contentX = isLandscape ? 114 : 132;
  const contentW = width - contentX * 2;
  const { theme, nusachConfig, cardLang, siteFont, hebrewFont, langMode, maozOption, dedication } = options;
  const copy = getCardCopy(cardLang);
  const nusachInfo = getCardNusachInfo(nusachConfig.id, cardLang);
  const localizedSteps = getCardLightingSteps(cardLang);
  const localizedHaneirot = getCardHaneirot(nusachConfig.id, cardLang);
  const localizedPsalm30 = getCardPsalm30(cardLang);
  const localizedMaoz = getCardMaozTzur(cardLang);
  const isRtlCard = isRtlCardLang(cardLang);
  const displayFam = isRtlCard ? hebrewFont.canvasFamily : siteFont.displayFamily;
  const bodyFam = isRtlCard ? hebrewFont.canvasFamily : siteFont.bodyFamily;
  const selectedBlessings = getSelectedBlessings(options);
  const selectedMaoz = getSelectedMaozStanzas(maozOption, cardLang);

  const measureCanvas = document.createElement('canvas');
  measureCanvas.width = width;
  measureCanvas.height = 100;
  const measureCtx = measureCanvas.getContext('2d');
  if (!measureCtx) return null;

  const wrapLines = (
    ctx: CanvasRenderingContext2D,
    text: string,
    maxWidth: number,
    font: string,
    isRtl: boolean
  ): string[] => {
    ctx.save();
    ctx.font = font;
    ctx.direction = isRtl ? 'rtl' : 'ltr';
    const words = text.trim().split(/\s+/);
    const lines: string[] = [];
    let current = '';

    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      const metrics = ctx.measureText(candidate);
      if (metrics.width > maxWidth && current) {
        lines.push(current);
        current = word;
      } else {
        current = candidate;
      }
    }
    if (current) lines.push(current);
    ctx.restore();
    return lines;
  };

  const drawMenorahOnCanvas = (ctx: CanvasRenderingContext2D, cx: number, topY: number, scale: number) => {
    ctx.save();
    ctx.translate(cx - 90 * scale, topY);
    ctx.scale(scale, scale);

    const branches = [
      { x: 22, jy: 66 },
      { x: 38, jy: 58 },
      { x: 54, jy: 50 },
      { x: 70, jy: 42 },
      { x: 110, jy: 42 },
      { x: 126, jy: 50 },
      { x: 142, jy: 58 },
      { x: 158, jy: 66 },
    ];

    ctx.strokeStyle = theme.menorahStroke;
    ctx.lineCap = 'round';

    for (const b of branches) {
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(90, b.jy);
      ctx.lineTo(b.x, 30);
      ctx.stroke();

      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(b.x - 4.5, 30);
      ctx.lineTo(b.x + 4.5, 30);
      ctx.stroke();

      ctx.fillStyle = theme.flameOuter;
      ctx.beginPath();
      ctx.moveTo(b.x, 16);
      ctx.bezierCurveTo(b.x + 3.2, 21, b.x + 2.6, 26, b.x, 27);
      ctx.bezierCurveTo(b.x - 2.6, 26, b.x - 3.2, 21, b.x, 16);
      ctx.fill();

      ctx.fillStyle = theme.flameInner;
      ctx.beginPath();
      ctx.ellipse(b.x, 23.5, 1.1, 2.2, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = theme.menorahStroke;
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(90, 20);
    ctx.lineTo(90, 82);
    ctx.stroke();

    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(84, 20);
    ctx.lineTo(96, 20);
    ctx.stroke();

    ctx.fillStyle = theme.flameOuter;
    ctx.beginPath();
    ctx.moveTo(90, 5);
    ctx.bezierCurveTo(93.8, 10.5, 93, 16, 90, 17.5);
    ctx.bezierCurveTo(87, 16, 86.2, 10.5, 90, 5);
    ctx.fill();

    ctx.fillStyle = theme.flameInner;
    ctx.beginPath();
    ctx.ellipse(90, 13.5, 1.3, 2.6, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = theme.menorahStroke;
    ctx.beginPath();
    ctx.moveTo(76, 82);
    ctx.lineTo(104, 82);
    ctx.lineTo(99, 76);
    ctx.lineTo(81, 76);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(68, 89);
    ctx.lineTo(112, 89);
    ctx.lineTo(105, 82);
    ctx.lineTo(75, 82);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  };

  const drawSectionHeading = (
    ctx: CanvasRenderingContext2D,
    dryRun: boolean,
    y: number,
    colX: number,
    colW: number,
    compact: boolean,
    numLabel: string,
    title: string,
    hebrewRight?: string
  ): number => {
    const headingY = y + (compact ? 6 : 10);
    const titleSize = compact ? 26 : 32;
    const hebSize = compact ? 25 : 31;
    const numSize = compact ? 16 : 19;
    const titleOffset = compact ? 32 : 40;
    const ruleOffset = compact ? 46 : 58;
    const bottomOffset = compact ? 68 : 84;

    if (!dryRun) {
      ctx.save();
      if (isRtlCard) {
        ctx.direction = 'rtl';
        ctx.textAlign = 'right';
        ctx.font = `600 ${numSize}px ${bodyFam}`;
        ctx.fillStyle = theme.accentColor;
        ctx.fillText(numLabel, colX + colW, headingY);

        ctx.font = `600 ${titleSize}px ${displayFam}`;
        ctx.fillStyle = theme.titleColor;
        ctx.fillText(title, colX + colW, headingY + titleOffset);
      } else {
        ctx.direction = 'ltr';
        ctx.textAlign = 'left';
        ctx.font = `600 ${numSize}px ${bodyFam}`;
        ctx.fillStyle = theme.accentColor;
        ctx.fillText(numLabel.toUpperCase(), colX, headingY);

        ctx.font = `600 ${titleSize}px ${displayFam}`;
        ctx.fillStyle = theme.titleColor;
        ctx.fillText(title, colX, headingY + titleOffset);

        if (hebrewRight) {
          ctx.direction = 'rtl';
          ctx.textAlign = 'right';
          ctx.font = `600 ${hebSize}px ${hebrewFont.canvasFamily}`;
          ctx.fillStyle = theme.accentColor;
          ctx.fillText(hebrewRight, colX + colW, headingY + titleOffset - 2);
        }
      }

      ctx.strokeStyle = theme.divider;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(colX, headingY + ruleOffset);
      ctx.lineTo(colX + colW, headingY + ruleOffset);
      ctx.stroke();
      ctx.restore();
    }
    return headingY + bottomOffset;
  };

  const renderLayout = (
    ctx: CanvasRenderingContext2D,
    dryRun: boolean,
    totalHeight: number
  ): number => {
    if (!dryRun) {
      ctx.fillStyle = theme.bg;
      ctx.fillRect(0, 0, width, totalHeight);

      ctx.strokeStyle = theme.borderOuter;
      ctx.lineWidth = 4;
      ctx.strokeRect(
        outerMargin,
        outerMargin,
        width - outerMargin * 2,
        totalHeight - outerMargin * 2
      );

      ctx.strokeStyle = theme.borderInner;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(
        innerMargin,
        innerMargin,
        width - innerMargin * 2,
        totalHeight - innerMargin * 2
      );

      const corners = [
        [innerMargin, innerMargin],
        [width - innerMargin, innerMargin],
        [innerMargin, totalHeight - innerMargin],
        [width - innerMargin, totalHeight - innerMargin],
      ];
      ctx.fillStyle = theme.borderInner;
      for (const [cx, cy] of corners) {
        ctx.beginPath();
        ctx.moveTo(cx, cy - 8);
        ctx.lineTo(cx + 8, cy);
        ctx.lineTo(cx, cy + 8);
        ctx.lineTo(cx - 8, cy);
        ctx.closePath();
        ctx.fill();
      }
    }

    let y = isLandscape ? 94 : 114;

    if (face.showFullMasthead) {
      if (isLandscape) {
        // Compact editorial horizontal masthead for landscape cards
        if (face.showEmblem) {
          if (!dryRun) {
            drawMenorahOnCanvas(ctx, width / 2, y, 1.0);
          }
          y += 100;
        }

        if (!dryRun) {
          ctx.save();
          ctx.direction = 'rtl';
          ctx.textAlign = 'center';
          ctx.font = `700 38px ${hebrewFont.canvasFamily}`;
          ctx.fillStyle = theme.accentColor;
          ctx.fillText('סֵדֶר הַדְלָקַת נֵרוֹת חֲנֻכָּה', width / 2, y);
          ctx.restore();
        }
        y += 46;

        if (!dryRun) {
          ctx.save();
          ctx.direction = isRtlCard ? 'rtl' : 'ltr';
          ctx.textAlign = 'center';
          ctx.font = `600 42px ${displayFam}`;
          ctx.fillStyle = theme.titleColor;
          ctx.fillText(copy.cardMainTitle, width / 2, y);
          ctx.restore();
        }
        y += 34;

        const subtitle = isRtlCard
          ? nusachConfig.hebrewLabel
          : `${nusachInfo.label}  ·  ${nusachConfig.hebrewLabel}`;
        if (!dryRun) {
          ctx.save();
          ctx.direction = isRtlCard ? 'rtl' : 'ltr';
          ctx.textAlign = 'center';
          ctx.font = `500 21px ${bodyFam}`;
          ctx.fillStyle = theme.mutedColor;
          ctx.fillText(subtitle, width / 2, y);

          ctx.strokeStyle = theme.borderInner;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(contentX, y + 22);
          ctx.lineTo(contentX + contentW, y + 22);
          ctx.stroke();
          ctx.restore();
        }
        y += 48;
      } else {
        if (face.showEmblem) {
          if (!dryRun) {
            drawMenorahOnCanvas(ctx, width / 2, y, 1.32);
          }
          y += 132;
        }

        if (!dryRun) {
          ctx.save();
          ctx.direction = 'rtl';
          ctx.textAlign = 'center';
          ctx.font = `700 46px ${hebrewFont.canvasFamily}`;
          ctx.fillStyle = theme.accentColor;
          ctx.fillText('סֵדֶר הַדְלָקַת נֵרוֹת חֲנֻכָּה', width / 2, y);
          ctx.restore();
        }
        y += 58;

        if (!dryRun) {
          ctx.save();
          ctx.direction = isRtlCard ? 'rtl' : 'ltr';
          ctx.textAlign = 'center';
          ctx.font = `600 50px ${displayFam}`;
          ctx.fillStyle = theme.titleColor;
          ctx.fillText(copy.cardMainTitle, width / 2, y);
          ctx.restore();
        }
        y += 42;

        const subtitle = isRtlCard
          ? nusachConfig.hebrewLabel
          : `${nusachInfo.label}  ·  ${nusachConfig.hebrewLabel}`;
        if (!dryRun) {
          ctx.save();
          ctx.direction = isRtlCard ? 'rtl' : 'ltr';
          ctx.textAlign = 'center';
          ctx.font = `500 24px ${bodyFam}`;
          ctx.fillStyle = theme.mutedColor;
          ctx.fillText(subtitle, width / 2, y);

          ctx.strokeStyle = theme.borderInner;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(width / 2 - 260, y + 26);
          ctx.lineTo(width / 2 + 260, y + 26);
          ctx.stroke();
          ctx.restore();
        }
        y += 64;
      }
    } else {
      // Compact Back-of-Card Masthead
      if (!dryRun) {
        ctx.save();
        ctx.direction = isRtlCard ? 'rtl' : 'ltr';
        ctx.textAlign = isRtlCard ? 'right' : 'left';
        ctx.font = `600 28px ${displayFam}`;
        ctx.fillStyle = theme.titleColor;
        ctx.fillText(
          face.sideTitle || copy.side2Title,
          isRtlCard ? contentX + contentW : contentX,
          y + 22
        );

        if (!isRtlCard) {
          ctx.direction = 'rtl';
          ctx.textAlign = 'right';
          ctx.font = `600 28px ${hebrewFont.canvasFamily}`;
          ctx.fillStyle = theme.accentColor;
          ctx.fillText(nusachConfig.hebrewLabel, contentX + contentW, y + 22);
        }

        ctx.strokeStyle = theme.borderInner;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(contentX, y + 42);
        ctx.lineTo(contentX + contentW, y + 42);
        ctx.stroke();
        ctx.restore();
      }
      y += isLandscape ? 60 : 74;
    }

    const hebrewWeight =
      hebrewFont.id === 'bellefair' || hebrewFont.id === 'suez' ? '400' : '600';

    let sectionCounter = 0;

    const renderSectionColumn = (
      sections: CardSectionKey[],
      colX: number,
      colW: number,
      startY: number,
      compact: boolean
    ): number => {
      let cy = startY;
      const hebrewBlessingFont = `${hebrewWeight} ${compact ? 28 : 35}px ${hebrewFont.canvasFamily}`;
      const hebrewPrayerFont = `${hebrewWeight} ${compact ? 25 : 32}px ${hebrewFont.canvasFamily}`;
      const hebLineStep = compact ? 40 : 50;
      const translitFont = `italic ${compact ? 17.5 : 20}px ${siteFont.bodyFamily}`;
      const translitLineStep = compact ? 24 : 28;
      const translationFont = `400 ${compact ? 19 : 22}px ${bodyFam}`;
      const translationLineStep = compact ? 26 : 30;

      const renderPrayerBlock = (
        title: string,
        subtitle: string | undefined,
        hebrew: string,
        transliteration: string,
        translation: string,
        isLast: boolean,
        fontStr: string
      ) => {
        if (!dryRun) {
          ctx.save();
          ctx.direction = isRtlCard ? 'rtl' : 'ltr';
          ctx.textAlign = isRtlCard ? 'right' : 'left';
          const anchorX = isRtlCard ? colX + colW : colX;
          ctx.font = `700 ${compact ? 18 : 21}px ${bodyFam}`;
          ctx.fillStyle = theme.accentColor;
          ctx.fillText(title, anchorX, cy + 16);
          if (subtitle) {
            ctx.font = `400 ${compact ? 16 : 18}px ${bodyFam}`;
            ctx.fillStyle = theme.mutedColor;
            ctx.fillText(subtitle, anchorX, cy + (compact ? 38 : 44));
          }
          ctx.restore();
        }
        cy += subtitle ? (compact ? 52 : 62) : compact ? 32 : 38;

        const hebLines = wrapLines(ctx, hebrew, colW, fontStr, true);
        if (!dryRun) {
          ctx.save();
          ctx.direction = 'rtl';
          ctx.textAlign = 'right';
          ctx.font = fontStr;
          ctx.fillStyle = theme.inkColor;
          hebLines.forEach((line, idx) => {
            ctx.fillText(line, colX + colW, cy + (compact ? 22 : 26) + idx * hebLineStep);
          });
          ctx.restore();
        }
        cy += hebLines.length * hebLineStep + (compact ? 8 : 10);

        if (langMode === 'full') {
          const tLines = wrapLines(ctx, transliteration, colW, translitFont, false);
          if (!dryRun) {
            ctx.save();
            ctx.direction = 'ltr';
            ctx.textAlign = 'left';
            ctx.font = translitFont;
            ctx.fillStyle = theme.mutedColor;
            tLines.forEach((line, idx) => {
              ctx.fillText(line, colX, cy + 16 + idx * translitLineStep);
            });
            ctx.restore();
          }
          cy += tLines.length * translitLineStep + 6;
        }

        if ((langMode === 'full' || langMode === 'bilingual') && translation.trim().length > 0) {
          const eLines = wrapLines(ctx, translation, colW, translationFont, isRtlCard);
          if (!dryRun) {
            ctx.save();
            ctx.direction = isRtlCard ? 'rtl' : 'ltr';
            ctx.textAlign = isRtlCard ? 'right' : 'left';
            ctx.font = translationFont;
            ctx.fillStyle = theme.inkColor;
            const tx = isRtlCard ? colX + colW : colX;
            eLines.forEach((line, idx) => {
              ctx.fillText(line, tx, cy + 18 + idx * translationLineStep);
            });
            ctx.restore();
          }
          cy += eLines.length * translationLineStep + 10;
        }

        if (!isLast) {
          if (!dryRun) {
            ctx.save();
            ctx.strokeStyle = theme.divider;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(colX, cy + 4);
            ctx.lineTo(colX + colW, cy + 4);
            ctx.stroke();
            ctx.restore();
          }
          cy += compact ? 18 : 22;
        } else {
          cy += compact ? 20 : 28;
        }
      };

      for (const sec of sections) {
        if (sec === 'instructions') {
          sectionCounter += 1;
          cy = drawSectionHeading(
            ctx,
            dryRun,
            cy,
            colX,
            colW,
            compact,
            `0${sectionCounter}`,
            copy.instructionsHeading,
            'הֲלָכוֹת וְסֵדֶר הַהַדְלָקָה'
          );

          const subColGap = compact ? 24 : 36;
          const subColW = (colW - subColGap) / 2;
          const stepTitleFont = `700 ${compact ? 18.5 : 22}px ${bodyFam}`;
          const stepBodyFont = `400 ${compact ? 17 : 20}px ${bodyFam}`;
          const stepLineStep = compact ? 24 : 29;

          for (let row = 0; row < 2; row++) {
            const leftStep = localizedSteps[row * 2];
            const rightStep = localizedSteps[row * 2 + 1];
            const leftLines = wrapLines(ctx, leftStep.text, subColW - 38, stepBodyFont, isRtlCard);
            const rightLines = wrapLines(
              ctx,
              rightStep.text,
              subColW - 38,
              stepBodyFont,
              isRtlCard
            );
            const rowLines = Math.max(leftLines.length, rightLines.length);
            const rowHeight = (compact ? 34 : 40) + rowLines * stepLineStep + (compact ? 14 : 18);

            if (!dryRun) {
              const pairItems = isRtlCard
                ? [
                    { step: leftStep, lines: leftLines, x: colX + subColW + subColGap },
                    { step: rightStep, lines: rightLines, x: colX },
                  ]
                : [
                    { step: leftStep, lines: leftLines, x: colX },
                    { step: rightStep, lines: rightLines, x: colX + subColW + subColGap },
                  ];
              pairItems.forEach(({ step, lines, x }) => {
                ctx.save();
                const r = compact ? 13 : 15;
                const badgeCx = isRtlCard ? x + subColW - r : x + r;
                const textAnchorX = isRtlCard ? x + subColW - (r * 2 + 10) : x + (r * 2 + 10);

                ctx.fillStyle = theme.accentColor;
                ctx.beginPath();
                ctx.arc(badgeCx, cy + 13, r, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = theme.bg;
                ctx.direction = 'ltr';
                ctx.textAlign = 'center';
                ctx.font = `700 ${compact ? 15 : 18}px ${siteFont.bodyFamily}`;
                ctx.fillText(step.num, badgeCx, cy + (compact ? 18 : 20));

                ctx.direction = isRtlCard ? 'rtl' : 'ltr';
                ctx.textAlign = isRtlCard ? 'right' : 'left';
                ctx.fillStyle = theme.titleColor;
                ctx.font = stepTitleFont;
                ctx.fillText(step.title, textAnchorX, cy + (compact ? 18 : 21));

                ctx.fillStyle = theme.inkColor;
                ctx.font = stepBodyFont;
                lines.forEach((line, idx) => {
                  ctx.fillText(line, textAnchorX, cy + (compact ? 44 : 52) + idx * stepLineStep);
                });
                ctx.restore();
              });
            }
            cy += rowHeight;
          }
          cy += 10;
        }

        if (sec === 'directionStrip') {
          const stripH = compact ? 48 : 56;
          if (!dryRun) {
            ctx.save();
            ctx.fillStyle = theme.panelBg;
            ctx.strokeStyle = theme.divider;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.roundRect(colX, cy, colW, stripH, 10);
            ctx.fill();
            ctx.stroke();

            ctx.direction = isRtlCard ? 'rtl' : 'ltr';
            ctx.font = `600 ${compact ? 17 : 20}px ${bodyFam}`;
            ctx.fillStyle = theme.titleColor;
            ctx.textAlign = isRtlCard ? 'right' : 'left';
            ctx.fillText(
              copy.placeRightToLeft,
              isRtlCard ? colX + colW - 20 : colX + 20,
              cy + (compact ? 30 : 35)
            );
            ctx.textAlign = isRtlCard ? 'left' : 'right';
            ctx.fillStyle = theme.accentColor;
            ctx.fillText(
              copy.lightLeftToRight,
              isRtlCard ? colX + 20 : colX + colW - 20,
              cy + (compact ? 30 : 35)
            );
            ctx.restore();
          }
          cy += stripH + (compact ? 18 : 24);
        }

        if (sec === 'customs') {
          const noteText = `${nusachInfo.label} — ${nusachInfo.householdRule} ${nusachInfo.lightingTimeNote}`;
          const noteFont = `500 ${compact ? 17.5 : 20}px ${bodyFam}`;
          const noteStep = compact ? 25 : 29;
          const noteLines = wrapLines(ctx, noteText, colW - 40, noteFont, isRtlCard);
          const boxHeight = noteLines.length * noteStep + (compact ? 28 : 34);

          if (!dryRun) {
            ctx.save();
            ctx.fillStyle = theme.panelBg;
            ctx.strokeStyle = theme.divider;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.roundRect(colX, cy, colW, boxHeight, 12);
            ctx.fill();
            ctx.stroke();

            ctx.direction = isRtlCard ? 'rtl' : 'ltr';
            ctx.textAlign = isRtlCard ? 'right' : 'left';
            ctx.fillStyle = theme.inkColor;
            ctx.font = noteFont;
            const nx = isRtlCard ? colX + colW - 20 : colX + 20;
            noteLines.forEach((line, idx) => {
              ctx.fillText(line, nx, cy + (compact ? 29 : 34) + idx * noteStep);
            });
            ctx.restore();
          }
          cy += boxHeight + (compact ? 24 : 34);
        }

        if (sec === 'blessings' && selectedBlessings.length > 0) {
          sectionCounter += 1;
          cy = drawSectionHeading(
            ctx,
            dryRun,
            cy,
            colX,
            colW,
            compact,
            `0${sectionCounter}`,
            `${copy.blessingsHeading} (${nusachInfo.shortLabel})`,
            'בִּרְכוֹת הַהַדְלָקָה'
          );

          selectedBlessings.forEach((blessing, bIdx) => {
            renderPrayerBlock(
              `0${bIdx + 1}. ${blessing.title}  —  ${blessing.nightRule}`,
              undefined,
              blessing.hebrew,
              blessing.transliteration,
              blessing.translation,
              bIdx === selectedBlessings.length - 1,
              hebrewBlessingFont
            );
          });
        }

        if (sec === 'haneirot') {
          sectionCounter += 1;
          cy = drawSectionHeading(
            ctx,
            dryRun,
            cy,
            colX,
            colW,
            compact,
            `0${sectionCounter}`,
            `${localizedHaneirot.title} (${nusachInfo.shortLabel})`,
            'הַנֵּרוֹת הַלָּלוּ'
          );
          renderPrayerBlock(
            copy.afterLightingLabel,
            localizedHaneirot.subtitle,
            localizedHaneirot.hebrew,
            localizedHaneirot.transliteration,
            localizedHaneirot.translation,
            true,
            hebrewPrayerFont
          );
        }

        if (sec === 'psalm30') {
          sectionCounter += 1;
          cy = drawSectionHeading(
            ctx,
            dryRun,
            cy,
            colX,
            colW,
            compact,
            `0${sectionCounter}`,
            localizedPsalm30.title,
            'מִזְמוֹר שִׁיר חֲנֻכַּת הַבַּיִת'
          );
          renderPrayerBlock(
            copy.tabPsalm30,
            localizedPsalm30.subtitle,
            localizedPsalm30.hebrew,
            localizedPsalm30.transliteration,
            localizedPsalm30.translation,
            true,
            hebrewPrayerFont
          );
        }

        if (sec === 'maoz' && selectedMaoz.length > 0) {
          const isFullMaoz = selectedMaoz.length === localizedMaoz.stanzas.length;
          sectionCounter += 1;
          cy = drawSectionHeading(
            ctx,
            dryRun,
            cy,
            colX,
            colW,
            compact,
            `0${sectionCounter}`,
            isFullMaoz ? copy.maozFullHeading : copy.maozHeading,
            'מָעוֹז צוּר יְשׁוּעָתִי'
          );

          if (isFullMaoz) {
            const subGap = compact ? 24 : 42;
            const subW = (colW - subGap) / 2;
            const compactHebFont = `${hebrewWeight} ${compact ? 20 : 25}px ${hebrewFont.canvasFamily}`;
            const compactHebStep = compact ? 30 : 38;
            const compactTranslitFont = `italic ${compact ? 14.5 : 17}px ${siteFont.bodyFamily}`;
            const compactTranslitStep = compact ? 19 : 23;
            const compactEngFont = `400 ${compact ? 15.5 : 18.5}px ${bodyFam}`;
            const compactEngStep = compact ? 21 : 25;
            const compactLabelFont = `700 ${compact ? 15.5 : 18}px ${bodyFam}`;

            for (let row = 0; row < selectedMaoz.length; row += 2) {
              const pair = [selectedMaoz[row], selectedMaoz[row + 1]].filter(Boolean);
              const colMetrics = pair.map((stanza) => {
                const hebLines = wrapLines(ctx, stanza.hebrew, subW, compactHebFont, true);
                const tLines =
                  langMode === 'full'
                    ? wrapLines(ctx, stanza.transliteration, subW, compactTranslitFont, false)
                    : [];
                const eLines =
                  langMode !== 'hebrew' && stanza.translation.trim().length > 0
                    ? wrapLines(ctx, stanza.translation, subW, compactEngFont, isRtlCard)
                    : [];

                let h = (compact ? 24 : 30) + hebLines.length * compactHebStep + 6;
                if (tLines.length > 0) h += tLines.length * compactTranslitStep + 5;
                if (eLines.length > 0) h += eLines.length * compactEngStep + 6;
                return { stanza, hebLines, tLines, eLines, h };
              });

              const rowHeight = Math.max(...colMetrics.map((m) => m.h));

              if (!dryRun) {
                colMetrics.forEach((m, colIdx) => {
                  const visualColIdx = isRtlCard ? 1 - colIdx : colIdx;
                  const cellX = colX + visualColIdx * (subW + subGap);
                  let my = cy;

                  ctx.save();
                  ctx.direction = isRtlCard ? 'rtl' : 'ltr';
                  ctx.textAlign = isRtlCard ? 'right' : 'left';
                  ctx.font = compactLabelFont;
                  ctx.fillStyle = theme.accentColor;
                  ctx.fillText(m.stanza.label, isRtlCard ? cellX + subW : cellX, my + 14);
                  my += compact ? 24 : 30;

                  ctx.direction = 'rtl';
                  ctx.textAlign = 'right';
                  ctx.font = compactHebFont;
                  ctx.fillStyle = theme.inkColor;
                  m.hebLines.forEach((line, idx) => {
                    ctx.fillText(line, cellX + subW, my + 18 + idx * compactHebStep);
                  });
                  my += m.hebLines.length * compactHebStep + 6;

                  if (m.tLines.length > 0) {
                    ctx.direction = 'ltr';
                    ctx.textAlign = 'left';
                    ctx.font = compactTranslitFont;
                    ctx.fillStyle = theme.mutedColor;
                    m.tLines.forEach((line, idx) => {
                      ctx.fillText(line, cellX, my + 13 + idx * compactTranslitStep);
                    });
                    my += m.tLines.length * compactTranslitStep + 5;
                  }

                  if (m.eLines.length > 0) {
                    ctx.direction = isRtlCard ? 'rtl' : 'ltr';
                    ctx.textAlign = isRtlCard ? 'right' : 'left';
                    ctx.font = compactEngFont;
                    ctx.fillStyle = theme.inkColor;
                    const ex = isRtlCard ? cellX + subW : cellX;
                    m.eLines.forEach((line, idx) => {
                      ctx.fillText(line, ex, my + 14 + idx * compactEngStep);
                    });
                  }
                  ctx.restore();
                });
              }

              cy += rowHeight;
              const isLastRow = row + 2 >= selectedMaoz.length;
              if (!isLastRow) {
                if (!dryRun) {
                  ctx.save();
                  ctx.strokeStyle = theme.divider;
                  ctx.lineWidth = 1;
                  ctx.beginPath();
                  ctx.moveTo(colX, cy + 5);
                  ctx.lineTo(colX + colW, cy + 5);
                  ctx.stroke();
                  ctx.restore();
                }
                cy += compact ? 16 : 22;
              } else {
                cy += compact ? 20 : 26;
              }
            }
          } else {
            selectedMaoz.forEach((stanza, idx) => {
              renderPrayerBlock(
                stanza.label,
                undefined,
                stanza.hebrew,
                stanza.transliteration,
                stanza.translation,
                idx === selectedMaoz.length - 1,
                hebrewPrayerFont
              );
            });
          }
        }
      }

      return cy;
    };

    if (isLandscape && face.sections.length > 1) {
      const [col1Sections, col2Sections] = splitSectionsForLandscape(face.sections, maozOption);
      const colGap = 68;
      const colW = (contentW - colGap) / 2;
      const firstColX = isRtlCard ? contentX + colW + colGap : contentX;
      const secondColX = isRtlCard ? contentX : contentX + colW + colGap;

      const col1EndY = renderSectionColumn(col1Sections, firstColX, colW, y, true);
      const col2EndY = renderSectionColumn(col2Sections, secondColX, colW, y, true);
      const bodyEndY = Math.max(col1EndY, col2EndY);

      if (!dryRun) {
        const dividerX = contentX + colW + colGap / 2;
        ctx.save();
        ctx.strokeStyle = theme.divider;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(dividerX, y);
        ctx.lineTo(dividerX, Math.max(bodyEndY - 12, totalHeight - 150));
        ctx.stroke();
        ctx.restore();
      }
      y = bodyEndY;
    } else {
      y = renderSectionColumn(face.sections, contentX, contentW, y, false);
    }

    // FOOTER
    const footerY = dryRun ? y + 32 : Math.max(y + 32, totalHeight - (isLandscape ? 124 : 136));
    if (!dryRun) {
      ctx.save();
      ctx.strokeStyle = theme.borderInner;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(contentX, footerY - 20);
      ctx.lineTo(contentX + contentW, footerY - 20);
      ctx.stroke();

      ctx.direction = isRtlCard ? 'rtl' : 'ltr';
      ctx.textAlign = 'center';

      if (face.footerNote) {
        ctx.font = `600 20px ${bodyFam}`;
        ctx.fillStyle = theme.accentColor;
        ctx.fillText(face.footerNote, width / 2, footerY + 12);
        ctx.font = `500 17px ${bodyFam}`;
        ctx.fillStyle = theme.mutedColor;
        ctx.fillText(
          `${copy.frontFooterNote} · ${nusachInfo.label} · ${CARD_LANGUAGES[cardLang].nativeName}`,
          width / 2,
          footerY + 42
        );
      } else if (face.showDedicationFooter) {
        ctx.font = `600 21px ${displayFam}`;
        ctx.fillStyle = theme.titleColor;
        const footerMain = dedication.trim() ? dedication.trim() : copy.backFooterNote;
        ctx.fillText(footerMain, width / 2, footerY + 12);

        ctx.font = `500 17px ${bodyFam}`;
        ctx.fillStyle = theme.mutedColor;
        ctx.fillText(
          `${nusachInfo.label} · ${CARD_LANGUAGES[cardLang].nativeName}${
            face.sideId === 'back' ? ` · ${copy.side2Title}` : ''
          }`,
          width / 2,
          footerY + 42
        );
      }
      ctx.restore();
    }

    return footerY + 68;
  };

  const measuredHeight = renderLayout(measureCtx, true, minHeight);
  const finalHeight = Math.max(minHeight, Math.ceil(measuredHeight + 64));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = finalHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  renderLayout(ctx, false, finalHeight);

  return new Promise<Blob | null>((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png', 1.0);
  });
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildStandaloneHtmlCard(faces: CardFaceSpec[], options: CardBuildOptions): string {
  const {
    theme,
    orientation,
    nusachConfig,
    cardLang,
    siteFont,
    hebrewFont,
    langMode,
    maozOption,
    dedication,
  } = options;
  const isLandscape = orientation === 'landscape';
  const copy = getCardCopy(cardLang);
  const nusachInfo = getCardNusachInfo(nusachConfig.id, cardLang);
  const localizedSteps = getCardLightingSteps(cardLang);
  const localizedHaneirot = getCardHaneirot(nusachConfig.id, cardLang);
  const localizedPsalm30 = getCardPsalm30(cardLang);
  const localizedMaoz = getCardMaozTzur(cardLang);
  const isRtlCard = isRtlCardLang(cardLang);
  const selectedBlessings = getSelectedBlessings(options);
  const selectedMaoz = getSelectedMaozStanzas(maozOption, cardLang);

  const renderSectionHtml = (sec: CardSectionKey): string => {
        if (sec === 'instructions') {
          return `
            <section class="section">
              <div class="sec-head">
                <h2>${escapeHtml(copy.instructionsHeading)}</h2>
                ${!isRtlCard ? '<span class="heb-label">הֲלָכוֹת וְסֵדֶר הַהַדְלָקָה</span>' : ''}
              </div>
              <div class="steps-grid">
                ${localizedSteps
                  .map(
                    (s) => `
                  <div class="step">
                    <span class="step-num">${s.num}</span>
                    <div>
                      <strong>${escapeHtml(s.title)}</strong>
                      <p>${escapeHtml(s.text)}</p>
                    </div>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </section>
          `;
        }
        if (sec === 'directionStrip') {
          return `
            <div class="dir-strip">
              <span>${escapeHtml(copy.placeRightToLeft)}</span>
              <span>${escapeHtml(copy.lightLeftToRight)}</span>
            </div>
          `;
        }
        if (sec === 'customs') {
          return `
            <div class="custom-note">
              <strong>${escapeHtml(nusachInfo.label)}:</strong>
              ${escapeHtml(nusachInfo.householdRule)} ${escapeHtml(nusachInfo.lightingTimeNote)}
            </div>
          `;
        }
        if (sec === 'blessings' && selectedBlessings.length > 0) {
          return `
            <section class="section">
              <div class="sec-head">
                <h2>${escapeHtml(copy.blessingsHeading)} (${escapeHtml(nusachInfo.shortLabel)})</h2>
                ${!isRtlCard ? '<span class="heb-label">בִּרְכוֹת הַהַדְלָקָה</span>' : ''}
              </div>
              ${selectedBlessings
                .map(
                  (b, i) => `
                <div class="prayer">
                  <div class="prayer-meta">0${i + 1}. ${escapeHtml(b.title)} — ${escapeHtml(
                    b.nightRule
                  )}</div>
                  <p class="hebrew" dir="rtl">${escapeHtml(b.hebrew)}</p>
                  ${
                    langMode === 'full'
                      ? `<p class="translit" dir="ltr">${escapeHtml(b.transliteration)}</p>`
                      : ''
                  }
                  ${
                    langMode !== 'hebrew' && b.translation
                      ? `<p class="english">${escapeHtml(b.translation)}</p>`
                      : ''
                  }
                </div>
              `
                )
                .join('')}
            </section>
          `;
        }
        if (sec === 'haneirot') {
          return `
            <section class="section">
              <div class="sec-head">
                <h2>${escapeHtml(localizedHaneirot.title)} (${escapeHtml(nusachInfo.shortLabel)})</h2>
                ${!isRtlCard ? '<span class="heb-label">הַנֵּרוֹת הַלָּלוּ</span>' : ''}
              </div>
              <div class="prayer">
                <div class="prayer-sub">${escapeHtml(localizedHaneirot.subtitle)}</div>
                <p class="hebrew" dir="rtl">${escapeHtml(localizedHaneirot.hebrew)}</p>
                ${
                  langMode === 'full'
                    ? `<p class="translit" dir="ltr">${escapeHtml(localizedHaneirot.transliteration)}</p>`
                    : ''
                }
                ${
                  langMode !== 'hebrew' && localizedHaneirot.translation
                    ? `<p class="english">${escapeHtml(localizedHaneirot.translation)}</p>`
                    : ''
                }
              </div>
            </section>
          `;
        }
        if (sec === 'psalm30') {
          return `
            <section class="section">
              <div class="sec-head">
                <h2>${escapeHtml(localizedPsalm30.title)}</h2>
                ${!isRtlCard ? '<span class="heb-label">מִזְמוֹר שִׁיר חֲנֻכַּת הַבַּיִת</span>' : ''}
              </div>
              <div class="prayer">
                <div class="prayer-sub">${escapeHtml(localizedPsalm30.subtitle)}</div>
                <p class="hebrew" dir="rtl">${escapeHtml(localizedPsalm30.hebrew)}</p>
                ${
                  langMode === 'full'
                    ? `<p class="translit" dir="ltr">${escapeHtml(localizedPsalm30.transliteration)}</p>`
                    : ''
                }
                ${
                  langMode !== 'hebrew' && localizedPsalm30.translation
                    ? `<p class="english">${escapeHtml(localizedPsalm30.translation)}</p>`
                    : ''
                }
              </div>
            </section>
          `;
        }
        if (sec === 'maoz' && selectedMaoz.length > 0) {
          const isFullMaoz = selectedMaoz.length === localizedMaoz.stanzas.length;
          return `
            <section class="section">
              <div class="sec-head">
                <h2>${escapeHtml(isFullMaoz ? copy.maozFullHeading : copy.maozHeading)}</h2>
                ${!isRtlCard ? '<span class="heb-label">מָעוֹז צוּר יְשׁוּעָתִי</span>' : ''}
              </div>
              <div class="${isFullMaoz ? 'maoz-grid' : ''}">
              ${selectedMaoz
                .map(
                  (stanza) => `
                <div class="prayer ${isFullMaoz ? 'maoz-compact' : ''}">
                  <div class="prayer-meta">${escapeHtml(stanza.label)}</div>
                  <p class="hebrew" dir="rtl">${escapeHtml(stanza.hebrew)}</p>
                  ${
                    langMode === 'full'
                      ? `<p class="translit" dir="ltr">${escapeHtml(stanza.transliteration)}</p>`
                      : ''
                  }
                  ${
                    langMode !== 'hebrew' && stanza.translation
                      ? `<p class="english">${escapeHtml(stanza.translation)}</p>`
                      : ''
                  }
                </div>
              `
                )
                .join('')}
              </div>
            </section>
          `;
        }
        return '';
  };

  const renderFaceHtml = (face: CardFaceSpec): string => {
    let sectionsHtml = '';
    if (isLandscape && face.sections.length > 1) {
      const [col1, col2] = splitSectionsForLandscape(face.sections, maozOption);
      sectionsHtml = `
        <div class="landscape-cols">
          <div class="landscape-col landscape-col-primary">${col1.map(renderSectionHtml).join('')}</div>
          <div class="landscape-col">${col2.map(renderSectionHtml).join('')}</div>
        </div>
      `;
    } else {
      sectionsHtml = face.sections.map(renderSectionHtml).join('');
    }

    const headerHtml = face.showFullMasthead
      ? `
        <header>
          <p class="heb-title">סֵדֶר הַדְלָקַת נֵרוֹת חֲנֻכָּה</p>
          <h1>${escapeHtml(copy.cardMainTitle)}</h1>
          <p class="subtitle">${
            isRtlCard
              ? escapeHtml(nusachConfig.hebrewLabel)
              : `${escapeHtml(nusachInfo.label)} · ${escapeHtml(nusachConfig.hebrewLabel)}`
          }</p>
        </header>
      `
      : `
        <header class="compact-head">
          <h2>${escapeHtml(face.sideTitle || copy.side2Title)}</h2>
          <span class="heb-label">${escapeHtml(nusachConfig.hebrewLabel)}</span>
        </header>
      `;

    const footerHtml = face.footerNote
      ? `
        <footer>
          <p class="ded">${escapeHtml(face.footerNote)}</p>
          <p class="meta">${escapeHtml(copy.frontFooterNote)} · ${escapeHtml(
          nusachInfo.label
        )} · ${escapeHtml(CARD_LANGUAGES[cardLang].nativeName)}</p>
        </footer>
      `
      : `
        <footer>
          <p class="ded">${
            dedication.trim() ? escapeHtml(dedication.trim()) : escapeHtml(copy.backFooterNote)
          }</p>
          <p class="meta">${escapeHtml(nusachInfo.label)} · ${escapeHtml(
          CARD_LANGUAGES[cardLang].nativeName
        )}${face.sideId === 'back' ? ` · ${escapeHtml(copy.side2Title)}` : ''}</p>
        </footer>
      `;

    return `
      <article class="card ${isLandscape ? 'card-landscape' : ''}">
        <div class="inner">
          ${headerHtml}
          ${sectionsHtml}
          ${footerHtml}
        </div>
      </article>
    `;
  };

  return `<!doctype html>
<html lang="${cardLang}" dir="${isRtlCard ? 'rtl' : 'ltr'}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(copy.cardMainTitle)} — ${escapeHtml(nusachInfo.label)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=${hebrewFont.googleSpec}&${siteFont.googleSpec}&display=swap" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 24px;
      background: #ece7dc;
      font-family: ${isRtlCard ? hebrewFont.cssFamily : siteFont.bodyFamily};
      color: ${theme.inkColor};
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .toolbar { max-width: ${isLandscape ? '1060px' : '820px'}; margin: 0 auto 16px; display: flex; justify-content: space-between; align-items: center; }
    .toolbar span { font-size: 13px; color: #44403C; }
    .print-btn {
      background: #1D3B6E; color: #F9F6F0; border: none; padding: 10px 18px;
      border-radius: 8px; font-weight: 600; font-size: 14px; cursor: pointer;
    }
    .card {
      max-width: ${isLandscape ? '1060px' : '820px'}; margin: 0 auto 28px; background: ${theme.bg};
      border: 3px solid ${theme.borderOuter}; padding: ${isLandscape ? '8px' : '10px'};
    }
    .inner { border: 1px solid ${theme.borderInner}; padding: ${isLandscape ? '20px 26px' : '28px 34px'}; }
    header { text-align: center; padding-bottom: ${isLandscape ? '12px' : '16px'}; border-bottom: 1px solid ${theme.borderInner}; margin-bottom: ${isLandscape ? '16px' : '20px'}; }
    header.compact-head { display: flex; justify-content: space-between; align-items: baseline; text-align: start; }
    header.compact-head h2 { font-family: ${isRtlCard ? hebrewFont.cssFamily : siteFont.displayFamily}; font-size: 20px; margin: 0; color: ${theme.titleColor}; }
    .heb-title { font-family: ${hebrewFont.cssFamily}; font-size: ${isLandscape ? '24px' : '28px'}; font-weight: 700; color: ${theme.accentColor}; direction: rtl; margin: 0 0 4px; }
    h1 { font-family: ${isRtlCard ? hebrewFont.cssFamily : siteFont.displayFamily}; font-size: ${isLandscape ? '24px' : '28px'}; margin: 0 0 4px; color: ${theme.titleColor}; }
    .subtitle { font-size: ${isLandscape ? '12px' : '13px'}; color: ${theme.mutedColor}; margin: 0; }
    .landscape-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; align-items: start; }
    .landscape-col-primary { padding-inline-end: 22px; border-inline-end: 1px solid ${theme.divider}; }
    .section { margin-bottom: ${isLandscape ? '14px' : '20px'}; }
    .sec-head { display: flex; justify-content: space-between; align-items: baseline; border-bottom: 1px solid ${theme.divider}; padding-bottom: 5px; margin-bottom: 10px; }
    .sec-head h2 { font-family: ${isRtlCard ? hebrewFont.cssFamily : siteFont.displayFamily}; font-size: ${isLandscape ? '15.5px' : '17px'}; margin: 0; color: ${theme.titleColor}; }
    .heb-label { font-family: ${hebrewFont.cssFamily}; font-size: ${isLandscape ? '16px' : '18px'}; color: ${theme.accentColor}; direction: rtl; }
    .steps-grid { display: grid; grid-template-columns: 1fr 1fr; gap: ${isLandscape ? '10px 14px' : '12px 18px'}; }
    .step { display: flex; gap: 8px; align-items: flex-start; font-size: ${isLandscape ? '11px' : '12px'}; line-height: 1.45; }
    .step strong { display: block; color: ${theme.titleColor}; margin-bottom: 2px; }
    .step p { margin: 0; }
    .step-num { width: 18px; height: 18px; border-radius: 999px; background: ${theme.accentColor}; color: ${theme.bg}; display: inline-flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 700; flex-shrink: 0; margin-top: 2px; }
    .dir-strip { display: flex; justify-content: space-between; gap: 10px; background: ${theme.panelBg}; border: 1px solid ${theme.divider}; border-radius: 8px; padding: 8px 12px; font-size: ${isLandscape ? '11px' : '12px'}; font-weight: 600; color: ${theme.titleColor}; margin-bottom: 12px; }
    .custom-note { background: ${theme.panelBg}; border: 1px solid ${theme.divider}; border-radius: 8px; padding: 8px 12px; font-size: ${isLandscape ? '11px' : '12px'}; line-height: 1.5; margin-bottom: 14px; }
    .prayer { padding: ${isLandscape ? '7px 0' : '9px 0'}; border-bottom: 1px solid ${theme.divider}; }
    .prayer:last-child { border-bottom: none; }
    .prayer-meta { font-size: ${isLandscape ? '11px' : '12px'}; font-weight: 700; color: ${theme.accentColor}; margin-bottom: 2px; }
    .prayer-sub { font-size: 10.5px; color: ${theme.mutedColor}; margin-bottom: 5px; }
    .hebrew { font-family: ${hebrewFont.cssFamily}; font-size: ${isLandscape ? '18px' : '21px'}; line-height: ${isLandscape ? '1.8' : '1.9'}; direction: rtl; text-align: right; margin: 3px 0 5px; color: ${theme.inkColor}; }
    .translit { font-family: ${siteFont.bodyFamily}; font-size: ${isLandscape ? '10.5px' : '11.5px'}; font-style: italic; color: ${theme.mutedColor}; line-height: 1.5; margin: 0 0 5px; direction: ltr; text-align: left; }
    .english { font-size: ${isLandscape ? '11.5px' : '12.5px'}; line-height: 1.55; margin: 0; color: ${theme.inkColor}; }
    .maoz-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 16px; }
    .prayer.maoz-compact { padding: 5px 0; border-bottom: 1px solid ${theme.divider}; }
    .prayer.maoz-compact .hebrew { font-size: ${isLandscape ? '14.5px' : '16.5px'}; line-height: 1.7; margin: 2px 0 3px; }
    .prayer.maoz-compact .translit { font-size: ${isLandscape ? '9.5px' : '10px'}; line-height: 1.35; margin: 0 0 3px; }
    .prayer.maoz-compact .english { font-size: ${isLandscape ? '10px' : '11px'}; line-height: 1.4; }
    footer { text-align: center; border-top: 1px solid ${theme.borderInner}; padding-top: 12px; margin-top: 12px; }
    footer .ded { font-family: ${isRtlCard ? hebrewFont.cssFamily : siteFont.displayFamily}; font-size: 13.5px; color: ${theme.titleColor}; margin: 0 0 3px; }
    footer .meta { font-size: 10.5px; color: ${theme.mutedColor}; margin: 0; }
    @page { size: letter ${isLandscape ? 'landscape' : 'portrait'}; margin: ${isLandscape ? '0.35in' : '0.45in'}; }
    @media print {
      body { padding: 0; background: #fff; }
      .toolbar { display: none; }
      .card { max-width: 100%; border-width: 2px; margin: 0; page-break-after: always; break-after: page; }
      .card:last-of-type { page-break-after: auto; break-after: auto; }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <span>${escapeHtml(copy.cardMainTitle)} · ${escapeHtml(CARD_LANGUAGES[cardLang].nativeName)}</span>
    <button class="print-btn" onclick="window.print()">Print / PDF</button>
  </div>
  ${faces.map(renderFaceHtml).join('')}
</body>
</html>`;
}

function buildPlainTextCard(faces: CardFaceSpec[], options: CardBuildOptions): string {
  const { nusachConfig, cardLang, langMode, maozOption, dedication } = options;
  const copy = getCardCopy(cardLang);
  const nusachInfo = getCardNusachInfo(nusachConfig.id, cardLang);
  const localizedSteps = getCardLightingSteps(cardLang);
  const localizedHaneirot = getCardHaneirot(nusachConfig.id, cardLang);
  const localizedPsalm30 = getCardPsalm30(cardLang);
  const localizedMaoz = getCardMaozTzur(cardLang);
  const selectedBlessings = getSelectedBlessings(options);
  const selectedMaoz = getSelectedMaozStanzas(maozOption, cardLang);

  const parts: string[] = [
    `${copy.cardMainTitle.toUpperCase()} — ${nusachInfo.label.toUpperCase()} (${CARD_LANGUAGES[cardLang].nativeName})`,
    `סֵדֶר הַדְלָקַת נֵרוֹת חֲנֻכָּה · ${nusachConfig.hebrewLabel}`,
    '',
  ];

  faces.forEach((face) => {
    if (faces.length === 2) {
      parts.push(
        face.sideId === 'front' ? `=== ${copy.side1Title} ===` : `=== ${copy.side2Title} ===`
      );
      parts.push('');
    }

    face.sections.forEach((sec) => {
      if (sec === 'instructions') {
        parts.push(copy.instructionsHeading.toUpperCase());
        localizedSteps.forEach((s) => parts.push(`${s.num}. ${s.title}: ${s.text}`));
        parts.push('');
      }
      if (sec === 'directionStrip') {
        parts.push(`${copy.placeRightToLeft} | ${copy.lightLeftToRight}`);
        parts.push('');
      }
      if (sec === 'customs') {
        parts.push(`${nusachInfo.label}: ${nusachInfo.householdRule} ${nusachInfo.lightingTimeNote}`);
        parts.push('');
      }
      if (sec === 'blessings' && selectedBlessings.length > 0) {
        parts.push(copy.blessingsHeading.toUpperCase());
        selectedBlessings.forEach((b, i) => {
          parts.push(`${i + 1}. ${b.title} (${b.nightRule})`);
          parts.push(b.hebrew);
          if (langMode === 'full') parts.push(b.transliteration);
          if (langMode !== 'hebrew' && b.translation) parts.push(b.translation);
          parts.push('');
        });
      }
      if (sec === 'haneirot') {
        parts.push(`${localizedHaneirot.title.toUpperCase()} (${nusachInfo.shortLabel})`);
        parts.push(localizedHaneirot.hebrew);
        if (langMode === 'full') parts.push(localizedHaneirot.transliteration);
        if (langMode !== 'hebrew' && localizedHaneirot.translation) {
          parts.push(localizedHaneirot.translation);
        }
        parts.push('');
      }
      if (sec === 'psalm30') {
        parts.push(localizedPsalm30.title.toUpperCase());
        parts.push(localizedPsalm30.hebrew);
        if (langMode === 'full') parts.push(localizedPsalm30.transliteration);
        if (langMode !== 'hebrew' && localizedPsalm30.translation) {
          parts.push(localizedPsalm30.translation);
        }
        parts.push('');
      }
      if (sec === 'maoz' && selectedMaoz.length > 0) {
        parts.push(
          (selectedMaoz.length === localizedMaoz.stanzas.length
            ? copy.maozFullHeading
            : copy.maozHeading
          ).toUpperCase()
        );
        selectedMaoz.forEach((stanza) => {
          parts.push(stanza.label);
          parts.push(stanza.hebrew);
          if (langMode === 'full') parts.push(stanza.transliteration);
          if (langMode !== 'hebrew' && stanza.translation) parts.push(stanza.translation);
          parts.push('');
        });
      }
    });
  });

  parts.push(dedication.trim() || copy.backFooterNote);
  return parts.join('\n');
}

function CardFacePreview({
  face,
  options,
}: {
  face: CardFaceSpec;
  options: CardBuildOptions;
}) {
  const {
    theme,
    orientation,
    nusachConfig,
    cardLang,
    siteFont,
    hebrewFont,
    langMode,
    maozOption,
    dedication,
  } = options;
  const isLandscape = orientation === 'landscape';
  const typo = getTypographyForFace(face, options);
  const fs = typo.fontScale;
  const ls = typo.leadingScale;
  const trackingEm = typo.trackingEm;

  const px = (base: number) => `${(base * fs).toFixed(2)}px`;
  const lh = (base: number) => Number((base * ls).toFixed(3));
  const latinTrack = `${trackingEm.toFixed(3)}em`;
  const hebWordSpace = `${(trackingEm * 2.2).toFixed(3)}em`;

  const copy = getCardCopy(cardLang);
  const nusachInfo = getCardNusachInfo(nusachConfig.id, cardLang);
  const localizedSteps = getCardLightingSteps(cardLang);
  const localizedHaneirot = getCardHaneirot(nusachConfig.id, cardLang);
  const localizedPsalm30 = getCardPsalm30(cardLang);
  const localizedMaoz = getCardMaozTzur(cardLang);
  const isRtlCard = isRtlCardLang(cardLang);
  const selectedBlessings = getSelectedBlessings(options);
  const selectedMaoz = getSelectedMaozStanzas(maozOption, cardLang);
  const activePhoto = shouldShowPhotoOnFace(face, options.photo) ? options.photo : null;

  const bodyTextStyle = isRtlCard
    ? { letterSpacing: '0em', wordSpacing: hebWordSpace }
    : { letterSpacing: latinTrack };

  const hebrewTextStyle = {
    letterSpacing: '0em',
    wordSpacing: hebWordSpace,
  };

  const renderPhotoBlock = (placement: CardPhotoPlacement) => {
    if (!activePhoto || activePhoto.placement !== placement) return null;

    const frameClasses = (() => {
      if (activePhoto.shape === 'circle') {
        if (activePhoto.size === 'sm') return 'w-24 h-24 rounded-full';
        if (activePhoto.size === 'lg') return 'w-40 h-40 rounded-full';
        return 'w-32 h-32 rounded-full';
      }
      if (activePhoto.shape === 'wide') {
        if (activePhoto.size === 'sm') return 'w-3/4 h-24 rounded-lg';
        if (activePhoto.size === 'lg') return 'w-full h-44 rounded-xl';
        return 'w-11/12 h-32 rounded-lg';
      }
      if (activePhoto.size === 'sm') return 'w-44 h-28 rounded-lg';
      if (activePhoto.size === 'lg') return 'w-72 h-48 rounded-xl';
      return 'w-56 h-36 rounded-xl';
    })();

    return (
      <figure className={placement === 'masthead' ? 'mb-3 text-center' : 'my-4 text-center'}>
        <img
          src={activePhoto.dataUrl}
          alt={activePhoto.caption.trim() || 'Custom card photo'}
          className={`mx-auto object-cover shadow-xs ${frameClasses}`}
          style={{ border: `2px solid ${theme.borderInner}` }}
        />
        {activePhoto.caption.trim() && (
          <figcaption
            className="italic mt-1.5"
            style={{
              color: theme.mutedColor,
              fontSize: px(11),
              lineHeight: lh(1.35),
              ...bodyTextStyle,
            }}
          >
            {activePhoto.caption.trim()}
          </figcaption>
        )}
      </figure>
    );
  };

  const renderSection = (sec: CardSectionKey) => {
    if (sec === 'instructions') {
      return (
        <div key="sec-instructions" className="mb-6">
          <div
            className="flex flex-wrap items-baseline justify-between gap-2 pb-2 mb-4"
            style={{ borderBottom: `1px solid ${theme.divider}` }}
          >
            <h5
              className="font-serif font-semibold"
              style={{
                color: theme.titleColor,
                fontSize: px(isLandscape ? 16 : 18),
                lineHeight: lh(1.3),
                ...bodyTextStyle,
              }}
            >
              {copy.instructionsHeading}
            </h5>
            {!isRtlCard && (
              <span
                className="font-hebrew"
                style={{
                  color: theme.accentColor,
                  fontSize: px(isLandscape ? 15 : 16),
                  ...hebrewTextStyle,
                }}
                dir="rtl"
              >
                הֲלָכוֹת וְסֵדֶר הַהַדְלָקָה
              </span>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {localizedSteps.map((step) => (
              <div
                key={step.num}
                className="flex items-start gap-2.5"
                style={{
                  fontSize: px(isLandscape ? 11.5 : 12),
                  lineHeight: lh(1.55),
                  ...bodyTextStyle,
                }}
              >
                <span
                  className="w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 mt-0.5"
                  style={{
                    backgroundColor: theme.accentColor,
                    color: theme.bg,
                    letterSpacing: '0em',
                  }}
                >
                  {step.num}
                </span>
                <div>
                  <p className="font-semibold" style={{ color: theme.titleColor }}>
                    {step.title}
                  </p>
                  <p className="mt-0.5 opacity-90">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (sec === 'directionStrip') {
      return (
        <div
          key="sec-dir"
          className="mb-5 rounded-lg px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 font-medium"
          style={{
            backgroundColor: theme.panelBg,
            border: `1px solid ${theme.divider}`,
            fontSize: px(isLandscape ? 11.5 : 12),
            lineHeight: lh(1.4),
            ...bodyTextStyle,
          }}
        >
          <span style={{ color: theme.titleColor }}>{copy.placeRightToLeft}</span>
          <span style={{ color: theme.accentColor }}>{copy.lightLeftToRight}</span>
        </div>
      );
    }

    if (sec === 'customs') {
      return (
        <div
          key="sec-customs"
          className="mb-6 rounded-lg px-3.5 py-2.5"
          style={{
            backgroundColor: theme.panelBg,
            border: `1px solid ${theme.divider}`,
            fontSize: px(isLandscape ? 11.5 : 12),
            lineHeight: lh(1.55),
            ...bodyTextStyle,
          }}
        >
          <strong style={{ color: theme.titleColor }}>{nusachInfo.label}:</strong>{' '}
          {nusachInfo.householdRule} {nusachInfo.lightingTimeNote}
        </div>
      );
    }

    if (sec === 'blessings' && selectedBlessings.length > 0) {
      return (
        <div key="sec-blessings" className="mb-6">
          <div
            className="flex flex-wrap items-baseline justify-between gap-2 pb-2 mb-3"
            style={{ borderBottom: `1px solid ${theme.divider}` }}
          >
            <h5
              className="font-serif font-semibold"
              style={{
                color: theme.titleColor,
                fontSize: px(isLandscape ? 16 : 18),
                lineHeight: lh(1.3),
                ...bodyTextStyle,
              }}
            >
              {copy.blessingsHeading} ({nusachInfo.shortLabel})
            </h5>
            {!isRtlCard && (
              <span
                className="font-hebrew"
                style={{
                  color: theme.accentColor,
                  fontSize: px(isLandscape ? 15 : 16),
                  ...hebrewTextStyle,
                }}
                dir="rtl"
              >
                בִּרְכוֹת הַהַדְלָקָה
              </span>
            )}
          </div>
          <div className="space-y-4">
            {selectedBlessings.map((blessing, idx) => (
              <div
                key={`card-b-${nusachConfig.id}-${blessing.id}`}
                className="pb-3.5 last:pb-0"
                style={{
                  borderBottom:
                    idx < selectedBlessings.length - 1 ? `1px solid ${theme.divider}` : 'none',
                }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                  <span
                    className="font-semibold"
                    style={{
                      color: theme.accentColor,
                      fontSize: px(12),
                      ...bodyTextStyle,
                    }}
                  >
                    0{idx + 1}. {blessing.title}
                  </span>
                  <span
                    style={{
                      color: theme.mutedColor,
                      fontSize: px(11),
                      ...bodyTextStyle,
                    }}
                  >
                    {blessing.nightRule}
                  </span>
                </div>
                <p
                  className="font-hebrew text-right"
                  style={{
                    fontSize: px(isLandscape ? 18 : 20),
                    lineHeight: lh(1.92),
                    ...hebrewTextStyle,
                  }}
                  dir="rtl"
                >
                  {blessing.hebrew}
                </p>
                {langMode === 'full' && (
                  <p
                    className="italic mt-1.5 text-left"
                    style={{
                      color: theme.mutedColor,
                      fontFamily: siteFont.bodyFamily,
                      fontSize: px(11.5),
                      lineHeight: lh(1.55),
                      letterSpacing: latinTrack,
                    }}
                    dir="ltr"
                  >
                    {blessing.transliteration}
                  </p>
                )}
                {langMode !== 'hebrew' && blessing.translation && (
                  <p
                    className="mt-1"
                    style={{
                      fontSize: px(12.5),
                      lineHeight: lh(1.58),
                      ...bodyTextStyle,
                    }}
                  >
                    {blessing.translation}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (sec === 'haneirot') {
      return (
        <div key="sec-haneirot" className="mb-6">
          <div
            className="flex flex-wrap items-baseline justify-between gap-2 pb-2 mb-3"
            style={{ borderBottom: `1px solid ${theme.divider}` }}
          >
            <h5
              className="font-serif font-semibold"
              style={{
                color: theme.titleColor,
                fontSize: px(isLandscape ? 16 : 18),
                lineHeight: lh(1.3),
                ...bodyTextStyle,
              }}
            >
              {localizedHaneirot.title} ({nusachInfo.shortLabel})
            </h5>
            {!isRtlCard && (
              <span
                className="font-hebrew"
                style={{
                  color: theme.accentColor,
                  fontSize: px(isLandscape ? 15 : 16),
                  ...hebrewTextStyle,
                }}
                dir="rtl"
              >
                הַנֵּרוֹת הַלָּלוּ
              </span>
            )}
          </div>
          <p
            className="mb-1.5"
            style={{ color: theme.mutedColor, fontSize: px(11), ...bodyTextStyle }}
          >
            {localizedHaneirot.subtitle}
          </p>
          <p
            className="font-hebrew text-right"
            style={{
              fontSize: px(isLandscape ? 17 : 18.5),
              lineHeight: lh(1.92),
              ...hebrewTextStyle,
            }}
            dir="rtl"
          >
            {localizedHaneirot.hebrew}
          </p>
          {langMode === 'full' && (
            <p
              className="italic mt-1.5 text-left"
              style={{
                color: theme.mutedColor,
                fontFamily: siteFont.bodyFamily,
                fontSize: px(11.5),
                lineHeight: lh(1.55),
                letterSpacing: latinTrack,
              }}
              dir="ltr"
            >
              {localizedHaneirot.transliteration}
            </p>
          )}
          {langMode !== 'hebrew' && localizedHaneirot.translation && (
            <p
              className="mt-1"
              style={{
                fontSize: px(12.5),
                lineHeight: lh(1.58),
                ...bodyTextStyle,
              }}
            >
              {localizedHaneirot.translation}
            </p>
          )}
        </div>
      );
    }

    if (sec === 'psalm30') {
      return (
        <div key="sec-psalm30" className="mb-6">
          <div
            className="flex flex-wrap items-baseline justify-between gap-2 pb-2 mb-3"
            style={{ borderBottom: `1px solid ${theme.divider}` }}
          >
            <h5
              className="font-serif font-semibold"
              style={{
                color: theme.titleColor,
                fontSize: px(isLandscape ? 16 : 18),
                lineHeight: lh(1.3),
                ...bodyTextStyle,
              }}
            >
              {localizedPsalm30.title}
            </h5>
            {!isRtlCard && (
              <span
                className="font-hebrew"
                style={{
                  color: theme.accentColor,
                  fontSize: px(isLandscape ? 15 : 16),
                  ...hebrewTextStyle,
                }}
                dir="rtl"
              >
                מִזְמוֹר שִׁיר חֲנֻכַּת הַבַּיִת
              </span>
            )}
          </div>
          <p
            className="mb-1.5"
            style={{ color: theme.mutedColor, fontSize: px(11), ...bodyTextStyle }}
          >
            {localizedPsalm30.subtitle}
          </p>
          <p
            className="font-hebrew text-right"
            style={{
              fontSize: px(isLandscape ? 17 : 18.5),
              lineHeight: lh(1.92),
              ...hebrewTextStyle,
            }}
            dir="rtl"
          >
            {localizedPsalm30.hebrew}
          </p>
          {langMode === 'full' && (
            <p
              className="italic mt-1.5 text-left"
              style={{
                color: theme.mutedColor,
                fontFamily: siteFont.bodyFamily,
                fontSize: px(11.5),
                lineHeight: lh(1.55),
                letterSpacing: latinTrack,
              }}
              dir="ltr"
            >
              {localizedPsalm30.transliteration}
            </p>
          )}
          {langMode !== 'hebrew' && localizedPsalm30.translation && (
            <p
              className="mt-1"
              style={{
                fontSize: px(12.5),
                lineHeight: lh(1.58),
                ...bodyTextStyle,
              }}
            >
              {localizedPsalm30.translation}
            </p>
          )}
        </div>
      );
    }

    if (sec === 'maoz' && selectedMaoz.length > 0) {
      const isFullMaoz = selectedMaoz.length === localizedMaoz.stanzas.length;
      return (
        <div key="sec-maoz" className="mb-6">
          <div
            className="flex flex-wrap items-baseline justify-between gap-2 pb-2 mb-3"
            style={{ borderBottom: `1px solid ${theme.divider}` }}
          >
            <h5
              className="font-serif font-semibold"
              style={{
                color: theme.titleColor,
                fontSize: px(isLandscape ? 16 : 18),
                lineHeight: lh(1.3),
                ...bodyTextStyle,
              }}
            >
              {isFullMaoz ? copy.maozFullHeading : copy.maozHeading}
            </h5>
            {!isRtlCard && (
              <span
                className="font-hebrew"
                style={{
                  color: theme.accentColor,
                  fontSize: px(isLandscape ? 15 : 16),
                  ...hebrewTextStyle,
                }}
                dir="rtl"
              >
                מָעוֹז צוּר
              </span>
            )}
          </div>
          <div
            className={
              isFullMaoz
                ? 'grid grid-cols-1 md:grid-cols-2 print:grid-cols-2 gap-x-5 gap-y-3.5'
                : 'space-y-4'
            }
          >
            {selectedMaoz.map((stanza, sIdx) => (
              <div
                key={stanza.label}
                className={isFullMaoz ? 'pb-3' : 'pb-3.5 last:pb-0'}
                style={{
                  borderBottom: isFullMaoz
                    ? sIdx < selectedMaoz.length - 2
                      ? `1px solid ${theme.divider}`
                      : 'none'
                    : sIdx < selectedMaoz.length - 1
                    ? `1px solid ${theme.divider}`
                    : 'none',
                }}
              >
                <p
                  className="font-semibold mb-1"
                  style={{
                    color: theme.accentColor,
                    fontSize: px(isFullMaoz ? 11.5 : 12),
                    ...bodyTextStyle,
                  }}
                >
                  {stanza.label}
                </p>
                <p
                  className="font-hebrew text-right"
                  style={{
                    fontSize: px(isFullMaoz ? 15.5 : 18),
                    lineHeight: lh(isFullMaoz ? 1.82 : 1.92),
                    ...hebrewTextStyle,
                  }}
                  dir="rtl"
                >
                  {stanza.hebrew}
                </p>
                {langMode === 'full' && (
                  <p
                    className="italic mt-1 text-left"
                    style={{
                      color: theme.mutedColor,
                      fontFamily: siteFont.bodyFamily,
                      fontSize: px(isFullMaoz ? 10.5 : 11.5),
                      lineHeight: lh(1.5),
                      letterSpacing: latinTrack,
                    }}
                    dir="ltr"
                  >
                    {stanza.transliteration}
                  </p>
                )}
                {langMode !== 'hebrew' && stanza.translation && (
                  <p
                    className="mt-1"
                    style={{
                      fontSize: px(isFullMaoz ? 11.5 : 12.5),
                      lineHeight: lh(1.52),
                      ...bodyTextStyle,
                    }}
                  >
                    {stanza.translation}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      );
    }

    return null;
  };

  const [landscapeCol1, landscapeCol2] = isLandscape
    ? splitSectionsForLandscape(face.sections, maozOption)
    : [face.sections, []];
  const useTwoColSpread = isLandscape && landscapeCol2.length > 0;

  return (
    <div
      dir={isRtlCard ? 'rtl' : 'ltr'}
      className={`w-full rounded-xl p-2 sm:p-3.5 shadow-sm transition-colors ${siteFont.className} ${hebrewFont.className}`}
      style={{
        backgroundColor: theme.bg,
        border: `2.5px solid ${theme.borderOuter}`,
        color: theme.inkColor,
        fontFamily: isRtlCard ? hebrewFont.cssFamily : siteFont.bodyFamily,
      }}
    >
      <div
        className={isLandscape ? 'px-3.5 py-4 sm:px-6 sm:py-5' : 'px-3.5 py-5 sm:px-8 sm:py-8'}
        style={{ border: `1px solid ${theme.borderInner}` }}
      >
        {/* Masthead */}
        {face.showFullMasthead ? (
          <div
            className={isLandscape ? 'text-center pb-3.5 mb-4' : 'text-center pb-5 mb-6'}
            style={{ borderBottom: `1px solid ${theme.borderInner}` }}
          >
            {renderPhotoBlock('masthead')}
            {face.showEmblem && (
              <div className="flex justify-center mb-1.5">
                <RambamMenorahEmblem
                  stroke={theme.menorahStroke}
                  flameOuter={theme.flameOuter}
                  flameInner={theme.flameInner}
                  className={isLandscape ? 'w-20 h-11 sm:w-24 sm:h-12' : 'w-28 h-14 sm:w-32 sm:h-16'}
                />
              </div>
            )}
            <p
              className="font-hebrew font-bold"
              style={{
                color: theme.accentColor,
                fontSize: px(isLandscape ? 20 : 24),
                lineHeight: lh(1.38),
                ...hebrewTextStyle,
              }}
              dir="rtl"
            >
              סֵדֶר הַדְלָקַת נֵרוֹת חֲנֻכָּה
            </p>
            <h4
              className="font-serif font-semibold mt-0.5"
              style={{
                color: theme.titleColor,
                fontSize: px(isLandscape ? 23 : 28),
                lineHeight: lh(1.22),
                ...bodyTextStyle,
              }}
            >
              {copy.cardMainTitle}
            </h4>
            <p
              className="mt-1"
              style={{
                color: theme.mutedColor,
                fontSize: px(13),
                lineHeight: lh(1.4),
                ...bodyTextStyle,
              }}
            >
              {isRtlCard ? (
                <span className="font-hebrew">{nusachConfig.hebrewLabel}</span>
              ) : (
                <>
                  {nusachInfo.label} ·{' '}
                  <span className="font-hebrew">{nusachConfig.hebrewLabel}</span>
                </>
              )}
            </p>
          </div>
        ) : (
          <>
            {renderPhotoBlock('masthead')}
            <div
              className={`flex flex-wrap items-baseline justify-between gap-2 pb-2.5 ${
                isLandscape ? 'mb-4' : 'mb-6'
              }`}
              style={{ borderBottom: `1px solid ${theme.borderInner}` }}
            >
              <h4
                className="font-serif font-semibold"
                style={{
                  color: theme.titleColor,
                  fontSize: px(19),
                  lineHeight: lh(1.25),
                  ...bodyTextStyle,
                }}
              >
                {face.sideTitle || copy.side2Title}
              </h4>
              <span
                className="font-hebrew"
                style={{
                  color: theme.accentColor,
                  fontSize: px(17),
                  ...hebrewTextStyle,
                }}
                dir="rtl"
              >
                {nusachConfig.hebrewLabel}
              </span>
            </div>
          </>
        )}

        {/* Banner Photo */}
        {renderPhotoBlock('banner')}

        {/* Dynamic Sections (Single vertical flow in Portrait, balanced 2-column spread in Landscape) */}
        {face.sections.length === 0 ? (
          <div
            className="py-12 text-center text-xs italic rounded-lg"
            style={{ backgroundColor: theme.panelBg, color: theme.mutedColor }}
          >
            Select at least one section on the left to appear on this side of the card.
          </div>
        ) : useTwoColSpread ? (
          <div className="grid grid-cols-1 md:grid-cols-2 print:grid-cols-2 gap-5 md:gap-0 print:gap-0 items-start">
            <div
              className="md:pe-5 print:pe-5 md:border-e print:border-e"
              style={{ borderColor: theme.divider }}
            >
              {landscapeCol1.map((sec) => renderSection(sec))}
            </div>
            <div className="md:ps-5 print:ps-5">
              {landscapeCol2.map((sec) => renderSection(sec))}
            </div>
          </div>
        ) : (
          face.sections.map((sec) => renderSection(sec))
        )}

        {/* Footer Photo */}
        {renderPhotoBlock('footer')}

        {/* Footer */}
        <div
          className={isLandscape ? 'pt-3 mt-3 text-center' : 'pt-4 mt-4 text-center'}
          style={{ borderTop: `1px solid ${theme.borderInner}` }}
        >
          {face.footerNote ? (
            <>
              <p
                className="font-semibold"
                style={{
                  color: theme.accentColor,
                  fontSize: px(12),
                  lineHeight: lh(1.4),
                  ...bodyTextStyle,
                }}
              >
                {face.footerNote}
              </p>
              <p
                className="mt-1"
                style={{
                  color: theme.mutedColor,
                  fontSize: px(11),
                  lineHeight: lh(1.35),
                  ...bodyTextStyle,
                }}
              >
                {copy.frontFooterNote} · {nusachInfo.label} · {CARD_LANGUAGES[cardLang].nativeName}
              </p>
            </>
          ) : (
            <>
              <p
                className="font-serif font-medium"
                style={{
                  color: theme.titleColor,
                  fontSize: px(14),
                  lineHeight: lh(1.4),
                  ...bodyTextStyle,
                }}
              >
                {dedication.trim() ? dedication.trim() : copy.backFooterNote}
              </p>
              <p
                className="mt-1"
                style={{
                  color: theme.mutedColor,
                  fontSize: px(11),
                  lineHeight: lh(1.35),
                  ...bodyTextStyle,
                }}
              >
                {nusachInfo.label} · {CARD_LANGUAGES[cardLang].nativeName}
                {face.sideId === 'back' ? ` · ${copy.side2Title}` : ''}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export function BlessingCardStudio({
  nusach,
  onChangeNusach,
  siteFont,
  previewSiteFont,
  onChangeSiteFont,
  onPreviewSiteFont,
  hebrewFont,
  previewHebrewFont,
  onChangeHebrewFont,
  onPreviewHebrewFont,
  requestedStudioMode,
}: BlessingCardStudioProps) {
  const { t, lang: siteLang } = useLanguage();
  const [layoutMode, setLayoutMode] = useState<CardLayoutMode>('double');
  const [orientation, setOrientation] = useState<CardOrientation>('portrait');
  const [arrangement, setArrangement] = useState<DoubleSidedArrangement>('classic');
  const [previewSide, setPreviewSide] = useState<'both' | 'front' | 'back'>('both');
  const [themeId, setThemeId] = useState<CardThemeId>('archival');
  const [cardLangOverride, setCardLangOverride] = useState<CardLangId | null>(null);
  const [langMode, setLangMode] = useState<CardLangMode>('full');

  // Per-page & unified live typography tuning (font size, tracking, leading)
  const [typoScope, setTypoScope] = useState<'all' | 'front' | 'back'>('all');
  const [typographyByFace, setTypographyByFace] = useState<{
    single: CardTypographySettings;
    front: CardTypographySettings;
    back: CardTypographySettings;
  }>({
    single: { ...DEFAULT_TYPOGRAPHY },
    front: { ...DEFAULT_TYPOGRAPHY },
    back: { ...DEFAULT_TYPOGRAPHY },
  });

  // Optional uploaded family / menorah photo
  const [photo, setPhoto] = useState<CardPhotoConfig | null>(null);
  const photoInputRef = useRef<HTMLInputElement | null>(null);

  // Granular item selection toggles
  const [includeEmblem, setIncludeEmblem] = useState<boolean>(true);
  const [includeInstructions, setIncludeInstructions] = useState<boolean>(true);
  const [includeDirectionStrip, setIncludeDirectionStrip] = useState<boolean>(true);
  const [includeCustoms, setIncludeCustoms] = useState<boolean>(true);
  const [includeCoreBlessings, setIncludeCoreBlessings] = useState<boolean>(true);
  const [includeShehecheyanu, setIncludeShehecheyanu] = useState<boolean>(true);
  const [includeHaneirot, setIncludeHaneirot] = useState<boolean>(true);
  const [psalm30Override, setPsalm30Override] = useState<boolean | null>(null);
  const [maozOption, setMaozOption] = useState<MaozOption>('all6');
  const [dedication, setDedication] = useState<string>('');

  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportMessage, setExportMessage] = useState<string | null>(null);
  const [copiedText, setCopiedText] = useState<boolean>(false);
  const [mobilePanel, setMobilePanel] = useState<'customize' | 'preview'>('customize');
  const [studioMode, setStudioMode] = useState<'blessing' | 'greeting'>(
    () => requestedStudioMode ?? 'blessing'
  );

  useEffect(() => {
    if (requestedStudioMode) {
      setStudioMode(requestedStudioMode);
    }
  }, [requestedStudioMode]);

  const activeTypoTarget: CardTypographySettings =
    layoutMode === 'single'
      ? typographyByFace.single
      : typoScope === 'back'
        ? typographyByFace.back
        : typographyByFace.front;

  const updateTypography = (patch: Partial<CardTypographySettings>) => {
    setTypographyByFace((prev) => {
      if (layoutMode === 'single' || typoScope === 'all') {
        return {
          single: { ...prev.single, ...patch },
          front: { ...prev.front, ...patch },
          back: { ...prev.back, ...patch },
        };
      }
      return {
        ...prev,
        [typoScope]: { ...prev[typoScope], ...patch },
      };
    });
  };

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const rawDataUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!rawDataUrl) return;
      const img = new Image();
      img.onload = () => {
        const maxDim = 1400;
        const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        const finalUrl = ctx
          ? (ctx.drawImage(img, 0, 0, w, h), canvas.toDataURL('image/jpeg', 0.9))
          : rawDataUrl;
        setPhoto((prev) => ({
          dataUrl: finalUrl,
          fileName: file.name,
          placement: prev?.placement ?? 'masthead',
          shape: prev?.shape ?? 'rounded',
          size: prev?.size ?? 'md',
          side: prev?.side ?? 'front',
          caption: prev?.caption ?? '',
        }));
      };
      img.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
  };

  const cardLang: CardLangId = cardLangOverride ?? siteLang;
  const orientationLabels = ORIENTATION_LABELS[siteLang] ?? ORIENTATION_LABELS.en;
  const cardCopy = getCardCopy(cardLang);
  const siteCardCopy = getCardCopy(siteLang);
  const nusachConfig = NUSACH_CONFIGS[nusach];
  const localizedNusach = getCardNusachInfo(nusach, cardLang);
  const previewSpecimenBlessing = getCardBlessings(nusach, cardLang)[0];
  const effectiveSiteFont = SITE_FONTS[previewSiteFont ?? siteFont];
  const effectiveHebrewFont = HEBREW_FONTS[previewHebrewFont ?? hebrewFont];
  const isLivePreviewingFont = previewSiteFont !== null || previewHebrewFont !== null;
  const includePsalm30 =
    psalm30Override !== null ? psalm30Override : Boolean(nusachConfig.showPsalm30);
  const hasAnyBlessings = includeCoreBlessings || includeShehecheyanu;
  const hasMaoz = maozOption !== 'none';

  const cardBuildOptions: CardBuildOptions = {
    nusachConfig,
    cardLang,
    siteFont: effectiveSiteFont,
    hebrewFont: effectiveHebrewFont,
    theme: CARD_THEMES[themeId],
    orientation,
    langMode,
    includeCoreBlessings,
    includeShehecheyanu,
    maozOption,
    dedication,
    typographyByFace,
    photo,
  };

  // Build Single-Sided or Double-Sided face specs based on user's picks
  const cardFaces: CardFaceSpec[] = (() => {
    const pick = (keys: CardSectionKey[]) =>
      keys.filter((k) => {
        if (k === 'instructions') return includeInstructions;
        if (k === 'directionStrip') return includeDirectionStrip;
        if (k === 'customs') return includeCustoms;
        if (k === 'blessings') return hasAnyBlessings;
        if (k === 'haneirot') return includeHaneirot;
        if (k === 'psalm30') return includePsalm30;
        if (k === 'maoz') return hasMaoz;
        return false;
      });

    if (layoutMode === 'single') {
      return [
        {
          sideId: 'single',
          showFullMasthead: true,
          showEmblem: includeEmblem,
          sections: pick([
            'instructions',
            'directionStrip',
            'customs',
            'blessings',
            'haneirot',
            'psalm30',
            'maoz',
          ]),
          showDedicationFooter: true,
        },
      ];
    }

    if (arrangement === 'blessings-front') {
      return [
        {
          sideId: 'front',
          sideTitle: cardCopy.side1Title,
          showFullMasthead: true,
          showEmblem: includeEmblem,
          sections: pick(['directionStrip', 'blessings', 'haneirot']),
          footerNote: cardCopy.turnOverNote,
          showDedicationFooter: false,
        },
        {
          sideId: 'back',
          sideTitle: cardCopy.instructionsHeading,
          showFullMasthead: false,
          showEmblem: false,
          sections: pick(['instructions', 'customs', 'psalm30', 'maoz']),
          showDedicationFooter: true,
        },
      ];
    }

    // Default classic double-sided split: Front = Instructions, Customs & Blessings; Back = After-Lighting
    return [
      {
        sideId: 'front',
        sideTitle: cardCopy.side1Title,
        showFullMasthead: true,
        showEmblem: includeEmblem,
        sections: pick(['instructions', 'directionStrip', 'customs', 'blessings']),
        footerNote: cardCopy.turnOverNote,
        showDedicationFooter: false,
      },
      {
        sideId: 'back',
        sideTitle: cardCopy.afterLightingLabel,
        showFullMasthead: false,
        showEmblem: false,
        sections: pick(['haneirot', 'psalm30', 'maoz']),
        showDedicationFooter: true,
      },
    ];
  })();

  const triggerBlobDownload = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1600);
  };

  const handleDownloadPngs = async (onlySide?: 'front' | 'back') => {
    setIsExporting(true);
    setExportMessage(null);
    try {
      const targetFaces = onlySide
        ? cardFaces.filter((f) => f.sideId === onlySide)
        : cardFaces;

      for (let i = 0; i < targetFaces.length; i++) {
        const face = targetFaces[i];
        const blob = await renderCardFaceToPngBlob(face, cardBuildOptions);
        if (!blob) {
          setExportMessage('Could not generate card image. Try Print / Save as PDF instead.');
          return;
        }
        const orientTag = orientation === 'landscape' ? '-landscape' : '';
        const suffix = face.sideId === 'single' ? '' : `-${face.sideId}`;
        triggerBlobDownload(
          blob,
          `ohr-chanukah-card-${nusach}-${cardLang}-${hebrewFont}${orientTag}${suffix}.png`
        );
        if (i < targetFaces.length - 1) {
          await new Promise((r) => setTimeout(r, 380));
        }
      }

      setExportMessage(
        targetFaces.length === 2
          ? 'Both Front & Back high-resolution PNG cards downloaded.'
          : 'High-resolution PNG card downloaded.'
      );
    } finally {
      setIsExporting(false);
    }
  };

  const handleDownloadHtml = () => {
    const html = buildStandaloneHtmlCard(cardFaces, cardBuildOptions);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const orientTag = orientation === 'landscape' ? '-landscape' : '';
    triggerBlobDownload(
      blob,
      `ohr-chanukah-card-${nusach}-${cardLang}-${
        layoutMode === 'double' ? 'double-sided' : 'single'
      }${orientTag}.html`
    );
    setExportMessage(
      layoutMode === 'double'
        ? 'Double-sided printable HTML card downloaded (prints Front on Page 1, Back on Page 2).'
        : 'Standalone printable HTML card downloaded.'
    );
  };

  const handlePrintCard = () => {
    document.body.dataset.printTarget = 'blessing-card';
    let dynamicPageStyle: HTMLStyleElement | null = null;
    if (orientation === 'landscape') {
      dynamicPageStyle = document.createElement('style');
      dynamicPageStyle.id = 'ohr-chanukah-card-landscape-page';
      dynamicPageStyle.textContent = '@media print { @page { size: letter landscape; margin: 0.35in; } }';
      document.head.appendChild(dynamicPageStyle);
    }
    const cleanup = () => {
      delete document.body.dataset.printTarget;
      if (dynamicPageStyle && dynamicPageStyle.parentNode) {
        dynamicPageStyle.parentNode.removeChild(dynamicPageStyle);
      }
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    setTimeout(() => {
      window.print();
      setTimeout(cleanup, 3500);
    }, 60);
  };

  const handleCopyText = async () => {
    const plain = buildPlainTextCard(cardFaces, cardBuildOptions);
    try {
      await navigator.clipboard.writeText(plain);
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2400);
    } catch {
      setExportMessage('Clipboard copy is blocked in this browser—use Download PNG or HTML.');
    }
  };

  const visiblePreviewFaces =
    layoutMode === 'single'
      ? cardFaces
      : previewSide === 'both'
      ? cardFaces
      : cardFaces.filter((f) => f.sideId === previewSide);

  return (
    <>
      <div
        id="blessing-card-studio"
        className="no-print mt-14 pt-12 border-t border-[#E2DBD0]"
      >
        {/* Header + Card Type Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest uppercase text-[#57534E] mb-2">
              {t.cardStudio.kicker}
            </p>
            <h3 className="text-2xl lg:text-3xl font-serif font-medium text-[#1C1917] tracking-tight">
              {t.cardStudio.heading}
            </h3>
            <p className="mt-2 text-sm text-[#57534E] leading-relaxed">
              {t.cardStudio.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-auto">
            <div
              className="inline-flex items-center p-1 bg-[#EFEAE0] rounded-xl border border-[#E2DBD0]"
              role="tablist"
              aria-label="Card studio mode"
            >
              <button
                type="button"
                role="tab"
                aria-selected={studioMode === 'blessing'}
                onClick={() => setStudioMode('blessing')}
                className={`px-3.5 min-h-[40px] py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  studioMode === 'blessing'
                    ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                    : 'text-[#44403C] hover:text-[#1C1917]'
                }`}
              >
                Printable Blessing Card
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={studioMode === 'greeting'}
                onClick={() => setStudioMode('greeting')}
                className={`px-3.5 min-h-[40px] py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  studioMode === 'greeting'
                    ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                    : 'text-[#44403C] hover:text-[#1C1917]'
                }`}
              >
                Send a Light Greeting Card
              </button>
            </div>

            <ShareModuleButton
              target={{ chapter: 'card', sub: studioMode, anchor: 'blessing-card-studio' }}
              title={
                studioMode === 'greeting'
                  ? 'Send a Light Greeting Card'
                  : 'Printable Blessing Card Studio'
              }
            />
          </div>
        </div>

        {studioMode === 'greeting' ? (
          <GreetingCardBuilder />
        ) : (
        <>

        {/* Mobile Panel Switcher (Customize vs Live Preview — hidden on desktop) */}
        <div
          className="lg:hidden grid grid-cols-2 gap-1 p-1 mb-5 bg-[#EFEAE0] rounded-xl border border-[#E2DBD0]"
          role="tablist"
          aria-label="Card studio view"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mobilePanel === 'customize'}
            onClick={() => setMobilePanel('customize')}
            className={`min-h-[44px] py-2 px-3 text-xs font-semibold rounded-lg transition-colors cursor-pointer touch-manipulation ${
              mobilePanel === 'customize'
                ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                : 'text-[#44403C]'
            }`}
          >
            {t.cardStudio.mobileCustomize}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobilePanel === 'preview'}
            onClick={() => setMobilePanel('preview')}
            className={`min-h-[44px] py-2 px-3 text-xs font-semibold rounded-lg transition-colors cursor-pointer touch-manipulation ${
              mobilePanel === 'preview'
                ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                : 'text-[#44403C]'
            }`}
          >
            {t.cardStudio.mobilePreview}
          </button>
        </div>

        {/* Two-Column Card Customizer & Live Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Controls Deck (4 cols) */}
          <div
            className={`${
              mobilePanel === 'customize' ? 'block' : 'hidden lg:block'
            } lg:col-span-4 bg-white rounded-2xl border border-[#E2DBD0] p-4 sm:p-6 space-y-5`}
          >
            {/* 1. Card Layout: Single vs Double-Sided */}
            <div>
              <p className="text-xs font-medium text-[#57534E] mb-2">
                {t.cardStudio.cardFormat}
              </p>
              <div className="grid grid-cols-2 gap-1 p-1 bg-[#F9F6F0] rounded-xl border border-[#E2DBD0]">
                {(
                  [
                    { id: 'double', label: t.cardStudio.doubleSided },
                    { id: 'single', label: t.cardStudio.singleSided },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setLayoutMode(opt.id)}
                    className={`min-h-[44px] sm:min-h-0 py-2 px-2.5 text-xs font-medium rounded-lg transition-colors cursor-pointer touch-manipulation ${
                      layoutMode === opt.id
                        ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                        : 'text-[#44403C] hover:text-[#1C1917] hover:bg-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {layoutMode === 'double' && (
                <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setArrangement('classic')}
                    className={`p-2 text-[11px] rounded-lg border text-left transition-colors cursor-pointer ${
                      arrangement === 'classic'
                        ? 'border-[#1D3B6E] bg-[#F9F6F0] text-[#1D3B6E] font-medium'
                        : 'border-[#E2DBD0] text-[#57534E] hover:bg-[#F9F6F0]/60'
                    }`}
                  >
                    <span className="block font-semibold">Classic Split</span>
                    <span className="block opacity-80">Front: Guide &amp; Blessings</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setArrangement('blessings-front')}
                    className={`p-2 text-[11px] rounded-lg border text-left transition-colors cursor-pointer ${
                      arrangement === 'blessings-front'
                        ? 'border-[#1D3B6E] bg-[#F9F6F0] text-[#1D3B6E] font-medium'
                        : 'border-[#E2DBD0] text-[#57534E] hover:bg-[#F9F6F0]/60'
                    }`}
                  >
                    <span className="block font-semibold">Prayers Front</span>
                    <span className="block opacity-80">Front: Blessings &amp; Haneirot</span>
                  </button>
                </div>
              )}

              {/* Card Orientation: Portrait vs Landscape */}
              <div className="mt-3">
                <p className="text-xs font-medium text-[#57534E] mb-1.5">
                  {orientationLabels.label}
                </p>
                <div
                  className="grid grid-cols-2 gap-1 p-1 bg-[#F9F6F0] rounded-xl border border-[#E2DBD0]"
                  role="group"
                  aria-label={orientationLabels.label}
                >
                  {(
                    [
                      {
                        id: 'portrait' as const,
                        label: orientationLabels.portrait,
                        icon: RectangleVertical,
                      },
                      {
                        id: 'landscape' as const,
                        label: orientationLabels.landscape,
                        icon: RectangleHorizontal,
                      },
                    ]
                  ).map((opt) => {
                    const Icon = opt.icon;
                    const active = orientation === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setOrientation(opt.id)}
                        className={`inline-flex items-center justify-center gap-1.5 min-h-[42px] sm:min-h-[36px] py-1.5 px-2.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer touch-manipulation ${
                          active
                            ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                            : 'text-[#44403C] hover:text-[#1C1917] hover:bg-white'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0" />
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 2. Nusach Selector */}
            <div className="pt-2 border-t border-[#EFEAE0]">
              <p className="text-xs font-medium text-[#57534E] mb-2">
                {t.cardStudio.nusachLabel}
              </p>
              <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F9F6F0] rounded-xl border border-[#E2DBD0]">
                {NUSACH_ORDER.map((id) => {
                  const cfgInfo = getCardNusachInfo(id, siteLang);
                  const active = nusach === id;
                  return (
                    <button
                      key={`card-nusach-${id}`}
                      type="button"
                      onClick={() => {
                        onChangeNusach(id);
                        setPsalm30Override(null);
                      }}
                      className={`py-2 px-2.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                          : 'text-[#44403C] hover:text-[#1C1917] hover:bg-white'
                      }`}
                    >
                      {cfgInfo.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2b. Card Language & Text Format */}
            <div className="pt-2 border-t border-[#EFEAE0] space-y-3">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <p className="text-xs font-medium text-[#57534E]">
                    {siteCardCopy.cardLangControlLabel}
                  </p>
                  {cardLangOverride !== null && cardLangOverride !== siteLang && (
                    <button
                      type="button"
                      onClick={() => setCardLangOverride(null)}
                      className="text-[11px] font-medium text-[#1D3B6E] hover:underline cursor-pointer"
                    >
                      {siteCardCopy.cardLangFollowSite} ({SITE_LANGUAGES[siteLang].shortCode})
                    </button>
                  )}
                </div>
                <div
                  className="grid grid-cols-5 gap-1 p-1 bg-[#F9F6F0] rounded-xl border border-[#E2DBD0]"
                  role="group"
                  aria-label={siteCardCopy.cardLangControlLabel}
                >
                  {CARD_LANG_ORDER.map((lid) => {
                    const meta = CARD_LANGUAGES[lid];
                    const active = cardLang === lid;
                    return (
                      <button
                        key={`card-lang-${lid}`}
                        type="button"
                        onClick={() => setCardLangOverride(lid)}
                        aria-pressed={active}
                        title={meta.nativeName}
                        className={`flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-lg text-[11px] font-medium transition-colors cursor-pointer touch-manipulation ${
                          active
                            ? 'bg-[#1D3B6E] text-[#F9F6F0] shadow-xs'
                            : 'text-[#44403C] hover:text-[#1C1917] hover:bg-white'
                        }`}
                      >
                        <CountryFlag
                          lang={lid}
                          className="w-5 h-3.5 rounded-[2px] shrink-0 ring-1 ring-black/15"
                        />
                        <span className="leading-none">{meta.shortCode}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-1.5 text-[11px] text-[#57534E]">
                  {CARD_LANGUAGES[cardLang].nativeName} · {localizedNusach.shortLabel}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-[#57534E] mb-1.5">
                  {t.cardStudio.languagesIncluded}
                </p>
                <div className="space-y-1 p-1 bg-[#F9F6F0] rounded-xl border border-[#E2DBD0]">
                  {(
                    [
                      { id: 'full', label: cardCopy.textStyleFull },
                      ...(cardLang !== 'he'
                        ? [{ id: 'bilingual' as const, label: cardCopy.textStyleBilingual }]
                        : []),
                      { id: 'hebrew', label: cardCopy.textStyleHebrewOnly },
                    ] as Array<{ id: CardLangMode; label: string }>
                  ).map((opt) => {
                    const active =
                      langMode === opt.id ||
                      (cardLang === 'he' && langMode === 'bilingual' && opt.id === 'hebrew');
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setLangMode(opt.id)}
                        className={`w-full py-1.5 px-2.5 text-xs font-medium rounded-lg text-start transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                            : 'text-[#44403C] hover:text-[#1C1917] hover:bg-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 3. Live Font Preview Specimen + Site & Hebrew Font Pickers */}
            <div className="pt-2 border-t border-[#EFEAE0] space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-xs font-medium text-[#57534E]">
                  {t.cardStudio.fontsLabel}
                </p>
                <span className="text-[11px] text-[#B86F14] font-medium">
                  {isLivePreviewingFont ? t.cardStudio.livePreviewing : t.cardStudio.hoverToPreview}
                </span>
              </div>

              {/* Instant Live Font Specimen (visible on both mobile & desktop) */}
              <div
                dir={cardLang === 'he' ? 'rtl' : 'ltr'}
                className={`rounded-xl p-3 border transition-colors ${
                  isLivePreviewingFont
                    ? 'border-[#B86F14] bg-[#FBF8F1]'
                    : 'border-[#E2DBD0] bg-[#F9F6F0]'
                } ${effectiveSiteFont.className} ${effectiveHebrewFont.className}`}
              >
                <div className="flex items-center justify-between text-[10px] text-[#57534E] pb-1.5 mb-2 border-b border-[#E2DBD0]/80">
                  <span>{effectiveSiteFont.label}</span>
                  <span>{effectiveHebrewFont.label}</span>
                </div>
                <p
                  className="font-serif text-sm font-semibold text-[#1D3B6E] leading-snug"
                  style={{ fontFamily: effectiveSiteFont.displayFamily }}
                >
                  {cardCopy.cardMainTitle}
                </p>
                <p
                  className="font-hebrew text-base leading-[1.85] text-[#1C1917] text-right mt-1"
                  style={{ fontFamily: effectiveHebrewFont.cssFamily }}
                  dir="rtl"
                >
                  {previewSpecimenBlessing.hebrew}
                </p>
                {langMode === 'full' && previewSpecimenBlessing.transliteration && (
                  <p
                    className="text-[10.5px] italic text-[#57534E] leading-snug mt-1 text-left line-clamp-2"
                    style={{ fontFamily: effectiveSiteFont.bodyFamily }}
                    dir="ltr"
                  >
                    {previewSpecimenBlessing.transliteration}
                  </p>
                )}
                {langMode !== 'hebrew' && previewSpecimenBlessing.translation && (
                  <p
                    className="text-[11px] text-[#44403C] leading-snug mt-1 line-clamp-2"
                    style={{ fontFamily: effectiveSiteFont.bodyFamily }}
                  >
                    {previewSpecimenBlessing.translation}
                  </p>
                )}
              </div>

              {/* English Site & Card Font Selector */}
              <div>
                <span className="block text-[11px] font-medium text-[#57534E] mb-1.5">
                  Typography (Updates site &amp; card)
                </span>
                <div
                  className="space-y-1.5"
                  onMouseLeave={() => onPreviewSiteFont(null)}
                >
                  {SITE_FONT_ORDER.map((sid) => {
                    const sOpt = SITE_FONTS[sid];
                    const active = siteFont === sid;
                    const hovered = previewSiteFont === sid;
                    return (
                      <button
                        key={`card-site-font-${sid}`}
                        type="button"
                        onClick={() => {
                          onChangeSiteFont(sid);
                          onPreviewSiteFont(null);
                        }}
                        onMouseEnter={() => onPreviewSiteFont(sid)}
                        onFocus={() => onPreviewSiteFont(sid)}
                        onBlur={() => onPreviewSiteFont(null)}
                        aria-pressed={active}
                        className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg border text-left transition-colors cursor-pointer touch-manipulation ${
                          active
                            ? 'border-[#1D3B6E] bg-[#F9F6F0]'
                            : hovered
                            ? 'border-[#B86F14] bg-[#F9F6F0]/80'
                            : 'border-[#E2DBD0] hover:bg-[#F9F6F0]/60'
                        }`}
                      >
                        <div className="min-w-0">
                          <span
                            className="block text-xs font-semibold text-[#1C1917] truncate"
                            style={{ fontFamily: sOpt.displayFamily }}
                          >
                            {sOpt.label}
                          </span>
                          <span
                            className="block text-[10px] text-[#57534E] truncate"
                            style={{ fontFamily: sOpt.bodyFamily }}
                          >
                            {sOpt.pairingLabel}
                          </span>
                        </div>
                        <span
                          className="text-sm font-semibold text-[#1D3B6E] shrink-0"
                          style={{ fontFamily: sOpt.displayFamily }}
                        >
                          Aa
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Hebrew Script Selector */}
              <div>
                <span className="block text-[11px] font-medium text-[#57534E] mb-1.5">
                  Hebrew Script (Updates siddur &amp; card)
                </span>
                <div
                  className="space-y-1.5"
                  onMouseLeave={() => onPreviewHebrewFont(null)}
                >
                  {HEBREW_FONT_ORDER.map((fid) => {
                    const fontOpt = HEBREW_FONTS[fid];
                    const active = hebrewFont === fid;
                    const hovered = previewHebrewFont === fid;
                    return (
                      <button
                        key={`card-font-${fid}`}
                        type="button"
                        onClick={() => {
                          onChangeHebrewFont(fid);
                          onPreviewHebrewFont(null);
                        }}
                        onMouseEnter={() => onPreviewHebrewFont(fid)}
                        onFocus={() => onPreviewHebrewFont(fid)}
                        onBlur={() => onPreviewHebrewFont(null)}
                        aria-pressed={active}
                        className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-lg border text-left transition-colors cursor-pointer touch-manipulation ${
                          active
                            ? 'border-[#1D3B6E] bg-[#F9F6F0]'
                            : hovered
                            ? 'border-[#B86F14] bg-[#F9F6F0]/80'
                            : 'border-[#E2DBD0] hover:bg-[#F9F6F0]/60'
                        }`}
                      >
                        <div>
                          <span className="block text-xs font-semibold text-[#1C1917]">
                            {fontOpt.label}
                          </span>
                          <span className="block text-[11px] text-[#57534E]">
                            {fontOpt.styleNote}
                          </span>
                        </div>
                        <span
                          className={`font-hebrew text-lg text-[#1D3B6E] ${fontOpt.className}`}
                          style={{ fontFamily: fontOpt.cssFamily }}
                        >
                          חֲנֻכָּה
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 4. Card Visual Theme */}
            <div className="pt-2 border-t border-[#EFEAE0]">
              <p className="text-xs font-medium text-[#57534E] mb-2">{t.cardStudio.cardStyle}</p>
              <div className="space-y-1.5">
                {(Object.values(CARD_THEMES) as CardThemePalette[]).map((themeItem) => {
                  const active = themeId === themeItem.id;
                  return (
                    <button
                      key={themeItem.id}
                      type="button"
                      onClick={() => setThemeId(themeItem.id)}
                      className={`w-full flex items-center gap-3 p-2 rounded-xl border text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-[#1D3B6E] bg-[#F9F6F0]'
                          : 'border-[#E2DBD0] hover:bg-[#F9F6F0]/60'
                      }`}
                    >
                      <span
                        className="w-7 h-7 rounded-md shrink-0 border"
                        style={{
                          backgroundColor: themeItem.bg,
                          borderColor: themeItem.borderOuter,
                          boxShadow: `inset 0 0 0 3px ${themeItem.borderInner}`,
                        }}
                      />
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold text-[#1C1917]">
                          {themeItem.label}
                        </span>
                        <span className="block text-[11px] text-[#57534E] truncate">
                          {themeItem.desc}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 6. Pick What to Add to Your Card */}
            <div className="space-y-1.5 pt-2 border-t border-[#EFEAE0]">
              <p className="text-xs font-medium text-[#57534E] mb-1">
                {t.cardStudio.pickItems}
              </p>

              <label className="flex items-center gap-3 min-h-[42px] sm:min-h-0 py-1.5 sm:py-1 text-xs text-[#292524] cursor-pointer touch-manipulation">
                <input
                  type="checkbox"
                  checked={includeEmblem}
                  onChange={(e) => setIncludeEmblem(e.target.checked)}
                  className="w-4 h-4 accent-[#1D3B6E] rounded shrink-0 cursor-pointer"
                />
                <span>Straight-Branch Rambam Menorah Emblem</span>
              </label>

              <label className="flex items-center gap-3 min-h-[42px] sm:min-h-0 py-1.5 sm:py-1 text-xs text-[#292524] cursor-pointer touch-manipulation">
                <input
                  type="checkbox"
                  checked={includeInstructions}
                  onChange={(e) => setIncludeInstructions(e.target.checked)}
                  className="w-4 h-4 accent-[#1D3B6E] rounded shrink-0 cursor-pointer"
                />
                <span>Step-by-Step Lighting Instructions</span>
              </label>

              <label className="flex items-center gap-3 min-h-[42px] sm:min-h-0 py-1.5 sm:py-1 text-xs text-[#292524] cursor-pointer touch-manipulation">
                <input
                  type="checkbox"
                  checked={includeDirectionStrip}
                  onChange={(e) => setIncludeDirectionStrip(e.target.checked)}
                  className="w-4 h-4 accent-[#1D3B6E] rounded shrink-0 cursor-pointer"
                />
                <span>Direction Reminder (Place R→L · Light L→R)</span>
              </label>

              <label className="flex items-center gap-3 min-h-[42px] sm:min-h-0 py-1.5 sm:py-1 text-xs text-[#292524] cursor-pointer touch-manipulation">
                <input
                  type="checkbox"
                  checked={includeCustoms}
                  onChange={(e) => setIncludeCustoms(e.target.checked)}
                  className="w-4 h-4 accent-[#1D3B6E] rounded shrink-0 cursor-pointer"
                />
                <span>{nusachConfig.shortLabel} Customs &amp; Lighting Times</span>
              </label>

              <label className="flex items-center gap-3 min-h-[42px] sm:min-h-0 py-1.5 sm:py-1 text-xs text-[#292524] cursor-pointer touch-manipulation">
                <input
                  type="checkbox"
                  checked={includeCoreBlessings}
                  onChange={(e) => setIncludeCoreBlessings(e.target.checked)}
                  className="w-4 h-4 accent-[#1D3B6E] rounded shrink-0 cursor-pointer"
                />
                <span>Blessings 1 &amp; 2 (Every Night)</span>
              </label>

              <label className="flex items-center gap-3 min-h-[42px] sm:min-h-0 py-1.5 sm:py-1 text-xs text-[#292524] cursor-pointer touch-manipulation">
                <input
                  type="checkbox"
                  checked={includeShehecheyanu}
                  onChange={(e) => setIncludeShehecheyanu(e.target.checked)}
                  className="w-4 h-4 accent-[#1D3B6E] rounded shrink-0 cursor-pointer"
                />
                <span>Shehecheyanu (Blessing 3 · 1st Night)</span>
              </label>

              <label className="flex items-center gap-3 min-h-[42px] sm:min-h-0 py-1.5 sm:py-1 text-xs text-[#292524] cursor-pointer touch-manipulation">
                <input
                  type="checkbox"
                  checked={includeHaneirot}
                  onChange={(e) => setIncludeHaneirot(e.target.checked)}
                  className="w-4 h-4 accent-[#1D3B6E] rounded shrink-0 cursor-pointer"
                />
                <span>After-Lighting: Haneirot Halalu</span>
              </label>

              <label className="flex items-center gap-3 min-h-[42px] sm:min-h-0 py-1.5 sm:py-1 text-xs text-[#292524] cursor-pointer touch-manipulation">
                <input
                  type="checkbox"
                  checked={includePsalm30}
                  onChange={(e) => setPsalm30Override(e.target.checked)}
                  className="w-4 h-4 accent-[#1D3B6E] rounded shrink-0 cursor-pointer"
                />
                <span>Psalm 30 (Mizmor Shir Chanukat HaBayit)</span>
              </label>

              <label className="flex items-center gap-3 min-h-[42px] sm:min-h-0 py-1.5 sm:py-1 text-xs text-[#292524] cursor-pointer touch-manipulation">
                <input
                  type="checkbox"
                  checked={maozOption === 'all6'}
                  onChange={(e) => setMaozOption(e.target.checked ? 'all6' : 'none')}
                  className="w-4 h-4 accent-[#1D3B6E] rounded shrink-0 cursor-pointer"
                />
                <span className="font-medium text-[#1C1917]">
                  Full Maoz Tzur (All 6 Stanzas)
                </span>
              </label>

              <div className="pt-1.5">
                <span className="block text-[11px] text-[#57534E] mb-1.5">
                  Maoz Tzur Stanzas
                </span>
                <div className="grid grid-cols-4 gap-1 p-1 bg-[#F9F6F0] rounded-lg border border-[#E2DBD0]">
                  {(
                    [
                      { id: 'all6', label: 'Full (6)' },
                      { id: 'stanzas1and5', label: '1 & 5' },
                      { id: 'stanza1', label: 'Stz 1' },
                      { id: 'none', label: 'Omit' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setMaozOption(opt.id)}
                      className={`min-h-[40px] sm:min-h-0 py-1.5 px-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer touch-manipulation ${
                        maozOption === opt.id
                          ? 'bg-[#1D3B6E] text-[#F9F6F0] shadow-xs'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                {maozOption === 'all6' && (
                  <p className="mt-1.5 text-[11px] text-[#57534E]">
                    All 6 stanzas formatted in a balanced 2-column layout for clean card printing.
                  </p>
                )}
              </div>
            </div>

            {/* 7. Live Typography Fine-Tuning (Font Size, Tracking & Leading across 1 or 2 Pages) */}
            <div className="pt-3 border-t border-[#EFEAE0] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E]">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#1D3B6E]" />
                  <span>Font Size, Tracking &amp; Leading</span>
                </p>
                <button
                  type="button"
                  onClick={() =>
                    updateTypography({
                      fontScale: DEFAULT_TYPOGRAPHY.fontScale,
                      trackingEm: DEFAULT_TYPOGRAPHY.trackingEm,
                      leadingScale: DEFAULT_TYPOGRAPHY.leadingScale,
                    })
                  }
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#57534E] hover:text-[#1D3B6E] cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              </div>

              {layoutMode === 'double' && (
                <div
                  className="grid grid-cols-3 gap-1 p-1 bg-[#F9F6F0] rounded-lg border border-[#E2DBD0]"
                  role="group"
                  aria-label="Typography target page"
                >
                  {(
                    [
                      { id: 'all', label: 'Both Pages' },
                      { id: 'front', label: 'Page 1' },
                      { id: 'back', label: 'Page 2' },
                    ] as const
                  ).map((sc) => (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => setTypoScope(sc.id)}
                      className={`py-1.5 text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
                        typoScope === sc.id
                          ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {sc.label}
                    </button>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-3 gap-1">
                {(
                  [
                    { label: 'Compact Fit', fontScale: 0.86, trackingEm: -0.01, leadingScale: 0.9 },
                    { label: 'Balanced', fontScale: 1, trackingEm: 0, leadingScale: 1 },
                    { label: 'Large Print', fontScale: 1.18, trackingEm: 0.02, leadingScale: 1.15 },
                  ] as const
                ).map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() =>
                      updateTypography({
                        fontScale: preset.fontScale,
                        trackingEm: preset.trackingEm,
                        leadingScale: preset.leadingScale,
                      })
                    }
                    className="py-1.5 px-2 text-[11px] font-medium rounded-md border border-[#E2DBD0] bg-[#F9F6F0] text-[#44403C] hover:border-[#1D3B6E] hover:text-[#1D3B6E] transition-colors cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <div className="space-y-2.5">
                <div>
                  <div className="flex justify-between text-[11px] text-[#57534E] mb-1">
                    <span>Font Scale</span>
                    <span className="tabular-nums font-medium text-[#1C1917]">
                      {Math.round(activeTypoTarget.fontScale * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.72}
                    max={1.3}
                    step={0.02}
                    value={activeTypoTarget.fontScale}
                    onChange={(e) => updateTypography({ fontScale: Number(e.target.value) })}
                    aria-label="Adjust card font size"
                    className="w-full h-1.5 bg-[#E2DBD0] rounded-lg appearance-none cursor-pointer accent-[#1D3B6E]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-[#57534E] mb-1">
                    <span>Tracking (Letter Spacing)</span>
                    <span className="tabular-nums font-medium text-[#1C1917]">
                      {activeTypoTarget.trackingEm >= 0 ? '+' : ''}
                      {activeTypoTarget.trackingEm.toFixed(2)}em
                    </span>
                  </div>
                  <input
                    type="range"
                    min={-0.03}
                    max={0.12}
                    step={0.005}
                    value={activeTypoTarget.trackingEm}
                    onChange={(e) => updateTypography({ trackingEm: Number(e.target.value) })}
                    aria-label="Adjust card tracking"
                    className="w-full h-1.5 bg-[#E2DBD0] rounded-lg appearance-none cursor-pointer accent-[#1D3B6E]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-[#57534E] mb-1">
                    <span>Leading (Line Height)</span>
                    <span className="tabular-nums font-medium text-[#1C1917]">
                      {activeTypoTarget.leadingScale.toFixed(2)}×
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.8}
                    max={1.45}
                    step={0.05}
                    value={activeTypoTarget.leadingScale}
                    onChange={(e) => updateTypography({ leadingScale: Number(e.target.value) })}
                    aria-label="Adjust card leading"
                    className="w-full h-1.5 bg-[#E2DBD0] rounded-lg appearance-none cursor-pointer accent-[#1D3B6E]"
                  />
                </div>
              </div>
            </div>

            {/* 8. Optional Personal / Family Photo */}
            <div className="pt-3 border-t border-[#EFEAE0] space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E]">
                  <ImagePlus className="w-3.5 h-3.5 text-[#1D3B6E]" />
                  <span>Add Custom Photo</span>
                </p>
                {photo && (
                  <button
                    type="button"
                    onClick={() => setPhoto(null)}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-[#9A3412] hover:underline cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Remove</span>
                  </button>
                )}
              </div>

              <input
                ref={photoInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => photoInputRef.current?.click()}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[42px] py-2 px-3 rounded-lg border border-dashed border-[#C8BFA8] bg-[#F9F6F0] text-xs font-medium text-[#1D3B6E] hover:bg-[#EFEAE0] transition-colors cursor-pointer"
              >
                <ImagePlus className="w-4 h-4" />
                <span>{photo ? `Replace Photo (${photo.fileName})` : 'Upload Family or Menorah Photo'}</span>
              </button>

              {photo && (
                <div className="space-y-2 pt-1">
                  <div className="grid grid-cols-3 gap-1">
                    {(
                      [
                        { id: 'masthead', label: 'Top' },
                        { id: 'banner', label: 'Banner' },
                        { id: 'footer', label: 'Footer' },
                      ] as const
                    ).map((pl) => (
                      <button
                        key={pl.id}
                        type="button"
                        onClick={() => setPhoto((p) => (p ? { ...p, placement: pl.id } : p))}
                        className={`py-1 text-[11px] font-medium rounded-md border cursor-pointer ${
                          photo.placement === pl.id
                            ? 'bg-[#1D3B6E] text-[#F9F6F0] border-[#1D3B6E]'
                            : 'bg-white text-[#57534E] border-[#E2DBD0]'
                        }`}
                      >
                        {pl.label}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-1">
                    {(
                      [
                        { id: 'rounded', label: 'Card' },
                        { id: 'circle', label: 'Circle' },
                        { id: 'wide', label: 'Wide' },
                      ] as const
                    ).map((sh) => (
                      <button
                        key={sh.id}
                        type="button"
                        onClick={() => setPhoto((p) => (p ? { ...p, shape: sh.id } : p))}
                        className={`py-1 text-[11px] font-medium rounded-md border cursor-pointer ${
                          photo.shape === sh.id
                            ? 'bg-[#1D3B6E] text-[#F9F6F0] border-[#1D3B6E]'
                            : 'bg-white text-[#57534E] border-[#E2DBD0]'
                        }`}
                      >
                        {sh.label}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-1">
                    {(
                      [
                        { id: 'sm', label: 'Size S' },
                        { id: 'md', label: 'Size M' },
                        { id: 'lg', label: 'Size L' },
                      ] as const
                    ).map((sz) => (
                      <button
                        key={sz.id}
                        type="button"
                        onClick={() => setPhoto((p) => (p ? { ...p, size: sz.id } : p))}
                        className={`py-1 text-[11px] font-medium rounded-md border cursor-pointer ${
                          photo.size === sz.id
                            ? 'bg-[#1D3B6E] text-[#F9F6F0] border-[#1D3B6E]'
                            : 'bg-white text-[#57534E] border-[#E2DBD0]'
                        }`}
                      >
                        {sz.label}
                      </button>
                    ))}
                  </div>

                  {layoutMode === 'double' && (
                    <div className="grid grid-cols-3 gap-1">
                      {(
                        [
                          { id: 'front', label: 'Page 1' },
                          { id: 'back', label: 'Page 2' },
                          { id: 'both', label: 'Both' },
                        ] as const
                      ).map((sd) => (
                        <button
                          key={sd.id}
                          type="button"
                          onClick={() => setPhoto((p) => (p ? { ...p, side: sd.id } : p))}
                          className={`py-1 text-[11px] font-medium rounded-md border cursor-pointer ${
                            photo.side === sd.id
                              ? 'bg-[#1D3B6E] text-[#F9F6F0] border-[#1D3B6E]'
                              : 'bg-white text-[#57534E] border-[#E2DBD0]'
                          }`}
                        >
                          {sd.label}
                        </button>
                      ))}
                    </div>
                  )}

                  <input
                    type="text"
                    maxLength={80}
                    value={photo.caption}
                    onChange={(e) => setPhoto((p) => (p ? { ...p, caption: e.target.value } : p))}
                    placeholder="Optional photo caption..."
                    className="w-full px-2.5 py-1.5 text-xs rounded-lg bg-[#F9F6F0] border border-[#D6CEBE] text-[#1C1917] placeholder:text-[#78716C] focus:outline-none focus:border-[#1D3B6E]"
                  />
                </div>
              )}
            </div>

            {/* 9. Optional Family / Community Dedication */}
            <div className="pt-2 border-t border-[#EFEAE0]">
              <label
                htmlFor="card-dedication"
                className="block text-xs font-medium text-[#57534E] mb-1.5"
              >
                {t.cardStudio.dedicationLabel}
              </label>
              <input
                id="card-dedication"
                type="text"
                maxLength={85}
                value={dedication}
                onChange={(e) => setDedication(e.target.value)}
                placeholder={t.cardStudio.dedicationPlaceholder}
                className="w-full px-3 min-h-[44px] sm:min-h-0 py-2 text-base sm:text-xs rounded-lg bg-[#F9F6F0] border border-[#D6CEBE] text-[#1C1917] placeholder:text-[#78716C] focus:outline-none focus:border-[#1D3B6E]"
              />
            </div>

            {/* Mobile Quick Jump to Preview */}
            <button
              type="button"
              onClick={() => setMobilePanel('preview')}
              className="lg:hidden w-full min-h-[46px] py-2.5 px-4 rounded-xl bg-[#EFEAE0] border border-[#D6CEBE] text-xs font-semibold text-[#1D3B6E] cursor-pointer touch-manipulation"
            >
              {t.cardStudio.mobilePreview} →
            </button>

            {/* 8. Download & Print Actions */}
            <div className="pt-4 border-t border-[#EFEAE0] space-y-2.5">
              <button
                type="button"
                onClick={() => handleDownloadPngs()}
                disabled={isExporting}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] sm:min-h-0 py-2.5 px-4 rounded-xl sm:rounded-lg bg-[#1D3B6E] text-[#F9F6F0] text-xs font-medium hover:bg-[#13284D] disabled:opacity-60 transition-colors cursor-pointer touch-manipulation"
              >
                {isExporting ? (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    Generating High-Res Card...
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5" />
                    {layoutMode === 'double'
                      ? t.cardStudio.downloadBothPng
                      : t.cardStudio.downloadSinglePng}
                  </>
                )}
              </button>

              {layoutMode === 'double' && (
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleDownloadPngs('front')}
                    disabled={isExporting}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-0 py-2 px-3 rounded-xl sm:rounded-lg bg-[#F9F6F0] border border-[#D6CEBE] text-xs font-medium text-[#1C1917] hover:bg-[#EFEAE0] transition-colors cursor-pointer touch-manipulation"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Front PNG
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadPngs('back')}
                    disabled={isExporting}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-0 py-2 px-3 rounded-xl sm:rounded-lg bg-[#F9F6F0] border border-[#D6CEBE] text-xs font-medium text-[#1C1917] hover:bg-[#EFEAE0] transition-colors cursor-pointer touch-manipulation"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Back PNG
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={handlePrintCard}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] sm:min-h-0 py-2.5 px-4 rounded-xl sm:rounded-lg bg-[#F9F6F0] border border-[#D6CEBE] text-xs font-medium text-[#1C1917] hover:bg-[#EFEAE0] transition-colors cursor-pointer touch-manipulation"
              >
                <Printer className="w-3.5 h-3.5" />
                {layoutMode === 'double'
                  ? t.cardStudio.printDouble
                  : t.cardStudio.printSingle}
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleDownloadHtml}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-0 py-2 px-3 rounded-xl sm:rounded-lg bg-white border border-[#D6CEBE] text-xs font-medium text-[#44403C] hover:bg-[#F9F6F0] transition-colors cursor-pointer touch-manipulation"
                >
                  <FileText className="w-3.5 h-3.5" />
                  {t.cardStudio.saveHtml}
                </button>
                <button
                  type="button"
                  onClick={handleCopyText}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-0 py-2 px-3 rounded-xl sm:rounded-lg bg-white border border-[#D6CEBE] text-xs font-medium text-[#44403C] hover:bg-[#F9F6F0] transition-colors cursor-pointer touch-manipulation"
                >
                  {copiedText ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1D3B6E]" />
                      {t.cardStudio.copied}
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      {t.cardStudio.copyText}
                    </>
                  )}
                </button>
              </div>

              {exportMessage && (
                <p className="text-[11px] text-[#1D3B6E] font-medium pt-1">
                  {exportMessage}
                </p>
              )}
            </div>
          </div>

          {/* Right Live Card Preview Stage (8 cols) */}
          <div
            className={`${
              mobilePanel === 'preview' ? 'block' : 'hidden lg:block'
            } lg:col-span-8`}
          >
            <div className="rounded-2xl bg-[#EFEAE0] border border-[#E2DBD0] p-3.5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#57534E]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#1C1917]">
                    <CountryFlag lang={cardLang} className="w-4 h-3 rounded-[2px] ring-1 ring-black/15" />
                    {CARD_LANGUAGES[cardLang].nativeName}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-[#1C1917]">
                    {orientation === 'landscape'
                      ? orientationLabels.landscape
                      : orientationLabels.portrait}{' '}
                    · {localizedNusach.label} · {effectiveSiteFont.label} ·{' '}
                    {effectiveHebrewFont.label}
                  </span>
                </div>

                {layoutMode === 'double' && (
                  <div
                    className="inline-flex items-center p-0.5 bg-white rounded-lg border border-[#D6CEBE]"
                    role="group"
                    aria-label="Preview card sides"
                  >
                    {(
                      [
                        { id: 'both', label: 'Both Sides' },
                        { id: 'front', label: 'Front' },
                        { id: 'back', label: 'Back' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPreviewSide(opt.id)}
                        className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                          previewSide === opt.id
                            ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                            : 'text-[#57534E] hover:text-[#1C1917]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-6">
                {visiblePreviewFaces.map((face) => (
                  <div key={face.sideId} className="space-y-2">
                    {layoutMode === 'double' && (
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                        {face.sideId === 'front' ? cardCopy.side1Title : cardCopy.side2Title}
                      </p>
                    )}
                    <CardFacePreview face={face} options={cardBuildOptions} />
                  </div>
                ))}
              </div>

              {/* Mobile Direct Save/Print Bar below Preview */}
              <div className="lg:hidden pt-3 border-t border-[#D6CEBE] grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleDownloadPngs()}
                  disabled={isExporting}
                  className="col-span-2 inline-flex items-center justify-center gap-2 min-h-[48px] py-2.5 px-4 rounded-xl bg-[#1D3B6E] text-[#F9F6F0] text-xs font-medium disabled:opacity-60 cursor-pointer touch-manipulation"
                >
                  <Download className="w-4 h-4" />
                  {layoutMode === 'double'
                    ? 'Download Front & Back PNGs'
                    : 'Download Card (PNG)'}
                </button>
                <button
                  type="button"
                  onClick={handlePrintCard}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] py-2 px-3 rounded-xl bg-white border border-[#D6CEBE] text-xs font-medium text-[#1C1917] cursor-pointer touch-manipulation"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print / PDF
                </button>
                <button
                  type="button"
                  onClick={() => setMobilePanel('customize')}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] py-2 px-3 rounded-xl bg-white border border-[#D6CEBE] text-xs font-medium text-[#1D3B6E] cursor-pointer touch-manipulation"
                >
                  ← Edit Card
                </button>
              </div>
            </div>
          </div>
        </div>
        </>
        )}
      </div>

      {/* Dedicated Full-Page Print Target for Blessing Card (1 page for Single, 2 pages for Double-Sided Duplex) */}
      <div className="hidden print-blessing-card">
        {cardFaces.map((face) => (
          <div
            key={`print-face-${face.sideId}`}
            className={`print-card-page ${
              orientation === 'landscape' ? 'print-card-page-landscape' : ''
            }`}
          >
            <CardFacePreview face={face} options={cardBuildOptions} />
          </div>
        ))}
      </div>
    </>
  );
}
