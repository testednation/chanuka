import { useState } from 'react';
import {
  Download,
  Printer,
  Copy,
  Check,
  FileText,
  Sparkles,
} from 'lucide-react';
import {
  MAOZ_TZUR,
  NUSACH_CONFIGS,
  NUSACH_ORDER,
  NusachConfig,
  NusachId,
  PSALM_30,
} from '../data/chanukahData';

type CardThemeId = 'archival' | 'midnight' | 'inksaver';
type CardLangMode = 'full' | 'bilingual' | 'hebrew';
type MaozOption = 'stanza1' | 'stanzas1and5' | 'none';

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

interface BlessingCardStudioProps {
  nusach: NusachId;
  onChangeNusach: (nusach: NusachId) => void;
}

interface CardOptions {
  nusachConfig: NusachConfig;
  theme: CardThemePalette;
  langMode: CardLangMode;
  includeInstructions: boolean;
  includeHaneirot: boolean;
  includePsalm30: boolean;
  maozOption: MaozOption;
  dedication: string;
}

const LIGHTING_INSTRUCTIONS_STEPS = [
  {
    num: '1',
    title: 'Place Candles Right to Left',
    text: 'Set 1 candle on the far right for Night 1, adding one candle to the left each night up to 8, plus the raised center Shamash.',
  },
  {
    num: '2',
    title: 'Light Shamash & Recite Blessings',
    text: 'Kindle the Shamash first. Holding it, recite Blessings 1 & 2 every night (add Blessing 3, Shehecheyanu, on Night 1 or your first night lighting this year).',
  },
  {
    num: '3',
    title: 'Kindle Left to Right',
    text: 'Light the newest (leftmost) candle first, proceeding rightward across all candles. Return the Shamash to its elevated holder.',
  },
  {
    num: '4',
    title: 'After-Lighting & 30 Minutes',
    text: 'Recite Haneirot Halalu after kindling the first flame, sing Maoz Tzur, and sit peacefully beside the lights for 30 minutes.',
  },
];

function getSelectedMaozStanzas(maozOption: MaozOption) {
  if (maozOption === 'none') return [];
  if (maozOption === 'stanza1') return [MAOZ_TZUR.stanzas[0]];
  return [MAOZ_TZUR.stanzas[0], MAOZ_TZUR.stanzas[4]];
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
    <svg
      viewBox="0 0 180 96"
      className={className}
      aria-hidden="true"
    >
      {/* Straight diagonal Rambam branches */}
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
      {/* Center stem & elevated Shamash */}
      <line x1="90" y1="20" x2="90" y2="82" stroke={stroke} strokeWidth="3.4" />
      <line x1="84" y1="20" x2="96" y2="20" stroke={stroke} strokeWidth="2.6" strokeLinecap="round" />
      <path
        d="M 90 5 C 93.8 10.5, 93 16, 90 17.5 C 87 16, 86.2 10.5, 90 5 Z"
        fill={flameOuter}
      />
      <ellipse cx="90" cy="13.5" rx="1.3" ry="2.6" fill={flameInner} />
      {/* Stepped Rambam base */}
      <polygon points="76,82 104,82 99,76 81,76" fill={stroke} />
      <polygon points="68,89 112,89 105,82 75,82" fill={stroke} />
    </svg>
  );
}

/**
 * High-resolution 1700px-wide Canvas renderer for crisp PNG downloads
 * with proper RTL Hebrew Nekudot, Fraunces/Plus Jakarta Sans typography,
 * and automatic two-pass height calculation (never clips or overlaps).
 */
