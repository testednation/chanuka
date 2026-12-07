import React from 'react';

export interface ColoringWorksheetMeta {
  id: string;
  title: string;
  hebrewTitle: string;
  subtitle: string;
  ageNote: string;
  funFact: string;
}

export const COLORING_WORKSHEETS: ColoringWorksheetMeta[] = [
  {
    id: 'rambam-menorah',
    title: 'The Rambam Menorah',
    hebrewTitle: 'מְנוֹרַת הָרַמְבַּ״ם',
    subtitle: 'Straight diagonal branches with 8 lights & center Shamash',
    ageNote: 'All ages',
    funFact:
      'Fun Fact: Maimonides (the Rambam) drew the Temple Menorah with straight diagonal branches reaching upward to the light — the exact shape used in Jewish tradition!',
  },
  {
    id: 'spinning-dreidel',
    title: 'Spinning Dreidel (Sevivon)',
    hebrewTitle: 'סְבִיבוֹן סוֹב סוֹב',
    subtitle: 'Nun, Gimel, Hei, Shin — A Great Miracle Happened There',
    ageNote: 'Ages 4–10',
    funFact:
      'Fun Fact: The four Hebrew letters on a dreidel — נ ג ה ש — stand for "Nes Gadol Haya Sham" (A Great Miracle Happened There)!',
  },
  {
    id: 'pure-oil-jug',
    title: 'Miracle Cruse of Olive Oil',
    hebrewTitle: 'פַּךְ שֶׁמֶן טָהוֹר',
    subtitle: 'The one sealed jug of pure oil that burned for eight days',
    ageNote: 'All ages',
    funFact:
      'Fun Fact: In the Holy Temple, the Maccabees found just one tiny jug of olive oil still sealed by the High Priest — enough for one day, yet it burned for eight!',
  },
  {
    id: 'gelt-tzedakah',
    title: 'Chanukah Gelt & Tzedakah',
    hebrewTitle: 'דְּמֵי חֲנֻכָּה וּצְדָקָה',
    subtitle: 'Shiny Chanukah coins and a family Tzedakah charity box',
    ageNote: 'Ages 4–10',
    funFact:
      'Fun Fact: On Chanukah, especially the 5th night, we give children Chanukah Gelt so they can share coins with the Tzedakah box and spread warmth to others!',
  },
  {
    id: 'latkes-donuts',
    title: 'Latkes & Sufganiyot Feast',
    hebrewTitle: 'לְבִיבוֹת וְסוּפְגָּנִיּוֹת',
    subtitle: 'Crispy potato latkes, jelly donuts, and festive Chanukah treats',
    ageNote: 'Ages 3–9',
    funFact:
      'Fun Fact: Why do we eat crispy latkes and jelly-filled sufganiyot on Chanukah? Both are cooked in oil to remind us of the eight-day olive oil miracle!',
  },
  {
    id: 'window-menorah',
    title: 'Menorah in the Window',
    hebrewTitle: 'פִּרְסוּמֵי נִיסָא',
    subtitle: 'Shining the straight-branch Menorah out into a starry winter night',
    ageNote: 'All ages',
    funFact:
      'Fun Fact: Placing the Menorah by a window or doorway shares its warm glow with everyone walking outside — a special mitzvah called Pirsumei Nisa!',
  },
  {
    id: 'beis-hamikdash',
    title: 'The Holy Temple & Menorah',
    hebrewTitle: 'בֵּית הַמִּקְדָּשׁ',
    subtitle: 'Rededicating the Holy Temple in Jerusalem with the golden Menorah',
    ageNote: 'Ages 5–12',
    funFact:
      'Fun Fact: The word "Chanukah" means "Dedication" — celebrating the joyful day the Maccabees cleaned and rededicated the Holy Temple in Jerusalem!',
  },
  {
    id: 'maccabee-shield',
    title: 'Shield of the Maccabees',
    hebrewTitle: 'מָגֵן הַמַּכַּבִּים',
    subtitle: 'Heroic Star of David shield framed by olive branches of peace',
    ageNote: 'Ages 4–11',
    funFact:
      'Fun Fact: "Maccabee" is a Hebrew acronym for "Mi Kamocha Ba’eilim Hashem" — Who is like You among the mighty, O L-rd!',
  },
  {
    id: 'chanukah-parade',
    title: 'Menorah Car Parade',
    hebrewTitle: 'מִצְעַד הַמְּנוֹרוֹת',
    subtitle: 'A joyful Chanukah car carrying a glowing Rambam Menorah on its roof',
    ageNote: 'Ages 3–10',
    funFact:
      'Fun Fact: Every Chanukah, Chabad communities around the world hold Menorah Car Parades so everyone on the street can see the bright Chanukah lights!',
  },
  {
    id: 'olive-tree-press',
    title: 'Olive Tree & Oil Press',
    hebrewTitle: 'עֵץ זַיִת וּבֵית הַבַּד',
    subtitle: 'Harvesting fresh olives to press pure oil for the Chanukah Menorah',
    ageNote: 'Ages 4–10',
    funFact:
      'Fun Fact: Only the very first drops pressed gently from ripe olives were pure enough to light the golden Menorah inside the Holy Temple!',
  },
];

interface ArtworkProps {
  worksheetId: string;
  regionColors: Record<string, string>;
  interactive?: boolean;
  forceBlank?: boolean;
  onFillRegion?: (regionId: string) => void;
  svgRef?: React.RefObject<SVGSVGElement | null>;
  className?: string;
}

export function ColoringWorksheetArtwork({
  worksheetId,
  regionColors,
  interactive = true,
  forceBlank = false,
  onFillRegion,
  svgRef,
  className = 'w-full h-auto block',
}: ArtworkProps) {
  const getFill = (regionId: string) => {
    if (forceBlank) return '#FFFFFF';
    return regionColors[regionId] || '#FFFFFF';
  };

  const regionProps = (regionId: string) => ({
    fill: getFill(regionId),
    stroke: '#1A1714',
    strokeWidth: 3.2,
    strokeLinejoin: 'round' as const,
    strokeLinecap: 'round' as const,
    className: interactive
      ? 'cursor-pointer transition-opacity hover:opacity-85'
      : undefined,
    onClick: interactive
      ? (e: React.MouseEvent) => {
          e.stopPropagation();
          onFillRegion?.(regionId);
        }
      : undefined,
  });

  const starPath = (cx: number, cy: number, outerR: number, innerR: number) => {
    const pts: string[] = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const angle = (Math.PI / 5) * i - Math.PI / 2;
      pts.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`);
    }
    return `M ${pts.join(' L ')} Z`;
  };

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 800 620"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={`Coloring worksheet: ${worksheetId}`}
    >
      {/* Crisp white background paper */}
      <rect
        x="0"
        y="0"
        width="800"
        height="620"
        fill={forceBlank ? '#FFFFFF' : regionColors['bg'] || '#FFFFFF'}
        onClick={interactive ? () => onFillRegion?.('bg') : undefined}
        className={interactive ? 'cursor-pointer' : undefined}
      />

      {/* Decorative Double Coloring-Book Frame */}
      <rect
        x="18"
        y="18"
        width="764"
        height="584"
        rx="14"
        fill="none"
        stroke="#1A1714"
        strokeWidth="3.5"
      />
      <rect
        x="28"
        y="28"
        width="744"
        height="564"
        rx="9"
        fill="none"
        stroke="#1A1714"
        strokeWidth="1.5"
        strokeDasharray="8 6"
      />

      {/* ============================================================ */}
      {/* 1. THE RAMBAM CHANUKAH MENORAH (Authentic Straight Branches) */}
      {/* ============================================================ */}
      {worksheetId === 'rambam-menorah' && (
        <g>
          {/* Decorative corner stars */}
          <path d={starPath(96, 86, 26, 11)} {...regionProps('star-tl')} />
          <path d={starPath(704, 86, 26, 11)} {...regionProps('star-tr')} />
          <path d={starPath(158, 128, 16, 7)} {...regionProps('star-ml')} />
          <path d={starPath(642, 128, 16, 7)} {...regionProps('star-mr')} />

          {/* Straight Diagonal Rambam Branches (drawn as thick closed fillable polygons!) */}
          {[
            { id: 'b-left-4', cx: 108, jy: 462 },
            { id: 'b-left-3', cx: 181, jy: 422 },
            { id: 'b-left-2', cx: 254, jy: 382 },
            { id: 'b-left-1', cx: 327, jy: 342 },
            { id: 'b-right-1', cx: 473, jy: 342 },
            { id: 'b-right-2', cx: 546, jy: 382 },
            { id: 'b-right-3', cx: 619, jy: 422 },
            { id: 'b-right-4', cx: 692, jy: 462 },
          ].map((b) => {
            const topY = 266;
            const stemX = 400;
            const dx = b.cx - stemX;
            const dy = topY - b.jy;
            const len = Math.hypot(dx, dy);
            const nx = (-dy / len) * 9.5;
            const ny = (dx / len) * 9.5;
            const p1 = `${(stemX + nx).toFixed(1)},${(b.jy + ny).toFixed(1)}`;
            const p2 = `${(b.cx + nx).toFixed(1)},${(topY + ny).toFixed(1)}`;
            const p3 = `${(b.cx - nx).toFixed(1)},${(topY - ny).toFixed(1)}`;
            const p4 = `${(stemX - nx).toFixed(1)},${(b.jy - ny).toFixed(1)}`;
            const midX = (stemX + b.cx) / 2;
            const midY = (b.jy + topY) / 2;
            return (
              <g key={b.id}>
                <polygon points={`${p1} ${p2} ${p3} ${p4}`} {...regionProps(b.id)} />
                {/* Rambam decorative knob (kaftor) on each branch */}
                <circle cx={midX} cy={midY} r="12" {...regionProps(`${b.id}-knob`)} />
                {/* Candle Cup */}
                <polygon
                  points={`${b.cx - 22},${topY - 12} ${b.cx + 22},${topY - 12} ${b.cx + 15},${topY + 10} ${b.cx - 15},${topY + 10}`}
                  {...regionProps(`${b.id}-cup`)}
                />
                {/* Candle Body */}
                <rect
                  x={b.cx - 10}
                  y={topY - 88}
                  width="20"
                  height="76"
                  rx="3"
                  {...regionProps(`${b.id}-candle`)}
                />
                {/* Candle Flame */}
                <path
                  d={`M ${b.cx} ${topY - 142} C ${b.cx + 16} ${topY - 118}, ${b.cx + 14} ${topY - 94}, ${b.cx} ${topY - 92} C ${b.cx - 14} ${topY - 94}, ${b.cx - 16} ${topY - 118}, ${b.cx} ${topY - 142} Z`}
                  {...regionProps(`${b.id}-flame`)}
                />
              </g>
            );
          })}

          {/* Central Vertical Stem */}
          <rect x="387" y="218" width="26" height="278" {...regionProps('center-stem')} />

          {/* Decorative Center Knobs & Blossoms */}
          {[290, 342, 382, 422, 462].map((cy, idx) => (
            <ellipse
              key={cy}
              cx="400"
              cy={cy}
              rx="22"
              ry="12"
              {...regionProps(`stem-knob-${idx}`)}
            />
          ))}

          {/* Elevated Center Shamash Cup, Candle & Flame */}
          <polygon
            points="374,204 426,204 418,228 382,228"
            {...regionProps('shamash-cup')}
          />
          <rect x="389" y="120" width="22" height="84" rx="3" {...regionProps('shamash-candle')} />
          <path
            d="M 400 60 C 419 88, 417 114, 400 116 C 383 114, 381 88, 400 60 Z"
            {...regionProps('shamash-flame')}
          />

          {/* Three-Tiered Rambam Base */}
          <polygon points="342,486 458,486 442,508 358,508" {...regionProps('base-top')} />
          <polygon points="312,508 488,508 470,534 330,534" {...regionProps('base-mid')} />
          <polygon points="274,534 526,534 542,560 258,560" {...regionProps('base-bottom')} />

          {/* Clean Outline Title Banner for Kids to Color */}
          <text
            x="400"
            y="584"
            textAnchor="middle"
            fontFamily="Fraunces, Georgia, serif"
            fontSize="24"
            fontWeight="700"
            letterSpacing="3"
            fill="#1A1714"
          >
            RAMBAM MENORAH · חֲנֻכָּה שָׂמֵחַ
          </text>
        </g>
      )}

      {/* ============================================================ */}
      {/* 2. SPINNING DREIDEL (SEVIVON)                                */}
      {/* ============================================================ */}
      {worksheetId === 'spinning-dreidel' && (
        <g>
          {/* Swirling playful spin motion lines */}
          <path
            d="M 185 455 C 125 480, 145 535, 400 540 C 655 535, 675 480, 615 455"
            fill="none"
            stroke="#1A1714"
            strokeWidth="3"
            strokeDasharray="10 8"
          />
          <path
            d="M 240 482 C 210 502, 260 520, 400 522 C 540 520, 590 502, 560 482"
            fill="none"
            stroke="#1A1714"
            strokeWidth="2.5"
          />

          {/* Large Centered Dreidel */}
          <g transform="rotate(-7 400 310)">
            {/* Handle */}
            <rect x="378" y="76" width="44" height="94" rx="14" {...regionProps('dreidel-handle')} />
            <ellipse cx="400" cy="84" rx="22" ry="10" {...regionProps('dreidel-handle-top')} />
            {/* Sloped Shoulders / Top Facets */}
            <polygon points="275,194 400,154 400,218 275,218" {...regionProps('dreidel-roof-left')} />
            <polygon points="525,194 400,154 400,218 525,218" {...regionProps('dreidel-roof-right')} />
            {/* Main Left & Right Body Panels */}
            <polygon points="275,218 400,218 400,398 275,382" {...regionProps('dreidel-panel-left')} />
            <polygon points="400,218 525,218 525,382 400,398" {...regionProps('dreidel-panel-right')} />
            {/* Bottom Tapered Point */}
            <polygon points="275,382 400,398 400,492" {...regionProps('dreidel-tip-left')} />
            <polygon points="525,382 400,398 400,492" {...regionProps('dreidel-tip-right')} />

            {/* Decorative Inner Frames on Dreidel Faces */}
            <polygon points="292,235 384,235 384,378 292,366" {...regionProps('dreidel-frame-left')} />
            <polygon points="416,235 508,235 508,366 416,378" {...regionProps('dreidel-frame-right')} />

            {/* Bold Outline Hebrew Letters on the two visible faces: Nun (נ) and Gimel (ג) */}
            <text
              x="338"
              y="335"
              textAnchor="middle"
              fontFamily="Frank Ruhl Libre, Georgia, serif"
              fontSize="106"
              fontWeight="700"
              {...regionProps('letter-nun')}
            >
              נ
            </text>
            <text
              x="462"
              y="335"
              textAnchor="middle"
              fontFamily="Frank Ruhl Libre, Georgia, serif"
              fontSize="106"
              fontWeight="700"
              {...regionProps('letter-gimel')}
            >
              ג
            </text>
          </g>

          {/* Side Medallions showing the other two letters: Hei (ה) & Shin (ש) */}
          <g>
            <circle cx="135" cy="215" r="56" {...regionProps('medallion-hei')} />
            <circle cx="135" cy="215" r="46" {...regionProps('medallion-hei-inner')} />
            <text
              x="135"
              y="240"
              textAnchor="middle"
              fontFamily="Frank Ruhl Libre, Georgia, serif"
              fontSize="68"
              fontWeight="700"
              {...regionProps('letter-hei')}
            >
              ה
            </text>
            <text x="135" y="294" textAnchor="middle" fontSize="15" fontWeight="700" fill="#1A1714">
              HEI · Half
            </text>

            <circle cx="665" cy="215" r="56" {...regionProps('medallion-shin')} />
            <circle cx="665" cy="215" r="46" {...regionProps('medallion-shin-inner')} />
            <text
              x="665"
              y="240"
              textAnchor="middle"
              fontFamily="Frank Ruhl Libre, Georgia, serif"
              fontSize="68"
              fontWeight="700"
              {...regionProps('letter-shin')}
            >
              ש
            </text>
            <text x="665" y="294" textAnchor="middle" fontSize="15" fontWeight="700" fill="#1A1714">
              SHIN · Put In
            </text>
          </g>

          {/* Festive Stars */}
          <path d={starPath(122, 102, 26, 11)} {...regionProps('dr-star-1')} />
          <path d={starPath(678, 102, 26, 11)} {...regionProps('dr-star-2')} />
          <path d={starPath(146, 392, 22, 9)} {...regionProps('dr-star-3')} />
          <path d={starPath(654, 392, 22, 9)} {...regionProps('dr-star-4')} />

          <text
            x="400"
            y="578"
            textAnchor="middle"
            fontFamily="Fraunces, Georgia, serif"
            fontSize="23"
            fontWeight="700"
            letterSpacing="2"
            fill="#1A1714"
          >
            NES GADOL HAYA SHAM · נֵס גָּדוֹל הָיָה שָׁם
          </text>
        </g>
      )}

      {/* ============================================================ */}
      {/* 3. THE MIRACLE CRUSE OF PURE OLIVE OIL                       */}
      {/* ============================================================ */}
      {worksheetId === 'pure-oil-jug' && (
        <g>
          {/* 8 Glowing Oil Droplets in an Arc Above the Jug */}
          {[
            { cx: 150, cy: 178 },
            { cx: 215, cy: 126 },
            { cx: 290, cy: 92 },
            { cx: 365, cy: 76 },
            { cx: 435, cy: 76 },
            { cx: 510, cy: 92 },
            { cx: 585, cy: 126 },
            { cx: 650, cy: 178 },
          ].map((drop, i) => (
            <path
              key={i}
              d={`M ${drop.cx} ${drop.cy - 28} C ${drop.cx + 19} ${drop.cy - 2}, ${drop.cx + 18} ${drop.cy + 20}, ${drop.cx} ${drop.cy + 22} C ${drop.cx - 18} ${drop.cy + 20}, ${drop.cx - 19} ${drop.cy - 2}, ${drop.cx} ${drop.cy - 28} Z`}
              {...regionProps(`oil-drop-${i}`)}
            />
          ))}

          {/* Left & Right Jug Handles */}
          <path
            d="M 342 222 C 254 222, 240 315, 294 358 L 306 340 C 266 308, 278 244, 342 244 Z"
            {...regionProps('jug-handle-left')}
          />
          <path
            d="M 458 222 C 546 222, 560 315, 506 358 L 494 340 C 534 308, 522 244, 458 244 Z"
            {...regionProps('jug-handle-right')}
          />

          {/* Jug Stopper / Cork */}
          <path
            d="M 366 156 L 434 156 L 424 196 L 376 196 Z"
            {...regionProps('jug-stopper')}
          />
          {/* Jug Rim & Neck */}
          <rect x="348" y="194" width="104" height="22" rx="10" {...regionProps('jug-rim')} />
          <path
            d="M 362 216 L 438 216 L 454 268 L 346 268 Z"
            {...regionProps('jug-neck')}
          />

          {/* Main Rounded Jug Body */}
          <path
            d="M 346 268 C 272 308, 268 442, 336 492 L 464 492 C 532 442, 528 308, 454 268 Z"
            {...regionProps('jug-body')}
          />

          {/* Decorative Horizontal Bands on Jug */}
          <path
            d="M 310 310 Q 400 326 490 310 L 496 334 Q 400 350 304 334 Z"
            {...regionProps('jug-band-top')}
          />
          <path
            d="M 304 440 Q 400 456 496 440 L 482 464 Q 400 478 318 464 Z"
            {...regionProps('jug-band-bottom')}
          />

          {/* High Priest's Official Seal Medallion in Center */}
          <circle cx="400" cy="388" r="46" {...regionProps('jug-seal-outer')} />
          <circle cx="400" cy="388" r="35" {...regionProps('jug-seal-inner')} />
          <path d={starPath(400, 388, 22, 10)} {...regionProps('jug-seal-star')} />

          {/* Jug Foot / Pedestal */}
          <polygon points="336,492 464,492 478,522 322,522" {...regionProps('jug-base')} />

          {/* Graceful Olive Branches Left & Right */}
          <path
            d="M 118 468 Q 210 492 318 504"
            fill="none"
            stroke="#1A1714"
            strokeWidth="4"
          />
          {[
            { cx: 148, cy: 454, rot: -32 },
            { cx: 196, cy: 468, rot: -22 },
            { cx: 248, cy: 480, rot: -16 },
            { cx: 172, cy: 504, rot: 25 },
            { cx: 226, cy: 514, rot: 20 },
          ].map((leaf, i) => (
            <ellipse
              key={`ol-l-${i}`}
              cx={leaf.cx}
              cy={leaf.cy}
              rx="26"
              ry="11"
              transform={`rotate(${leaf.rot} ${leaf.cx} ${leaf.cy})`}
              {...regionProps(`olive-leaf-l-${i}`)}
            />
          ))}
          <circle cx="274" cy="466" r="13" {...regionProps('olive-fruit-l1')} />
          <circle cx="294" cy="518" r="13" {...regionProps('olive-fruit-l2')} />

          <path
            d="M 682 468 Q 590 492 482 504"
            fill="none"
            stroke="#1A1714"
            strokeWidth="4"
          />
          {[
            { cx: 652, cy: 454, rot: 32 },
            { cx: 604, cy: 468, rot: 22 },
            { cx: 552, cy: 480, rot: 16 },
            { cx: 628, cy: 504, rot: -25 },
            { cx: 574, cy: 514, rot: -20 },
          ].map((leaf, i) => (
            <ellipse
              key={`ol-r-${i}`}
              cx={leaf.cx}
              cy={leaf.cy}
              rx="26"
              ry="11"
              transform={`rotate(${leaf.rot} ${leaf.cx} ${leaf.cy})`}
              {...regionProps(`olive-leaf-r-${i}`)}
            />
          ))}
          <circle cx="526" cy="466" r="13" {...regionProps('olive-fruit-r1')} />
          <circle cx="506" cy="518" r="13" {...regionProps('olive-fruit-r2')} />

          <text
            x="400"
            y="578"
            textAnchor="middle"
            fontFamily="Fraunces, Georgia, serif"
            fontSize="23"
            fontWeight="700"
            letterSpacing="2"
            fill="#1A1714"
          >
            PURE OLIVE OIL · פַּךְ שֶׁמֶן טָהוֹר
          </text>
        </g>
      )}

      {/* ============================================================ */}
      {/* 4. CHANUKAH GELT & TZEDAKAH BOX                              */}
      {/* ============================================================ */}
      {worksheetId === 'gelt-tzedakah' && (
        <g>
          {/* Floating Gelt Coin Dropping into Tzedakah Box */}
          <circle cx="305" cy="116" r="36" {...regionProps('drop-coin-outer')} />
          <circle cx="305" cy="116" r="27" {...regionProps('drop-coin-inner')} />
          <path d={starPath(305, 116, 15, 7)} {...regionProps('drop-coin-star')} />
          <line x1="305" y1="162" x2="305" y2="196" stroke="#1A1714" strokeWidth="3" strokeDasharray="5 5" />

          {/* Tzedakah Box (Pushka) */}
          {/* Top Lid */}
          <path
            d="M 176 218 L 434 218 L 414 188 L 196 188 Z"
            {...regionProps('box-lid')}
          />
          {/* Coin Slot */}
          <rect x="268" y="198" width="74" height="10" rx="5" fill="#1A1714" />
          {/* Main Box Front */}
          <rect x="184" y="218" width="242" height="292" rx="10" {...regionProps('box-body')} />
          {/* Decorative Inner Label Plaque */}
          <rect x="208" y="252" width="194" height="142" rx="8" {...regionProps('box-plaque')} />
          <text
            x="305"
            y="314"
            textAnchor="middle"
            fontFamily="Frank Ruhl Libre, Georgia, serif"
            fontSize="48"
            fontWeight="700"
            fill="#1A1714"
          >
            צְדָקָה
          </text>
          <text
            x="305"
            y="362"
            textAnchor="middle"
            fontFamily="Fraunces, Georgia, serif"
            fontSize="24"
            fontWeight="700"
            letterSpacing="2"
            fill="#1A1714"
          >
            TZEDAKAH
          </text>
          {/* Heart Motif Beneath Plaque */}
          <path
            d="M 305 478 C 282 458, 256 440, 266 420 C 274 406, 294 410, 305 426 C 316 410, 336 406, 344 420 C 354 440, 328 458, 305 478 Z"
            {...regionProps('box-heart')}
          />

          {/* Stacks of Chanukah Gelt Coins on the Right */}
          {/* Stack 1 (Tall stack) */}
          {[490, 466, 442, 418, 394].map((cy, idx) => (
            <g key={`st1-${idx}`}>
              <rect x="478" y={cy - 12} width="106" height="24" rx="4" {...regionProps(`stack1-c${idx}`)} />
              <ellipse cx="531" cy={cy - 12} rx="53" ry="14" {...regionProps(`stack1-t${idx}`)} />
            </g>
          ))}

          {/* Stack 2 (Medium stack) */}
          {[492, 468, 444].map((cy, idx) => (
            <g key={`st2-${idx}`}>
              <rect x="596" y={cy - 12} width="106" height="24" rx="4" {...regionProps(`stack2-c${idx}`)} />
              <ellipse cx="649" cy={cy - 12} rx="53" ry="14" {...regionProps(`stack2-t${idx}`)} />
            </g>
          ))}

          {/* Large Featured Gelt Coin Standing Upright */}
          <circle cx="595" cy="248" r="82" {...regionProps('big-coin-outer')} />
          <circle cx="595" cy="248" r="68" {...regionProps('big-coin-inner')} />
          {/* Mini Straight Rambam Menorah Emblem Inside Coin */}
          <g stroke="#1A1714" strokeWidth="3.5" strokeLinecap="round" fill="none">
            <line x1="595" y1="204" x2="595" y2="288" />
            <line x1="572" y1="288" x2="618" y2="288" />
            <line x1="595" y1="274" x2="554" y2="232" />
            <line x1="595" y1="274" x2="636" y2="232" />
            <line x1="595" y1="258" x2="568" y2="232" />
            <line x1="595" y1="258" x2="622" y2="232" />
            <line x1="595" y1="242" x2="582" y2="232" />
            <line x1="595" y1="242" x2="608" y2="232" />
          </g>

          {/* Sparkle Stars */}
          <path d={starPath(112, 134, 24, 10)} {...regionProps('gelt-star-1')} />
          <path d={starPath(468, 128, 20, 8)} {...regionProps('gelt-star-2')} />
          <path d={starPath(706, 124, 24, 10)} {...regionProps('gelt-star-3')} />

          <text
            x="400"
            y="574"
            textAnchor="middle"
            fontFamily="Fraunces, Georgia, serif"
            fontSize="23"
            fontWeight="700"
            letterSpacing="2"
            fill="#1A1714"
          >
            CHANUKAH GELT & TZEDAKAH · צְדָקָה
          </text>
        </g>
      )}

      {/* ============================================================ */}
      {/* 5. LATKES & SUFGANIYOT FEAST                                 */}
      {/* ============================================================ */}
      {worksheetId === 'latkes-donuts' && (
        <g>
          {/* Festive Chanukah Bunting Flags Across the Top */}
          <path d="M 40 62 Q 400 116 760 62" fill="none" stroke="#1A1714" strokeWidth="3" />
          {[
            [95, 70, 155, 77, 120, 134],
            [185, 80, 245, 85, 212, 144],
            [275, 87, 335, 90, 304, 149],
            [370, 91, 430, 91, 400, 152],
            [465, 90, 525, 87, 496, 149],
            [555, 85, 615, 80, 588, 144],
            [645, 77, 705, 70, 680, 134],
          ].map((pts, i) => (
            <polygon
              key={`flag-${i}`}
              points={`${pts[0]},${pts[1]} ${pts[2]},${pts[3]} ${pts[4]},${pts[5]}`}
              {...regionProps(`bunting-flag-${i}`)}
            />
          ))}

          {/* Left Platter: Crispy Potato Latkes */}
          <ellipse cx="235" cy="456" rx="164" ry="56" {...regionProps('latke-plate-outer')} />
          <ellipse cx="235" cy="452" rx="134" ry="40" {...regionProps('latke-plate-inner')} />

          {/* 3 Crispy Wavy Latkes */}
          <path
            d="M 134 434 C 122 414, 150 388, 186 392 C 218 386, 250 404, 244 430 C 248 454, 212 468, 180 462 C 148 466, 128 450, 134 434 Z"
            {...regionProps('latke-1')}
          />
          <path
            d="M 224 442 C 218 416, 248 394, 286 398 C 324 394, 348 416, 338 442 C 344 466, 310 480, 276 474 C 242 478, 218 462, 224 442 Z"
            {...regionProps('latke-2')}
          />
          <path
            d="M 176 392 C 166 368, 198 342, 238 348 C 274 342, 304 364, 294 390 C 300 416, 266 430, 230 424 C 194 428, 170 412, 176 392 Z"
            {...regionProps('latke-3')}
          />
          {/* Crisp texture lines on latkes */}
          <path d="M 198 384 Q 214 378 228 386 M 242 378 Q 258 372 272 380 M 214 402 Q 236 398 256 404" fill="none" stroke="#1A1714" strokeWidth="2.2" />
          <path d="M 156 426 Q 176 420 192 428 M 176 444 Q 196 440 212 446" fill="none" stroke="#1A1714" strokeWidth="2.2" />
          <path d="M 254 436 Q 274 430 292 438 M 272 454 Q 294 450 310 456" fill="none" stroke="#1A1714" strokeWidth="2.2" />

          {/* Cozy Applesauce Bowl Above Latkes */}
          <path d="M 122 252 Q 198 278 274 252 C 266 312, 236 326, 198 326 C 160 326, 130 312, 122 252 Z" {...regionProps('sauce-bowl')} />
          <ellipse cx="198" cy="252" rx="76" ry="20" {...regionProps('sauce-fill')} />
          {/* Wooden Spoon */}
          <path d="M 244 250 L 304 196 C 312 188, 322 198, 314 206 L 260 256 Z" {...regionProps('sauce-spoon')} />

          {/* Right Platter: Jelly Sufganiyot (Donuts) */}
          <ellipse cx="566" cy="456" rx="164" ry="56" {...regionProps('donut-plate-outer')} />
          <ellipse cx="566" cy="452" rx="134" ry="40" {...regionProps('donut-plate-inner')} />

          {/* Back Left Donut */}
          <ellipse cx="508" cy="422" rx="68" ry="42" {...regionProps('donut-1-body')} />
          <path d="M 444 414 Q 508 432 572 414" fill="none" stroke="#1A1714" strokeWidth="2.5" strokeDasharray="6 5" />
          <path
            d="M 484 390 C 492 372, 524 372, 532 390 C 524 402, 492 402, 484 390 Z"
            {...regionProps('donut-1-jam')}
          />

          {/* Back Right Donut */}
          <ellipse cx="624" cy="422" rx="68" ry="42" {...regionProps('donut-2-body')} />
          <path d="M 560 414 Q 624 432 688 414" fill="none" stroke="#1A1714" strokeWidth="2.5" strokeDasharray="6 5" />
          <path
            d="M 600 390 C 608 372, 640 372, 648 390 C 640 402, 608 402, 600 390 Z"
            {...regionProps('donut-2-jam')}
          />

          {/* Top Hero Sufganiyah */}
          <ellipse cx="566" cy="340" rx="74" ry="46" {...regionProps('donut-3-body')} />
          <path
            d="M 498 332 C 514 348, 538 336, 566 346 C 594 336, 618 348, 634 332 C 626 306, 600 294, 566 294 C 532 294, 506 306, 498 332 Z"
            {...regionProps('donut-3-icing')}
          />
          <path
            d="M 544 298 C 550 278, 582 278, 588 298 C 584 314, 548 314, 544 298 Z"
            {...regionProps('donut-3-jam')}
          />

          <text
            x="400"
            y="574"
            textAnchor="middle"
            fontFamily="Fraunces, Georgia, serif"
            fontSize="23"
            fontWeight="700"
            letterSpacing="2"
            fill="#1A1714"
          >
            LATKES & SUFGANIYOT · חַג אוּרִים שָׂמֵחַ
          </text>
        </g>
      )}

      {/* ============================================================ */}
      {/* 6. MENORAH IN THE WINTER WINDOW                              */}
      {/* ============================================================ */}
      {worksheetId === 'window-menorah' && (
        <g>
          {/* Outer Window Frame */}
          <rect x="94" y="60" width="612" height="444" rx="14" {...regionProps('win-frame-outer')} />
          {/* Night Sky Glass Pane */}
          <rect x="122" y="88" width="556" height="388" rx="6" {...regionProps('win-sky')} />

          {/* Crescent Moon & Stars Outside */}
          <path
            d="M 218 124 A 40 40 0 1 0 256 184 A 30 30 0 1 1 218 124 Z"
            {...regionProps('win-moon')}
          />
          <path d={starPath(328, 134, 18, 8)} {...regionProps('win-star-1')} />
          <path d={starPath(488, 126, 20, 9)} {...regionProps('win-star-2')} />
          <path d={starPath(596, 154, 22, 10)} {...regionProps('win-star-3')} />
          <path d={starPath(168, 226, 15, 7)} {...regionProps('win-star-4')} />

          {/* Snowy Winter Village Rooftops in Background */}
          <polygon points="122,476 122,384 186,336 250,384 250,476" {...regionProps('house-1')} />
          <polygon points="554,476 554,376 618,328 678,376 678,476" {...regionProps('house-2')} />
          {/* Tiny Cozy House Windows */}
          <rect x="166" y="402" width="38" height="38" {...regionProps('house-1-win')} />
          <rect x="598" y="394" width="38" height="38" {...regionProps('house-2-win')} />

          {/* Window Curtain Drapes Left & Right */}
          <path
            d="M 94 60 L 172 60 C 166 176, 148 258, 126 320 L 126 504 L 94 504 Z"
            {...regionProps('curtain-left')}
          />
          <path
            d="M 706 60 L 628 60 C 634 176, 652 258, 674 320 L 674 504 L 706 504 Z"
            {...regionProps('curtain-right')}
          />

          {/* Straight-Branch Rambam Menorah Standing on the Windowsill */}
          {[
            { id: 'wm-b1', cx: 256, jy: 416 },
            { id: 'wm-b2', cx: 292, jy: 396 },
            { id: 'wm-b3', cx: 328, jy: 376 },
            { id: 'wm-b4', cx: 364, jy: 356 },
            { id: 'wm-b5', cx: 436, jy: 356 },
            { id: 'wm-b6', cx: 472, jy: 376 },
            { id: 'wm-b7', cx: 508, jy: 396 },
            { id: 'wm-b8', cx: 544, jy: 416 },
          ].map((b) => {
            const topY = 304;
            const sx = 400;
            const dx = b.cx - sx;
            const dy = topY - b.jy;
            const len = Math.hypot(dx, dy);
            const nx = (-dy / len) * 5.5;
            const ny = (dx / len) * 5.5;
            return (
              <g key={b.id}>
                <polygon
                  points={`${(sx + nx).toFixed(1)},${(b.jy + ny).toFixed(1)} ${(b.cx + nx).toFixed(1)},${(topY + ny).toFixed(1)} ${(b.cx - nx).toFixed(1)},${(topY - ny).toFixed(1)} ${(sx - nx).toFixed(1)},${(b.jy - ny).toFixed(1)}`}
                  {...regionProps(b.id)}
                />
                <rect x={b.cx - 11} y={topY - 8} width="22" height="12" rx="2" {...regionProps(`${b.id}-cup`)} />
                <rect x={b.cx - 6} y={topY - 56} width="12" height="48" rx="2" {...regionProps(`${b.id}-c`)} />
                <path
                  d={`M ${b.cx} ${topY - 92} C ${b.cx + 11} ${topY - 76}, ${b.cx + 10} ${topY - 58}, ${b.cx} ${topY - 58} C ${b.cx - 10} ${topY - 58}, ${b.cx - 11} ${topY - 76}, ${b.cx} ${topY - 92} Z`}
                  {...regionProps(`${b.id}-f`)}
                />
              </g>
            );
          })}

          {/* Window Menorah Stem, Shamash & Base */}
          <rect x="392" y="274" width="16" height="180" {...regionProps('wm-stem')} />
          <rect x="387" y="264" width="26" height="14" rx="2" {...regionProps('wm-shamash-cup')} />
          <rect x="393" y="210" width="14" height="54" rx="2" {...regionProps('wm-shamash-c')} />
          <path
            d="M 400 172 C 412 190, 411 208, 400 208 C 389 208, 388 190, 400 172 Z"
            {...regionProps('wm-shamash-f')}
          />
          <polygon points="342,452 458,452 474,476 326,476" {...regionProps('wm-base')} />

          {/* Wide Windowsill */}
          <rect x="74" y="476" width="652" height="34" rx="6" {...regionProps('win-sill')} />

          <text
            x="400"
            y="568"
            textAnchor="middle"
            fontFamily="Fraunces, Georgia, serif"
            fontSize="23"
            fontWeight="700"
            letterSpacing="2"
            fill="#1A1714"
          >
            MENORAH IN THE WINDOW · פִּרְסוּמֵי נִיסָא
          </text>
        </g>
      )}

      {/* ============================================================ */}
      {/* 7. THE HOLY TEMPLE (BEIS HAMIKDASH) & GOLDEN MENORAH         */}
      {/* ============================================================ */}
      {worksheetId === 'beis-hamikdash' && (
        <g>
          {/* Radiant Sky Rays & Clouds */}
          <path d={starPath(122, 108, 24, 10)} {...regionProps('bm-star-1')} />
          <path d={starPath(678, 108, 24, 10)} {...regionProps('bm-star-2')} />
          <path
            d="M 150 156 C 144 134, 174 122, 192 136 C 204 120, 236 126, 238 148 C 254 150, 254 176, 234 176 L 154 176 C 136 176, 134 156, 150 156 Z"
            {...regionProps('bm-cloud-l')}
          />
          <path
            d="M 562 156 C 556 134, 586 122, 604 136 C 616 120, 648 126, 650 148 C 666 150, 666 176, 646 176 L 566 176 C 548 176, 546 156, 562 156 Z"
            {...regionProps('bm-cloud-r')}
          />

          {/* Upper Sanctuary Crown & Roof Parapet */}
          <rect x="218" y="120" width="364" height="44" rx="4" {...regionProps('bm-crown')} />
          {[234, 274, 314, 354, 394, 434, 474, 514, 554].map((x, i) => (
            <rect key={`merlon-${i}`} x={x} y="96" width="22" height="24" rx="2" {...regionProps(`bm-merlon-${i}`)} />
          ))}

          {/* Left & Right Temple Wing Walls */}
          <rect x="112" y="216" width="120" height="258" {...regionProps('bm-wing-l')} />
          <rect x="568" y="216" width="120" height="258" {...regionProps('bm-wing-r')} />
          {/* Wing Windows */}
          <path d="M 148 310 L 148 268 A 24 24 0 0 1 196 268 L 196 310 Z" {...regionProps('bm-win-l')} />
          <path d="M 604 310 L 604 268 A 24 24 0 0 1 652 268 L 652 310 Z" {...regionProps('bm-win-r')} />

          {/* Main Sanctuary Facade */}
          <rect x="232" y="164" width="336" height="310" {...regionProps('bm-facade')} />

          {/* Grand Left & Right Pillars */}
          <rect x="252" y="190" width="34" height="284" {...regionProps('bm-pillar-l')} />
          <rect x="244" y="182" width="50" height="16" rx="3" {...regionProps('bm-cap-l')} />
          <rect x="514" y="190" width="34" height="284" {...regionProps('bm-pillar-r')} />
          <rect x="506" y="182" width="50" height="16" rx="3" {...regionProps('bm-cap-r')} />

          {/* Tall Sanctuary Entrance Archway */}
          <path
            d="M 308 474 L 308 272 A 92 92 0 0 1 492 272 L 492 474 Z"
            {...regionProps('bm-arch-inner')}
          />

          {/* 7-Branch Golden Temple Rambam Menorah Shining Inside the Arch */}
          {[
            { id: 'tm-l3', cx: 334, jy: 410 },
            { id: 'tm-l2', cx: 356, jy: 394 },
            { id: 'tm-l1', cx: 378, jy: 378 },
            { id: 'tm-r1', cx: 422, jy: 378 },
            { id: 'tm-r2', cx: 444, jy: 394 },
            { id: 'tm-r3', cx: 466, jy: 410 },
          ].map((b) => (
            <g key={b.id}>
              <line x1="400" y1={b.jy} x2={b.cx} y2="336" stroke="#1A1714" strokeWidth="6" strokeLinecap="round" />
              <rect x={b.cx - 8} y="326" width="16" height="12" rx="2" {...regionProps(`${b.id}-cup`)} />
              <path
                d={`M ${b.cx} 296 C ${b.cx + 9} 308, ${b.cx + 8} 324, ${b.cx} 324 C ${b.cx - 8} 324, ${b.cx - 9} 308, ${b.cx} 296 Z`}
                {...regionProps(`${b.id}-flame`)}
              />
            </g>
          ))}
          {/* Center Branch of 7-Branch Temple Menorah */}
          <rect x="394" y="336" width="12" height="106" {...regionProps('tm-stem')} />
          <rect x="392" y="326" width="16" height="12" rx="2" {...regionProps('tm-center-cup')} />
          <path
            d="M 400 296 C 409 308, 408 324, 400 324 C 392 324, 391 308, 400 296 Z"
            {...regionProps('tm-center-flame')}
          />
          <polygon points="366,442 434,442 446,466 354,466" {...regionProps('tm-base')} />

          {/* Grand Temple Steps */}
          <rect x="176" y="474" width="448" height="22" {...regionProps('bm-step-1')} />
          <rect x="144" y="496" width="512" height="22" {...regionProps('bm-step-2')} />
          <rect x="112" y="518" width="576" height="24" {...regionProps('bm-step-3')} />

          <text
            x="400"
            y="578"
            textAnchor="middle"
            fontFamily="Fraunces, Georgia, serif"
            fontSize="23"
            fontWeight="700"
            letterSpacing="2"
            fill="#1A1714"
          >
            THE HOLY TEMPLE · בֵּית הַמִּקְדָּשׁ
          </text>
        </g>
      )}

      {/* ============================================================ */}
      {/* 8. SHIELD OF THE MACCABEES                                   */}
      {/* ============================================================ */}
      {worksheetId === 'maccabee-shield' && (
        <g>
          {/* Decorative Corner Stars */}
          <path d={starPath(112, 108, 24, 10)} {...regionProps('ms-star-1')} />
          <path d={starPath(688, 108, 24, 10)} {...regionProps('ms-star-2')} />
          <path d={starPath(136, 470, 20, 9)} {...regionProps('ms-star-3')} />
          <path d={starPath(664, 470, 20, 9)} {...regionProps('ms-star-4')} />

          {/* Left Olive Branch Wreath */}
          <path d="M 244 456 C 146 392, 126 254, 198 144" fill="none" stroke="#1A1714" strokeWidth="4.5" strokeLinecap="round" />
          {[
            { cx: 164, cy: 196, rot: -40 },
            { cx: 142, cy: 262, rot: -20 },
            { cx: 148, cy: 332, rot: 10 },
            { cx: 178, cy: 396, rot: 35 },
            { cx: 204, cy: 224, rot: 38 },
            { cx: 190, cy: 296, rot: 22 },
            { cx: 206, cy: 364, rot: -18 },
          ].map((lf, i) => (
            <ellipse
              key={`ms-ol-l-${i}`}
              cx={lf.cx}
              cy={lf.cy}
              rx="28"
              ry="12"
              transform={`rotate(${lf.rot} ${lf.cx} ${lf.cy})`}
              {...regionProps(`ms-leaf-l-${i}`)}
            />
          ))}

          {/* Right Olive Branch Wreath */}
          <path d="M 556 456 C 654 392, 674 254, 602 144" fill="none" stroke="#1A1714" strokeWidth="4.5" strokeLinecap="round" />
          {[
            { cx: 636, cy: 196, rot: 40 },
            { cx: 658, cy: 262, rot: 20 },
            { cx: 652, cy: 332, rot: -10 },
            { cx: 622, cy: 396, rot: -35 },
            { cx: 596, cy: 224, rot: -38 },
            { cx: 610, cy: 296, rot: -22 },
            { cx: 594, cy: 364, rot: 18 },
          ].map((lf, i) => (
            <ellipse
              key={`ms-ol-r-${i}`}
              cx={lf.cx}
              cy={lf.cy}
              rx="28"
              ry="12"
              transform={`rotate(${lf.rot} ${lf.cx} ${lf.cy})`}
              {...regionProps(`ms-leaf-r-${i}`)}
            />
          ))}

          {/* Outer Heraldic Shield */}
          <path
            d="M 244 106 L 556 106 L 556 292 C 556 394, 482 468, 400 502 C 318 468, 244 394, 244 292 Z"
            {...regionProps('ms-shield-outer')}
          />
          {/* Inner Shield Field */}
          <path
            d="M 268 128 L 532 128 L 532 288 C 532 374, 468 438, 400 470 C 332 438, 268 374, 268 288 Z"
            {...regionProps('ms-shield-inner')}
          />

          {/* Bold Star of David (Magen David) Centerpiece */}
          <polygon points="400,174 494,336 306,336" {...regionProps('ms-tri-up')} />
          <polygon points="400,390 494,228 306,228" {...regionProps('ms-tri-down')} />
          <polygon
            points="353,228 447,228 494,282 447,336 353,336 306,282"
            {...regionProps('ms-center-hex')}
          />
          <text
            x="400"
            y="302"
            textAnchor="middle"
            fontFamily="Frank Ruhl Libre, Georgia, serif"
            fontSize="56"
            fontWeight="700"
            fill="#1A1714"
          >
            מַכַּבִּי
          </text>

          {/* Heroic Banner Ribbon Across Top of Shield */}
          <path
            d="M 218 76 Q 400 54 582 76 L 566 124 Q 400 102 234 124 Z"
            {...regionProps('ms-ribbon')}
          />
          <text
            x="400"
            y="102"
            textAnchor="middle"
            fontFamily="Fraunces, Georgia, serif"
            fontSize="20"
            fontWeight="700"
            letterSpacing="2"
            fill="#1A1714"
          >
            MI KAMOCHA BA’EILIM HASHEM
          </text>

          <text
            x="400"
            y="574"
            textAnchor="middle"
            fontFamily="Fraunces, Georgia, serif"
            fontSize="23"
            fontWeight="700"
            letterSpacing="2"
            fill="#1A1714"
          >
            SHIELD OF THE MACCABEES · מָגֵן הַמַּכַּבִּים
          </text>
        </g>
      )}

      {/* ============================================================ */}
      {/* 9. MENORAH CAR PARADE (CHABAD MITZVAH CAR)                   */}
      {/* ============================================================ */}
      {worksheetId === 'chanukah-parade' && (
        <g>
          {/* Starry Night Sky Background */}
          <rect x="44" y="44" width="712" height="476" rx="8" {...regionProps('cp-sky')} />

          {/* Moon & Stars */}
          <path d="M 118 82 A 34 34 0 1 0 152 134 A 26 26 0 1 1 118 82 Z" {...regionProps('cp-moon')} />
          <path d={starPath(236, 98, 18, 8)} {...regionProps('cp-star-1')} />
          <path d={starPath(574, 96, 20, 9)} {...regionProps('cp-star-2')} />
          <path d={starPath(676, 134, 22, 10)} {...regionProps('cp-star-3')} />

          {/* City Skyline Silhouettes Behind Car */}
          <rect x="64" y="290" width="94" height="172" {...regionProps('cp-bldg-1')} />
          <rect x="82" y="314" width="24" height="28" {...regionProps('cp-bldg-1-w1')} />
          <rect x="118" y="314" width="24" height="28" {...regionProps('cp-bldg-1-w2')} />
          <rect x="642" y="266" width="96" height="196" {...regionProps('cp-bldg-2')} />
          <rect x="660" y="294" width="24" height="28" {...regionProps('cp-bldg-2-w1')} />
          <rect x="696" y="294" width="24" height="28" {...regionProps('cp-bldg-2-w2')} />

          {/* Snowy Road */}
          <rect x="44" y="460" width="712" height="60" {...regionProps('cp-road')} />
          {[110, 230, 350, 470, 590, 690].map((x, i) => (
            <rect key={`dash-${i}`} x={x} y="486" width="46" height="10" rx="4" {...regionProps(`cp-dash-${i}`)} />
          ))}

          {/* Giant Straight-Branch Rambam Menorah Mounted on Car Roof */}
          {[
            { id: 'cm-1', cx: 266, jy: 222 },
            { id: 'cm-2', cx: 300, jy: 204 },
            { id: 'cm-3', cx: 334, jy: 186 },
            { id: 'cm-4', cx: 368, jy: 168 },
            { id: 'cm-5', cx: 432, jy: 168 },
            { id: 'cm-6', cx: 466, jy: 186 },
            { id: 'cm-7', cx: 500, jy: 204 },
            { id: 'cm-8', cx: 534, jy: 222 },
          ].map((b) => (
            <g key={b.id}>
              <line x1="400" y1={b.jy} x2={b.cx} y2="148" stroke="#1A1714" strokeWidth="7" strokeLinecap="round" />
              <rect x={b.cx - 10} y="138" width="20" height="12" rx="2" {...regionProps(`${b.id}-cup`)} />
              <path
                d={`M ${b.cx} 102 C ${b.cx + 11} 118, ${b.cx + 10} 136, ${b.cx} 136 C ${b.cx - 10} 136, ${b.cx - 11} 118, ${b.cx} 102 Z`}
                {...regionProps(`${b.id}-flame`)}
              />
            </g>
          ))}
          <rect x="392" y="128" width="16" height="122" {...regionProps('cm-stem')} />
          <rect x="388" y="118" width="24" height="12" rx="2" {...regionProps('cm-shamash-cup')} />
          <path
            d="M 400 78 C 413 96, 412 116, 400 116 C 388 116, 387 96, 400 78 Z"
            {...regionProps('cm-shamash-flame')}
          />
          <rect x="318" y="246" width="164" height="16" rx="4" {...regionProps('cm-roof-rack')} />

          {/* Cheerful Chanukah Parade Car */}
          {/* Cabin */}
          <path
            d="M 244 342 L 298 262 L 502 262 L 556 342 Z"
            {...regionProps('cp-car-cabin')}
          />
          {/* Front & Back Windows */}
          <polygon points="308,278 392,278 392,334 268,334" {...regionProps('cp-win-front')} />
          <polygon points="408,278 492,278 532,334 408,334" {...regionProps('cp-win-back')} />
          {/* Car Lower Body */}
          <path
            d="M 176 342 L 624 342 C 646 342, 656 358, 656 378 L 656 428 C 656 440, 646 448, 634 448 L 166 448 C 154 448, 144 440, 144 428 L 144 378 C 144 358, 154 342, 176 342 Z"
            {...regionProps('cp-car-body')}
          />
          {/* Headlight & Taillight */}
          <rect x="148" y="366" width="24" height="24" rx="6" {...regionProps('cp-headlight')} />
          <rect x="628" y="366" width="24" height="24" rx="6" {...regionProps('cp-taillight')} />
          {/* Side Banner Plaque on Car Door */}
          <rect x="296" y="366" width="208" height="54" rx="8" {...regionProps('cp-door-sign')} />
          <text
            x="400"
            y="401"
            textAnchor="middle"
            fontFamily="Fraunces, Georgia, serif"
            fontSize="22"
            fontWeight="700"
            fill="#1A1714"
          >
            HAPPY CHANUKAH!
          </text>

          {/* Two Big Wheels */}
          <circle cx="256" cy="444" r="46" {...regionProps('cp-wheel-l')} />
          <circle cx="256" cy="444" r="22" {...regionProps('cp-hub-l')} />
          <circle cx="544" cy="444" r="46" {...regionProps('cp-wheel-r')} />
          <circle cx="544" cy="444" r="22" {...regionProps('cp-hub-r')} />

          <text
            x="400"
            y="574"
            textAnchor="middle"
            fontFamily="Fraunces, Georgia, serif"
            fontSize="23"
            fontWeight="700"
            letterSpacing="2"
            fill="#1A1714"
          >
            MENORAH CAR PARADE · חֲנֻכָּה שָׂמֵחַ
          </text>
        </g>
      )}

      {/* ============================================================ */}
      {/* 10. OLIVE TREE & TRADITIONAL OIL PRESS                       */}
      {/* ============================================================ */}
      {worksheetId === 'olive-tree-press' && (
        <g>
          {/* Warm Sun in Top Right Corner */}
          <circle cx="678" cy="112" r="40" {...regionProps('op-sun')} />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => {
            const rad = (deg * Math.PI) / 180;
            const x1 = 678 + Math.cos(rad) * 50;
            const y1 = 112 + Math.sin(rad) * 50;
            const x2 = 678 + Math.cos(rad) * 68;
            const y2 = 112 + Math.sin(rad) * 68;
            return (
              <line
                key={`ray-${i}`}
                x1={x1.toFixed(1)}
                y1={y1.toFixed(1)}
                x2={x2.toFixed(1)}
                y2={y2.toFixed(1)}
                stroke="#1A1714"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            );
          })}

          {/* Rolling Hills Ground */}
          <path d="M 44 456 Q 220 416 400 456 T 756 456 L 756 524 L 44 524 Z" {...regionProps('op-ground')} />

          {/* Ancient Olive Tree on Left */}
          {/* Gnarled Trunk */}
          <path
            d="M 192 470 C 204 402, 206 346, 188 286 L 236 286 C 228 346, 232 402, 256 470 Z"
            {...regionProps('op-trunk')}
          />
          {/* Lush Multi-Cloud Olive Canopy */}
          <path
            d="M 110 278 C 72 252, 82 184, 136 174 C 148 118, 224 98, 268 134 C 322 114, 382 162, 362 222 C 394 260, 360 314, 306 306 C 276 326, 212 326, 182 306 C 140 318, 102 302, 110 278 Z"
            {...regionProps('op-canopy')}
          />
          {/* Plump Olives Hanging on the Tree */}
          {[
            [144, 216],
            [196, 168],
            [252, 198],
            [308, 182],
            [328, 246],
            [176, 266],
            [274, 266],
          ].map(([cx, cy], i) => (
            <ellipse key={`tree-ol-${i}`} cx={cx} cy={cy} rx="13" ry="17" {...regionProps(`op-olive-${i}`)} />
          ))}

          {/* Harvest Basket Full of Olives Beside Tree */}
          <path d="M 276 426 L 380 426 L 364 494 L 292 494 Z" {...regionProps('op-basket')} />
          <ellipse cx="328" cy="426" rx="52" ry="14" {...regionProps('op-basket-rim')} />
          <circle cx="304" cy="414" r="13" {...regionProps('op-b-ol-1')} />
          <circle cx="328" cy="410" r="13" {...regionProps('op-b-ol-2')} />
          <circle cx="352" cy="414" r="13" {...regionProps('op-b-ol-3')} />

          {/* Traditional Stone Olive Press on Right */}
          {/* Press Frame Pillars & Crossbeam */}
          <rect x="444" y="210" width="28" height="278" {...regionProps('op-post-l')} />
          <rect x="654" y="210" width="28" height="278" {...regionProps('op-post-r')} />
          <rect x="424" y="192" width="278" height="32" rx="6" {...regionProps('op-beam')} />
          {/* Wooden Screw & Turning Handle */}
          <rect x="550" y="148" width="26" height="162" {...regionProps('op-screw')} />
          <rect x="498" y="138" width="130" height="18" rx="8" {...regionProps('op-handle')} />
          {/* Pressing Plate & Woven Olive Mats */}
          <rect x="492" y="302" width="142" height="24" rx="4" {...regionProps('op-plate')} />
          <rect x="502" y="326" width="122" height="26" rx="8" {...regionProps('op-mat-1')} />
          <rect x="502" y="352" width="122" height="26" rx="8" {...regionProps('op-mat-2')} />
          {/* Stone Press Basin */}
          <path d="M 468 378 L 658 378 L 642 424 L 484 424 Z" {...regionProps('op-basin')} />

          {/* Pure Golden Oil Drop Falling into Jug */}
          <path
            d="M 563 426 C 573 440, 572 452, 563 454 C 554 452, 553 440, 563 426 Z"
            {...regionProps('op-drop')}
          />
          {/* Pure Oil Collection Pitcher */}
          <path
            d="M 538 458 L 588 458 L 604 514 L 522 514 Z"
            {...regionProps('op-pitcher')}
          />

          <text
            x="400"
            y="574"
            textAnchor="middle"
            fontFamily="Fraunces, Georgia, serif"
            fontSize="23"
            fontWeight="700"
            letterSpacing="2"
            fill="#1A1714"
          >
            OLIVE TREE & OIL PRESS · שֶׁמֶן זַיִת זָךְ
          </text>
        </g>
      )}
    </svg>
  );
}