async function renderBlessingCardToPngBlob(options: CardOptions): Promise<Blob | null> {
  if (typeof document !== 'undefined' && 'fonts' in document) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed even if font readiness check throws
    }
  }

  const width = 1700;
  const outerMargin = 62;
  const innerMargin = 80;
  const contentX = 132;
  const contentW = width - contentX * 2;
  const { theme, nusachConfig, langMode, includeInstructions, includeHaneirot, includePsalm30, maozOption, dedication } = options;
  const selectedMaoz = getSelectedMaozStanzas(maozOption);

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

      // Flame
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

    // Center stem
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

    // Shamash flame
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

    // Stepped base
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
    num: string,
    title: string,
    hebrewRight?: string
  ): number => {
    const headingY = y + 10;
    if (!dryRun) {
      ctx.save();
      ctx.direction = 'ltr';
      ctx.textAlign = 'left';
      ctx.font = '600 20px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillStyle = theme.accentColor;
      ctx.fillText(num.toUpperCase(), contentX, headingY);

      ctx.font = '600 32px "Fraunces", Georgia, serif';
      ctx.fillStyle = theme.titleColor;
      ctx.fillText(title, contentX, headingY + 40);

      if (hebrewRight) {
        ctx.direction = 'rtl';
        ctx.textAlign = 'right';
        ctx.font = '500 30px "Frank Ruhl Libre", Georgia, serif';
        ctx.fillStyle = theme.accentColor;
        ctx.fillText(hebrewRight, contentX + contentW, headingY + 38);
      }

      ctx.strokeStyle = theme.divider;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(contentX, headingY + 58);
      ctx.lineTo(contentX + contentW, headingY + 58);
      ctx.stroke();
      ctx.restore();
    }
    return headingY + 84;
  };

  const renderLayout = (ctx: CanvasRenderingContext2D, dryRun: boolean, totalHeight: number): number => {
    if (!dryRun) {
      // Background
      ctx.fillStyle = theme.bg;
      ctx.fillRect(0, 0, width, totalHeight);

      // Outer border
      ctx.strokeStyle = theme.borderOuter;
      ctx.lineWidth = 4;
      ctx.strokeRect(outerMargin, outerMargin, width - outerMargin * 2, totalHeight - outerMargin * 2);

      // Inner accent border
      ctx.strokeStyle = theme.borderInner;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(innerMargin, innerMargin, width - innerMargin * 2, totalHeight - innerMargin * 2);

      // Four corner diamonds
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

    let y = 114;

    // Rambam Menorah Emblem
    if (!dryRun) {
      drawMenorahOnCanvas(ctx, width / 2, y, 1.35);
    }
    y += 136;

    // Hebrew Header Title
    if (!dryRun) {
      ctx.save();
      ctx.direction = 'rtl';
      ctx.textAlign = 'center';
      ctx.font = '700 44px "Frank Ruhl Libre", Georgia, serif';
      ctx.fillStyle = theme.accentColor;
      ctx.fillText('סֵדֶר הַדְלָקַת נֵרוֹת חֲנֻכָּה', width / 2, y);
      ctx.restore();
    }
    y += 58;

    // English Title
    if (!dryRun) {
      ctx.save();
      ctx.direction = 'ltr';
      ctx.textAlign = 'center';
      ctx.font = '600 54px "Fraunces", Georgia, serif';
      ctx.fillStyle = theme.titleColor;
      ctx.fillText('Chanukah Candle Lighting Guide', width / 2, y);
      ctx.restore();
    }
    y += 42;

    // Nusach Subtitle
    const subtitle = `${nusachConfig.label}  ·  ${nusachConfig.hebrewLabel}`;
    if (!dryRun) {
      ctx.save();
      ctx.direction = 'ltr';
      ctx.textAlign = 'center';
      ctx.font = '500 24px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillStyle = theme.mutedColor;
      ctx.fillText(subtitle, width / 2, y);

      // Decorative rule under header
      ctx.strokeStyle = theme.borderInner;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(width / 2 - 260, y + 26);
      ctx.lineTo(width / 2 + 260, y + 26);
      ctx.stroke();
      ctx.restore();
    }
    y += 66;

    let sectionCount = 0;

    // SECTION: LIGHTING INSTRUCTIONS
    if (includeInstructions) {
      sectionCount += 1;
      y = drawSectionHeading(
        ctx,
        dryRun,
        y,
        `Section 0${sectionCount}`,
        'Candle Lighting Instructions',
        'הֲלָכוֹת וְסֵדֶר הַהַדְלָקָה'
      );

      // Two-column 2x2 grid for the 4 core steps
      const colGap = 36;
      const colW = (contentW - colGap) / 2;
      const stepTitleFont = '700 23px "Plus Jakarta Sans", system-ui, sans-serif';
      const stepBodyFont = '400 21px "Plus Jakarta Sans", system-ui, sans-serif';

      for (let row = 0; row < 2; row++) {
        const leftStep = LIGHTING_INSTRUCTIONS_STEPS[row * 2];
        const rightStep = LIGHTING_INSTRUCTIONS_STEPS[row * 2 + 1];
        const leftLines = wrapLines(ctx, leftStep.text, colW - 44, stepBodyFont, false);
        const rightLines = wrapLines(ctx, rightStep.text, colW - 44, stepBodyFont, false);
        const rowLines = Math.max(leftLines.length, rightLines.length);
        const rowHeight = 42 + rowLines * 30 + 20;

        if (!dryRun) {
          [
            { step: leftStep, lines: leftLines, x: contentX },
            { step: rightStep, lines: rightLines, x: contentX + colW + colGap },
          ].forEach(({ step, lines, x }) => {
            ctx.save();
            // Step number circle
            ctx.fillStyle = theme.accentColor;
            ctx.beginPath();
            ctx.arc(x + 16, y + 14, 15, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = theme.bg;
            ctx.direction = 'ltr';
            ctx.textAlign = 'center';
            ctx.font = '700 18px "Plus Jakarta Sans", system-ui, sans-serif';
            ctx.fillText(step.num, x + 16, y + 20);

            // Title
            ctx.textAlign = 'left';
            ctx.fillStyle = theme.titleColor;
            ctx.font = stepTitleFont;
            ctx.fillText(step.title, x + 44, y + 21);

            // Body lines
            ctx.fillStyle = theme.inkColor;
            ctx.font = stepBodyFont;
            lines.forEach((line, idx) => {
              ctx.fillText(line, x + 44, y + 54 + idx * 30);
            });
            ctx.restore();
          });
        }

        y += rowHeight;
      }

      // Nusach-specific customs callout box
      const noteText = `${nusachConfig.label} Custom: ${nusachConfig.householdRule} ${nusachConfig.lightingTimeNote}`;
      const noteFont = '500 20px "Plus Jakarta Sans", system-ui, sans-serif';
      const noteLines = wrapLines(ctx, noteText, contentW - 48, noteFont, false);
      const boxHeight = noteLines.length * 29 + 34;

      if (!dryRun) {
        ctx.save();
        ctx.fillStyle = theme.panelBg;
        ctx.strokeStyle = theme.divider;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(contentX, y + 4, contentW, boxHeight, 12);
        ctx.fill();
        ctx.stroke();

        ctx.direction = 'ltr';
        ctx.textAlign = 'left';
        ctx.fillStyle = theme.inkColor;
        ctx.font = noteFont;
        noteLines.forEach((line, idx) => {
          ctx.fillText(line, contentX + 24, y + 34 + idx * 29);
        });
        ctx.restore();
      }

      y += boxHeight + 42;
    }

    // SECTION: BLESSINGS BEFORE LIGHTING
    sectionCount += 1;
    y = drawSectionHeading(
      ctx,
      dryRun,
      y,
      `Section 0${sectionCount}`,
      `Blessings Before Lighting (${nusachConfig.shortLabel})`,
      'בִּרְכוֹת הַהַדְלָקָה'
    );

    const hebrewFont = '600 34px "Frank Ruhl Libre", Georgia, serif';
    const translitFont = 'italic 20px "Plus Jakarta Sans", system-ui, sans-serif';
    const englishFont = '400 22px "Plus Jakarta Sans", system-ui, sans-serif';

    nusachConfig.blessings.forEach((blessing, bIdx) => {
      const labelText = `0${bIdx + 1}. ${blessing.title}  —  ${blessing.onlyNightOne ? '1st Night Only (or First Time This Year)' : 'Every Night'}`;
      if (!dryRun) {
        ctx.save();
        ctx.direction = 'ltr';
        ctx.textAlign = 'left';
        ctx.font = '700 21px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillStyle = theme.accentColor;
        ctx.fillText(labelText, contentX, y + 18);
        ctx.restore();
      }
      y += 38;

      // Hebrew lines (RTL right-aligned)
      const hebLines = wrapLines(ctx, blessing.hebrew, contentW, hebrewFont, true);
      if (!dryRun) {
        ctx.save();
        ctx.direction = 'rtl';
        ctx.textAlign = 'right';
        ctx.font = hebrewFont;
        ctx.fillStyle = theme.inkColor;
        hebLines.forEach((line, idx) => {
          ctx.fillText(line, contentX + contentW, y + 26 + idx * 50);
        });
        ctx.restore();
      }
      y += hebLines.length * 50 + 10;

      // Transliteration
      if (langMode === 'full') {
        const tLines = wrapLines(ctx, blessing.transliteration, contentW, translitFont, false);
        if (!dryRun) {
          ctx.save();
          ctx.direction = 'ltr';
          ctx.textAlign = 'left';
          ctx.font = translitFont;
          ctx.fillStyle = theme.mutedColor;
          tLines.forEach((line, idx) => {
            ctx.fillText(line, contentX, y + 18 + idx * 29);
          });
          ctx.restore();
        }
        y += tLines.length * 29 + 8;
      }

      // English translation
      if (langMode === 'full' || langMode === 'bilingual') {
        const eLines = wrapLines(ctx, blessing.english, contentW, englishFont, false);
        if (!dryRun) {
          ctx.save();
          ctx.direction = 'ltr';
          ctx.textAlign = 'left';
          ctx.font = englishFont;
          ctx.fillStyle = theme.inkColor;
          eLines.forEach((line, idx) => {
            ctx.fillText(line, contentX, y + 20 + idx * 31);
          });
          ctx.restore();
        }
        y += eLines.length * 31 + 12;
      }

      // Subtle divider between blessings
      if (bIdx < nusachConfig.blessings.length - 1) {
        if (!dryRun) {
          ctx.save();
          ctx.strokeStyle = theme.divider;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(contentX, y + 4);
          ctx.lineTo(contentX + contentW, y + 4);
          ctx.stroke();
          ctx.restore();
        }
        y += 24;
      } else {
        y += 28;
      }
    });

    // SECTION: AFTER LIGHTING (Haneirot Halalu, Psalm 30, Maoz Tzur)
    if (includeHaneirot || includePsalm30 || selectedMaoz.length > 0) {
      sectionCount += 1;
      y = drawSectionHeading(
        ctx,
        dryRun,
        y,
        `Section 0${sectionCount}`,
        'After Lighting Prayers & Hymns',
        'לְאַחַר הַהַדְלָקָה'
      );

      const renderPrayerBlock = (
        title: string,
        subtitle: string,
        hebrew: string,
        transliteration: string,
        english: string
      ) => {
        if (!dryRun) {
          ctx.save();
          ctx.direction = 'ltr';
          ctx.textAlign = 'left';
          ctx.font = '700 22px "Plus Jakarta Sans", system-ui, sans-serif';
          ctx.fillStyle = theme.accentColor;
          ctx.fillText(title, contentX, y + 18);

          ctx.font = '400 18px "Plus Jakarta Sans", system-ui, sans-serif';
          ctx.fillStyle = theme.mutedColor;
          ctx.fillText(subtitle, contentX, y + 44);
          ctx.restore();
        }
        y += 62;

        const prayerHebFont = '600 31px "Frank Ruhl Libre", Georgia, serif';
        const hebLines = wrapLines(ctx, hebrew, contentW, prayerHebFont, true);
        if (!dryRun) {
          ctx.save();
          ctx.direction = 'rtl';
          ctx.textAlign = 'right';
          ctx.font = prayerHebFont;
          ctx.fillStyle = theme.inkColor;
          hebLines.forEach((line, idx) => {
            ctx.fillText(line, contentX + contentW, y + 24 + idx * 46);
          });
          ctx.restore();
        }
        y += hebLines.length * 46 + 10;

        if (langMode === 'full') {
          const tLines = wrapLines(ctx, transliteration, contentW, translitFont, false);
          if (!dryRun) {
            ctx.save();
            ctx.direction = 'ltr';
            ctx.textAlign = 'left';
            ctx.font = translitFont;
            ctx.fillStyle = theme.mutedColor;
            tLines.forEach((line, idx) => {
              ctx.fillText(line, contentX, y + 18 + idx * 28);
            });
            ctx.restore();
          }
          y += tLines.length * 28 + 8;
        }

        if (langMode === 'full' || langMode === 'bilingual') {
          const eLines = wrapLines(ctx, english, contentW, englishFont, false);
          if (!dryRun) {
            ctx.save();
            ctx.direction = 'ltr';
            ctx.textAlign = 'left';
            ctx.font = englishFont;
            ctx.fillStyle = theme.inkColor;
            eLines.forEach((line, idx) => {
              ctx.fillText(line, contentX, y + 20 + idx * 30);
            });
            ctx.restore();
          }
          y += eLines.length * 30 + 26;
        } else {
          y += 20;
        }
      };

      if (includeHaneirot) {
        renderPrayerBlock(
          `Haneirot Halalu — ${nusachConfig.shortLabel}`,
          nusachConfig.haneirotHalalu.subtitle,
          nusachConfig.haneirotHalalu.hebrew,
          nusachConfig.haneirotHalalu.transliteration,
          nusachConfig.haneirotHalalu.english
        );
      }

      if (includePsalm30) {
        renderPrayerBlock(
          PSALM_30.title,
          PSALM_30.subtitle,
          PSALM_30.hebrew,
          PSALM_30.transliteration,
          PSALM_30.english
        );
      }

      selectedMaoz.forEach((stanza) => {
        renderPrayerBlock(
          `Maoz Tzur — ${stanza.label}`,
          'Traditional Chanukah Song of Praise',
          stanza.hebrew,
          stanza.transliteration,
          stanza.english
        );
      });
    }

    // FOOTER
    const footerY = dryRun ? y + 40 : Math.max(y + 40, totalHeight - 134);
    if (!dryRun) {
      ctx.save();
      ctx.strokeStyle = theme.borderInner;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(contentX, footerY - 24);
      ctx.lineTo(contentX + contentW, footerY - 24);
      ctx.stroke();

      ctx.direction = 'ltr';
      ctx.textAlign = 'center';
      ctx.font = '600 22px "Fraunces", Georgia, serif';
      ctx.fillStyle = theme.titleColor;
      const footerMain = dedication.trim()
        ? dedication.trim()
        : 'Chanukah Sameach  ·  A Little Light Dispels Much Darkness';
      ctx.fillText(footerMain, width / 2, footerY + 12);

      ctx.font = '500 18px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillStyle = theme.mutedColor;
      ctx.fillText(`Ohr Chanukah · ${nusachConfig.label}`, width / 2, footerY + 44);
      ctx.restore();
    }

    return footerY + 70;
  };

  // Pass 1: Measure exact height
  const measuredHeight = renderLayout(measureCtx, true, 2200);
  const finalHeight = Math.max(2200, Math.ceil(measuredHeight + 70));

  // Pass 2: Draw full high-resolution PNG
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

function buildStandaloneHtmlCard(options: CardOptions): string {
  const { theme, nusachConfig, langMode, includeInstructions, includeHaneirot, includePsalm30, maozOption, dedication } = options;
  const selectedMaoz = getSelectedMaozStanzas(maozOption);

  const instructionsHtml = includeInstructions
    ? `
      <section class="section">
        <div class="sec-head">
          <h2>Candle Lighting Instructions</h2>
          <span class="heb-label">הֲלָכוֹת וְסֵדֶר הַהַדְלָקָה</span>
        </div>
        <div class="steps-grid">
          ${LIGHTING_INSTRUCTIONS_STEPS.map(
            (s) => `
            <div class="step">
              <span class="step-num">${s.num}</span>
              <div>
                <strong>${escapeHtml(s.title)}</strong>
                <p>${escapeHtml(s.text)}</p>
              </div>
            </div>
          `
          ).join('')}
        </div>
        <div class="custom-note">
          <strong>${escapeHtml(nusachConfig.label)} Custom:</strong>
          ${escapeHtml(nusachConfig.householdRule)} ${escapeHtml(nusachConfig.lightingTimeNote)}
        </div>
      </section>
    `
    : '';

  const blessingsHtml = `
    <section class="section">
      <div class="sec-head">
        <h2>Blessings Before Lighting (${escapeHtml(nusachConfig.shortLabel)})</h2>
        <span class="heb-label">בִּרְכוֹת הַהַדְלָקָה</span>
      </div>
      ${nusachConfig.blessings
        .map(
          (b, i) => `
        <div class="prayer">
          <div class="prayer-meta">0${i + 1}. ${escapeHtml(b.title)} — ${
            b.onlyNightOne ? '1st Night Only' : 'Every Night'
          }</div>
          <p class="hebrew">${escapeHtml(b.hebrew)}</p>
          ${langMode === 'full' ? `<p class="translit">${escapeHtml(b.transliteration)}</p>` : ''}
          ${langMode !== 'hebrew' ? `<p class="english">${escapeHtml(b.english)}</p>` : ''}
        </div>
      `
        )
        .join('')}
    </section>
  `;

  const afterItems: Array<{ title: string; subtitle: string; hebrew: string; transliteration: string; english: string }> = [];
  if (includeHaneirot) {
    afterItems.push({
      title: `Haneirot Halalu (${nusachConfig.shortLabel})`,
      subtitle: nusachConfig.haneirotHalalu.subtitle,
      hebrew: nusachConfig.haneirotHalalu.hebrew,
      transliteration: nusachConfig.haneirotHalalu.transliteration,
      english: nusachConfig.haneirotHalalu.english,
    });
  }
  if (includePsalm30) {
    afterItems.push({
      title: PSALM_30.title,
      subtitle: PSALM_30.subtitle,
      hebrew: PSALM_30.hebrew,
      transliteration: PSALM_30.transliteration,
      english: PSALM_30.english,
    });
  }
  selectedMaoz.forEach((stanza) => {
    afterItems.push({
      title: `Maoz Tzur — ${stanza.label}`,
      subtitle: 'Traditional Chanukah Hymn',
      hebrew: stanza.hebrew,
      transliteration: stanza.transliteration,
      english: stanza.english,
    });
  });

  const afterHtml =
    afterItems.length > 0
      ? `
      <section class="section">
        <div class="sec-head">
          <h2>After Lighting Prayers &amp; Hymns</h2>
          <span class="heb-label">לְאַחַר הַהַדְלָקָה</span>
        </div>
        ${afterItems
          .map(
            (item) => `
          <div class="prayer">
            <div class="prayer-meta">${escapeHtml(item.title)}</div>
            <div class="prayer-sub">${escapeHtml(item.subtitle)}</div>
            <p class="hebrew">${escapeHtml(item.hebrew)}</p>
            ${langMode === 'full' ? `<p class="translit">${escapeHtml(item.transliteration)}</p>` : ''}
            ${langMode !== 'hebrew' ? `<p class="english">${escapeHtml(item.english)}</p>` : ''}
          </div>
        `
          )
          .join('')}
      </section>
    `
      : '';

  const footerText = dedication.trim()
    ? escapeHtml(dedication.trim())
    : 'Chanukah Sameach · A Little Light Dispels Much Darkness';

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Chanukah Blessing Card — ${escapeHtml(nusachConfig.label)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Frank+Ruhl+Libre:wght@500;700&family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Plus+Jakarta+Sans:ital,wght@0,400;0,600;0,700;1,400&display=swap" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 24px;
      background: #ece7dc;
      font-family: "Plus Jakarta Sans", system-ui, sans-serif;
      color: ${theme.inkColor};
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .toolbar { max-width: 820px; margin: 0 auto 16px; display: flex; justify-content: flex-end; }
    .print-btn {
      background: #1D3B6E; color: #F9F6F0; border: none; padding: 10px 18px;
      border-radius: 8px; font-weight: 600; font-size: 14px; cursor: pointer;
    }
    .card {
      max-width: 820px; margin: 0 auto; background: ${theme.bg};
      border: 3px solid ${theme.borderOuter}; padding: 10px;
    }
    .inner {
      border: 1px solid ${theme.borderInner}; padding: 30px 36px;
    }
    header { text-align: center; padding-bottom: 18px; border-bottom: 1px solid ${theme.borderInner}; margin-bottom: 22px; }
    .heb-title { font-family: "Frank Ruhl Libre", Georgia, serif; font-size: 26px; font-weight: 700; color: ${theme.accentColor}; direction: rtl; margin: 0 0 6px; }
    h1 { font-family: "Fraunces", Georgia, serif; font-size: 30px; margin: 0 0 6px; color: ${theme.titleColor}; }
    .subtitle { font-size: 13px; color: ${theme.mutedColor}; margin: 0; }
    .section { margin-bottom: 22px; }
    .sec-head { display: flex; justify-content: space-between; align-items: baseline; border-bottom: 1px solid ${theme.divider}; padding-bottom: 6px; margin-bottom: 14px; }
    .sec-head h2 { font-family: "Fraunces", Georgia, serif; font-size: 18px; margin: 0; color: ${theme.titleColor}; }
    .heb-label { font-family: "Frank Ruhl Libre", Georgia, serif; font-size: 16px; color: ${theme.accentColor}; direction: rtl; }
    .steps-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px 20px; margin-bottom: 12px; }
    .step { display: flex; gap: 10px; align-items: flex-start; font-size: 12.5px; line-height: 1.5; }
    .step strong { display: block; color: ${theme.titleColor}; margin-bottom: 2px; }
    .step p { margin: 0; }
    .step-num { width: 20px; height: 20px; border-radius: 999px; background: ${theme.accentColor}; color: ${theme.bg}; display: inline-flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; flex-shrink: 0; margin-top: 2px; }
    .custom-note { background: ${theme.panelBg}; border: 1px solid ${theme.divider}; border-radius: 8px; padding: 10px 14px; font-size: 12px; line-height: 1.55; }
    .prayer { padding: 10px 0; border-bottom: 1px solid ${theme.divider}; }
    .prayer:last-child { border-bottom: none; }
    .prayer-meta { font-size: 12px; font-weight: 700; color: ${theme.accentColor}; margin-bottom: 2px; }
    .prayer-sub { font-size: 11px; color: ${theme.mutedColor}; margin-bottom: 6px; }
    .hebrew { font-family: "Frank Ruhl Libre", Georgia, serif; font-size: 20px; line-height: 1.9; direction: rtl; text-align: right; margin: 4px 0 6px; color: ${theme.inkColor}; }
    .translit { font-size: 11.5px; font-style: italic; color: ${theme.mutedColor}; line-height: 1.55; margin: 0 0 6px; }
    .english { font-size: 12.5px; line-height: 1.6; margin: 0; color: ${theme.inkColor}; }
    footer { text-align: center; border-top: 1px solid ${theme.borderInner}; padding-top: 14px; margin-top: 14px; }
    footer .ded { font-family: "Fraunces", Georgia, serif; font-size: 14px; color: ${theme.titleColor}; margin: 0 0 4px; }
    footer .meta { font-size: 11px; color: ${theme.mutedColor}; margin: 0; }
    @media print {
      body { padding: 0; background: #fff; }
      .toolbar { display: none; }
      .card { max-width: 100%; border-width: 2px; }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <button class="print-btn" onclick="window.print()">Print / Save as PDF</button>
  </div>
  <article class="card">
    <div class="inner">
      <header>
        <p class="heb-title">סֵדֶר הַדְלָקַת נֵרוֹת חֲנֻכָּה</p>
        <h1>Chanukah Candle Lighting Guide</h1>
        <p class="subtitle">${escapeHtml(nusachConfig.label)} · ${escapeHtml(nusachConfig.hebrewLabel)}</p>
      </header>
      ${instructionsHtml}
      ${blessingsHtml}
      ${afterHtml}
      <footer>
        <p class="ded">${footerText}</p>
        <p class="meta">Ohr Chanukah · ${escapeHtml(nusachConfig.label)}</p>
      </footer>
    </div>
  </article>
</body>
</html>`;
}

function buildPlainTextCard(options: CardOptions): string {
  const { nusachConfig, langMode, includeInstructions, includeHaneirot, includePsalm30, maozOption, dedication } = options;
  const selectedMaoz = getSelectedMaozStanzas(maozOption);
  const parts: string[] = [
    `CHANUKAH CANDLE LIGHTING GUIDE — ${nusachConfig.label.toUpperCase()}`,
    `סֵדֶר הַדְלָקַת נֵרוֹת חֲנֻכָּה · ${nusachConfig.hebrewLabel}`,
    '',
  ];

  if (includeInstructions) {
    parts.push('LIGHTING INSTRUCTIONS');
    LIGHTING_INSTRUCTIONS_STEPS.forEach((s) => {
      parts.push(`${s.num}. ${s.title}: ${s.text}`);
    });
    parts.push(`Custom: ${nusachConfig.householdRule} ${nusachConfig.lightingTimeNote}`);
    parts.push('');
  }

  parts.push('BLESSINGS BEFORE LIGHTING');
  nusachConfig.blessings.forEach((b, i) => {
    parts.push(
      `${i + 1}. ${b.title} (${b.onlyNightOne ? '1st Night Only' : 'Every Night'})`
    );
    parts.push(b.hebrew);
    if (langMode === 'full') parts.push(b.transliteration);
    if (langMode !== 'hebrew') parts.push(b.english);
    parts.push('');
  });

  if (includeHaneirot) {
    parts.push(`HANEIROT HALALU (${nusachConfig.shortLabel})`);
    parts.push(nusachConfig.haneirotHalalu.hebrew);
    if (langMode === 'full') parts.push(nusachConfig.haneirotHalalu.transliteration);
    if (langMode !== 'hebrew') parts.push(nusachConfig.haneirotHalalu.english);
    parts.push('');
  }

  if (includePsalm30) {
    parts.push(PSALM_30.title.toUpperCase());
    parts.push(PSALM_30.hebrew);
    if (langMode === 'full') parts.push(PSALM_30.transliteration);
    if (langMode !== 'hebrew') parts.push(PSALM_30.english);
    parts.push('');
  }

  if (selectedMaoz.length > 0) {
    parts.push('MAOZ TZUR');
    selectedMaoz.forEach((stanza) => {
      parts.push(stanza.label);
      parts.push(stanza.hebrew);
      if (langMode === 'full') parts.push(stanza.transliteration);
      if (langMode !== 'hebrew') parts.push(stanza.english);
      parts.push('');
    });
  }

  if (dedication.trim()) {
    parts.push(dedication.trim());
  } else {
    parts.push('Chanukah Sameach · חֲנֻכָּה שָׂמֵחַ');
  }

  return parts.join('\n');
}

function CardDocumentPreview({ options }: { options: CardOptions }) {
  const { theme, nusachConfig, langMode, includeInstructions, includeHaneirot, includePsalm30, maozOption, dedication } = options;
  const selectedMaoz = getSelectedMaozStanzas(maozOption);

  return (
    <div
      className="w-full rounded-xl p-2.5 sm:p-3.5 shadow-sm transition-colors"
      style={{
        backgroundColor: theme.bg,
        border: `2.5px solid ${theme.borderOuter}`,
        color: theme.inkColor,
      }}
    >
      <div
        className="px-5 py-6 sm:px-8 sm:py-8"
        style={{ border: `1px solid ${theme.borderInner}` }}
      >
        {/* Card Masthead */}
        <div
          className="text-center pb-5 mb-6"
          style={{ borderBottom: `1px solid ${theme.borderInner}` }}
        >
          <div className="flex justify-center mb-2">
            <RambamMenorahEmblem
              stroke={theme.menorahStroke}
              flameOuter={theme.flameOuter}
              flameInner={theme.flameInner}
              className="w-28 h-14 sm:w-32 sm:h-16"
            />
          </div>
          <p
            className="font-hebrew text-xl sm:text-2xl font-bold leading-relaxed"
            style={{ color: theme.accentColor }}
          >
            סֵדֶר הַדְלָקַת נֵרוֹת חֲנֻכָּה
          </p>
          <h4
            className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight mt-0.5"
            style={{ color: theme.titleColor }}
          >
            Chanukah Candle Lighting Guide
          </h4>
          <p className="text-xs sm:text-sm mt-1.5" style={{ color: theme.mutedColor }}>
            {nusachConfig.label} ·{' '}
            <span className="font-hebrew">{nusachConfig.hebrewLabel}</span>
          </p>
        </div>

        {/* Section: Instructions */}
        {includeInstructions && (
          <div className="mb-7">
            <div
              className="flex flex-wrap items-baseline justify-between gap-2 pb-2 mb-4"
              style={{ borderBottom: `1px solid ${theme.divider}` }}
            >
              <h5
                className="font-serif text-base sm:text-lg font-semibold"
                style={{ color: theme.titleColor }}
              >
                Candle Lighting Instructions
              </h5>
              <span
                className="font-hebrew text-sm sm:text-base"
                style={{ color: theme.accentColor }}
              >
                הֲלָכוֹת וְסֵדֶר הַהַדְלָקָה
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-4">
              {LIGHTING_INSTRUCTIONS_STEPS.map((step) => (
                <div key={step.num} className="flex items-start gap-2.5 text-xs leading-relaxed">
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 mt-0.5"
                    style={{ backgroundColor: theme.accentColor, color: theme.bg }}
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

            <div
              className="rounded-lg px-3.5 py-2.5 text-xs leading-relaxed"
              style={{
                backgroundColor: theme.panelBg,
                border: `1px solid ${theme.divider}`,
              }}
            >
              <strong style={{ color: theme.titleColor }}>
                {nusachConfig.label} Custom:
              </strong>{' '}
              {nusachConfig.householdRule} {nusachConfig.lightingTimeNote}
            </div>
          </div>
        )}

        {/* Section: Blessings Before Lighting */}
        <div className="mb-7">
          <div
            className="flex flex-wrap items-baseline justify-between gap-2 pb-2 mb-3"
            style={{ borderBottom: `1px solid ${theme.divider}` }}
          >
            <h5
              className="font-serif text-base sm:text-lg font-semibold"
              style={{ color: theme.titleColor }}
            >
              Blessings Before Lighting ({nusachConfig.shortLabel})
            </h5>
            <span
              className="font-hebrew text-sm sm:text-base"
              style={{ color: theme.accentColor }}
            >
              בִּרְכוֹת הַהַדְלָקָה
            </span>
          </div>

          <div className="space-y-4">
            {nusachConfig.blessings.map((blessing, idx) => (
              <div
                key={`card-b-${nusachConfig.id}-${blessing.id}`}
                className="pb-3.5 last:pb-0"
                style={{
                  borderBottom:
                    idx < nusachConfig.blessings.length - 1
                      ? `1px solid ${theme.divider}`
                      : 'none',
                }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                  <span
                    className="text-xs font-semibold"
                    style={{ color: theme.accentColor }}
                  >
                    0{idx + 1}. {blessing.title}
                  </span>
                  <span className="text-[11px]" style={{ color: theme.mutedColor }}>
                    {blessing.onlyNightOne ? '1st Night Only' : 'Every Night'}
                  </span>
                </div>
                <p className="font-hebrew text-lg sm:text-xl leading-[1.95] text-right">
                  {blessing.hebrew}
                </p>
                {langMode === 'full' && (
                  <p
                    className="text-[11px] sm:text-xs italic leading-relaxed mt-1.5"
                    style={{ color: theme.mutedColor }}
                  >
                    {blessing.transliteration}
                  </p>
                )}
                {langMode !== 'hebrew' && (
                  <p className="text-xs sm:text-[13px] leading-relaxed mt-1">
                    {blessing.english}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Section: After Lighting */}
        {(includeHaneirot || includePsalm30 || selectedMaoz.length > 0) && (
          <div className="mb-6">
            <div
              className="flex flex-wrap items-baseline justify-between gap-2 pb-2 mb-3"
              style={{ borderBottom: `1px solid ${theme.divider}` }}
            >
              <h5
                className="font-serif text-base sm:text-lg font-semibold"
                style={{ color: theme.titleColor }}
              >
                After Lighting Prayers & Hymns
              </h5>
              <span
                className="font-hebrew text-sm sm:text-base"
                style={{ color: theme.accentColor }}
              >
                לְאַחַר הַהַדְלָקָה
              </span>
            </div>

            <div className="space-y-4">
              {includeHaneirot && (
                <div
                  className="pb-3.5"
                  style={{
                    borderBottom:
                      includePsalm30 || selectedMaoz.length > 0
                        ? `1px solid ${theme.divider}`
                        : 'none',
                  }}
                >
                  <p
                    className="text-xs font-semibold mb-0.5"
                    style={{ color: theme.accentColor }}
                  >
                    Haneirot Halalu ({nusachConfig.shortLabel})
                  </p>
                  <p className="text-[11px] mb-1.5" style={{ color: theme.mutedColor }}>
                    {nusachConfig.haneirotHalalu.subtitle}
                  </p>
                  <p className="font-hebrew text-base sm:text-lg leading-[1.95] text-right">
                    {nusachConfig.haneirotHalalu.hebrew}
                  </p>
                  {langMode === 'full' && (
                    <p
                      className="text-[11px] sm:text-xs italic leading-relaxed mt-1.5"
                      style={{ color: theme.mutedColor }}
                    >
                      {nusachConfig.haneirotHalalu.transliteration}
                    </p>
                  )}
                  {langMode !== 'hebrew' && (
                    <p className="text-xs sm:text-[13px] leading-relaxed mt-1">
                      {nusachConfig.haneirotHalalu.english}
                    </p>
                  )}
                </div>
              )}

              {includePsalm30 && (
                <div
                  className="pb-3.5"
                  style={{
                    borderBottom:
                      selectedMaoz.length > 0 ? `1px solid ${theme.divider}` : 'none',
                  }}
                >
                  <p
                    className="text-xs font-semibold mb-0.5"
                    style={{ color: theme.accentColor }}
                  >
                    {PSALM_30.title}
                  </p>
                  <p className="text-[11px] mb-1.5" style={{ color: theme.mutedColor }}>
                    {PSALM_30.subtitle}
                  </p>
                  <p className="font-hebrew text-base sm:text-lg leading-[1.95] text-right">
                    {PSALM_30.hebrew}
                  </p>
                  {langMode === 'full' && (
                    <p
                      className="text-[11px] sm:text-xs italic leading-relaxed mt-1.5"
                      style={{ color: theme.mutedColor }}
                    >
                      {PSALM_30.transliteration}
                    </p>
                  )}
                  {langMode !== 'hebrew' && (
                    <p className="text-xs sm:text-[13px] leading-relaxed mt-1">
                      {PSALM_30.english}
                    </p>
                  )}
                </div>
              )}

              {selectedMaoz.map((stanza, sIdx) => (
                <div
                  key={stanza.label}
                  className="pb-3.5 last:pb-0"
                  style={{
                    borderBottom:
                      sIdx < selectedMaoz.length - 1
                        ? `1px solid ${theme.divider}`
                        : 'none',
                  }}
                >
                  <p
                    className="text-xs font-semibold mb-1.5"
                    style={{ color: theme.accentColor }}
                  >
                    Maoz Tzur — {stanza.label}
                  </p>
                  <p className="font-hebrew text-base sm:text-lg leading-[1.95] text-right">
                    {stanza.hebrew}
                  </p>
                  {langMode === 'full' && (
                    <p
                      className="text-[11px] sm:text-xs italic leading-relaxed mt-1.5"
                      style={{ color: theme.mutedColor }}
                    >
                      {stanza.transliteration}
                    </p>
                  )}
                  {langMode !== 'hebrew' && (
                    <p className="text-xs sm:text-[13px] leading-relaxed mt-1">
                      {stanza.english}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div
          className="pt-4 text-center"
          style={{ borderTop: `1px solid ${theme.borderInner}` }}
        >
          <p
            className="font-serif text-sm font-medium"
            style={{ color: theme.titleColor }}
          >
            {dedication.trim()
              ? dedication.trim()
              : 'Chanukah Sameach · A Little Light Dispels Much Darkness'}
          </p>
          <p className="text-[11px] mt-1" style={{ color: theme.mutedColor }}>
            Ohr Chanukah · {nusachConfig.label}
          </p>
        </div>
      </div>
    </div>
  );
}

export function BlessingCardStudio({
  nusach,
  onChangeNusach,
}: BlessingCardStudioProps) {
  const [themeId, setThemeId] = useState<CardThemeId>('archival');
  const [langMode, setLangMode] = useState<CardLangMode>('full');
  const [includeInstructions, setIncludeInstructions] = useState<boolean>(true);
  const [includeHaneirot, setIncludeHaneirot] = useState<boolean>(true);
  const [psalm30Override, setPsalm30Override] = useState<boolean | null>(null);
  const [maozOption, setMaozOption] = useState<MaozOption>('stanza1');
  const [dedication, setDedication] = useState<string>('');
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportMessage, setExportMessage] = useState<string | null>(null);
  const [copiedText, setCopiedText] = useState<boolean>(false);

  const nusachConfig = NUSACH_CONFIGS[nusach];
  const includePsalm30 =
    psalm30Override !== null ? psalm30Override : Boolean(nusachConfig.showPsalm30);

  const cardOptions: CardOptions = {
    nusachConfig,
    theme: CARD_THEMES[themeId],
    langMode,
    includeInstructions,
    includeHaneirot,
    includePsalm30,
    maozOption,
    dedication,
  };

  const handleDownloadPng = async () => {
    setIsExporting(true);
    setExportMessage(null);
    try {
      const blob = await renderBlessingCardToPngBlob(cardOptions);
      if (!blob) {
        setExportMessage('Could not generate card image. Try Print / Save as PDF instead.');
        return;
      }
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `ohr-chanukah-blessing-card-${nusach}-${themeId}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      setExportMessage('High-resolution PNG card downloaded.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleDownloadHtml = () => {
    const html = buildStandaloneHtmlCard(cardOptions);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ohr-chanukah-blessing-card-${nusach}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    setExportMessage('Standalone printable HTML card downloaded.');
  };

  const handlePrintCard = () => {
    document.body.dataset.printTarget = 'blessing-card';
    const cleanup = () => {
      delete document.body.dataset.printTarget;
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    setTimeout(() => {
      window.print();
      // Safety fallback in case afterprint does not fire in an embedded preview
      setTimeout(cleanup, 3000);
    }, 60);
  };

  const handleCopyText = async () => {
    const plain = buildPlainTextCard(cardOptions);
    try {
      await navigator.clipboard.writeText(plain);
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2400);
    } catch {
      setExportMessage('Clipboard copy is blocked in this browser—use Download PNG or HTML.');
    }
  };

  return (
    <>
      <div
        id="blessing-card-studio"
        className="no-print mt-14 pt-12 border-t border-[#E2DBD0]"
      >
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest uppercase text-[#57534E] mb-2">
              Printable & Shareable Chanukah Guide Card
            </p>
            <h3 className="text-2xl lg:text-3xl font-serif font-medium text-[#1C1917] tracking-tight">
              Generate & Download Your Blessing Card
            </h3>
            <p className="mt-2 text-sm text-[#57534E] leading-relaxed">
              Create a print-ready Chanukah card with lighting instructions, all three blessings,
              and after-lighting prayers (Haneirot Halalu, Psalm 30, and Maoz Tzur) tailored to
              your Nusach. Download as a high-resolution PNG, printable HTML, or print directly to
              PDF.
            </p>
          </div>
        </div>

        {/* Two-Column Card Customizer & Live Sheet Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Controls Deck (4 cols) */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-[#E2DBD0] p-6 space-y-6">
            {/* 1. Nusach Selector */}
            <div>
              <p className="text-xs font-medium text-[#57534E] mb-2">
                Nusach (Tradition)
              </p>
              <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F9F6F0] rounded-xl border border-[#E2DBD0]">
                {NUSACH_ORDER.map((id) => {
                  const cfg = NUSACH_CONFIGS[id];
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
                      {cfg.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Card Visual Theme */}
            <div>
              <p className="text-xs font-medium text-[#57534E] mb-2">
                Card Style
              </p>
              <div className="space-y-2">
                {(Object.values(CARD_THEMES) as CardThemePalette[]).map((t) => {
                  const active = themeId === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setThemeId(t.id)}
                      className={`w-full flex items-center gap-3 p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-[#1D3B6E] bg-[#F9F6F0]'
                          : 'border-[#E2DBD0] hover:bg-[#F9F6F0]/60'
                      }`}
                    >
                      <span
                        className="w-8 h-8 rounded-md shrink-0 border"
                        style={{
                          backgroundColor: t.bg,
                          borderColor: t.borderOuter,
                          boxShadow: `inset 0 0 0 3px ${t.borderInner}`,
                        }}
                      />
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold text-[#1C1917]">
                          {t.label}
                        </span>
                        <span className="block text-[11px] text-[#57534E] truncate">
                          {t.desc}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Language Format */}
            <div>
              <p className="text-xs font-medium text-[#57534E] mb-2">
                Languages Included
              </p>
              <div className="grid grid-cols-3 gap-1 p-1 bg-[#F9F6F0] rounded-xl border border-[#E2DBD0]">
                {(
                  [
                    { id: 'full', label: 'All 3' },
                    { id: 'bilingual', label: 'Heb + Eng' },
                    { id: 'hebrew', label: 'Hebrew' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setLangMode(opt.id)}
                    className={`py-2 px-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                      langMode === opt.id
                        ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                        : 'text-[#44403C] hover:text-[#1C1917] hover:bg-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Included Sections */}
            <div className="space-y-2.5 pt-2 border-t border-[#EFEAE0]">
              <p className="text-xs font-medium text-[#57534E]">
                Sections on Card
              </p>
              <label className="flex items-center gap-2.5 text-xs text-[#292524] cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeInstructions}
                  onChange={(e) => setIncludeInstructions(e.target.checked)}
                  className="w-4 h-4 accent-[#1D3B6E] rounded cursor-pointer"
                />
                <span>Step-by-Step Lighting Instructions & Customs</span>
              </label>
              <label className="flex items-center gap-2.5 text-xs text-[#292524] cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeHaneirot}
                  onChange={(e) => setIncludeHaneirot(e.target.checked)}
                  className="w-4 h-4 accent-[#1D3B6E] rounded cursor-pointer"
                />
                <span>After-Lighting: Haneirot Halalu ({nusachConfig.shortLabel})</span>
              </label>
              <label className="flex items-center gap-2.5 text-xs text-[#292524] cursor-pointer">
                <input
                  type="checkbox"
                  checked={includePsalm30}
                  onChange={(e) => setPsalm30Override(e.target.checked)}
                  className="w-4 h-4 accent-[#1D3B6E] rounded cursor-pointer"
                />
                <span>Psalm 30 (Mizmor Shir Chanukat HaBayit)</span>
              </label>

              <div className="pt-1.5">
                <span className="block text-xs text-[#57534E] mb-1.5">
                  Maoz Tzur Hymn
                </span>
                <div className="grid grid-cols-3 gap-1 p-1 bg-[#F9F6F0] rounded-lg border border-[#E2DBD0]">
                  {(
                    [
                      { id: 'stanza1', label: 'Stanza 1' },
                      { id: 'stanzas1and5', label: '1 & 5' },
                      { id: 'none', label: 'Omit' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setMaozOption(opt.id)}
                      className={`py-1.5 px-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                        maozOption === opt.id
                          ? 'bg-white text-[#1D3B6E] shadow-xs'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 5. Optional Family / Community Dedication */}
            <div className="pt-2 border-t border-[#EFEAE0]">
              <label
                htmlFor="card-dedication"
                className="block text-xs font-medium text-[#57534E] mb-1.5"
              >
                Family or Community Dedication (Optional)
              </label>
              <input
                id="card-dedication"
                type="text"
                maxLength={85}
                value={dedication}
                onChange={(e) => setDedication(e.target.value)}
                placeholder="e.g., With warm wishes from the Cohen Family"
                className="w-full px-3 py-2 text-xs rounded-lg bg-[#F9F6F0] border border-[#D6CEBE] text-[#1C1917] placeholder:text-[#78716C] focus:outline-none focus:border-[#1D3B6E]"
              />
            </div>

            {/* 6. Download & Print Actions */}
            <div className="pt-4 border-t border-[#EFEAE0] space-y-2.5">
              <button
                type="button"
                onClick={handleDownloadPng}
                disabled={isExporting}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#1D3B6E] text-[#F9F6F0] text-xs font-medium hover:bg-[#13284D] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {isExporting ? (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    Generating High-Res Card...
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5" />
                    Download Blessing Card (PNG)
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handlePrintCard}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#F9F6F0] border border-[#D6CEBE] text-xs font-medium text-[#1C1917] hover:bg-[#EFEAE0] transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                Print Card / Save as PDF
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleDownloadHtml}
                  className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-white border border-[#D6CEBE] text-xs font-medium text-[#44403C] hover:bg-[#F9F6F0] transition-colors cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Save HTML
                </button>
                <button
                  type="button"
                  onClick={handleCopyText}
                  className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-white border border-[#D6CEBE] text-xs font-medium text-[#44403C] hover:bg-[#F9F6F0] transition-colors cursor-pointer"
                >
                  {copiedText ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1D3B6E]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Text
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
          <div className="lg:col-span-8">
            <div className="rounded-2xl bg-[#EFEAE0] border border-[#E2DBD0] p-4 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-xs text-[#57534E]">
                <span className="font-medium text-[#1C1917]">
                  Live Card Preview · {nusachConfig.label}
                </span>
                <span>1700px Print-Ready PNG &amp; Vector PDF Print</span>
              </div>
              <CardDocumentPreview options={cardOptions} />
            </div>
          </div>
        </div>
      </div>

      {/* Dedicated Full-Page Print Target for Blessing Card (Only active when printing Blessing Card) */}
      <div className="hidden print-blessing-card">
        <CardDocumentPreview options={cardOptions} />
      </div>
    </>
  );
}
