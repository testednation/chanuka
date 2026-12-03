import { useRef, useState } from 'react';
import { Check, Copy, Download, Send, Sparkles } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { SITE_LANGUAGES, SITE_LANG_ORDER, SiteLangId } from '../i18n/translations';
import { CountryFlag } from './LanguageSwitcher';

type GreetingThemeId = 'lapis' | 'parchment' | 'gold';

interface GreetingTheme {
  id: GreetingThemeId;
  label: string;
  bg: string;
  innerBorder: string;
  outerBorder: string;
  titleColor: string;
  bodyColor: string;
  accentColor: string;
  mutedColor: string;
  menorahColor: string;
  flameOuter: string;
  flameInner: string;
}

const GREETING_THEMES: Record<GreetingThemeId, GreetingTheme> = {
  lapis: {
    id: 'lapis',
    label: 'Midnight Candlelight',
    bg: '#111D36',
    outerBorder: '#D9A74A',
    innerBorder: '#375182',
    titleColor: '#FBF8F1',
    bodyColor: '#E2E8F0',
    accentColor: '#F5C451',
    mutedColor: '#94A3B8',
    menorahColor: '#E5B454',
    flameOuter: '#F59E0B',
    flameInner: '#FEF08A',
  },
  parchment: {
    id: 'parchment',
    label: 'Archival Parchment',
    bg: '#FBF8F1',
    outerBorder: '#1D3B6E',
    innerBorder: '#C59A4B',
    titleColor: '#1D3B6E',
    bodyColor: '#292524',
    accentColor: '#B86F14',
    mutedColor: '#57534E',
    menorahColor: '#B87A1F',
    flameOuter: '#E07A16',
    flameInner: '#FDE68A',
  },
  gold: {
    id: 'gold',
    label: 'Warm Jerusalem Stone',
    bg: '#F4EDE1',
    outerBorder: '#9A5A0E',
    innerBorder: '#1D3B6E',
    titleColor: '#1C1917',
    bodyColor: '#292524',
    accentColor: '#1D3B6E',
    mutedColor: '#57534E',
    menorahColor: '#9A5A0E',
    flameOuter: '#D97706',
    flameInner: '#FEF3C7',
  },
};

interface GreetingPreset {
  id: string;
  label: string;
  headlines: Record<SiteLangId, string>;
  messages: Record<SiteLangId, string>;
}

const GREETING_PRESETS: GreetingPreset[] = [
  {
    id: 'warm-light',
    label: 'A Little Light',
    headlines: {
      en: 'Chanukah Sameach!',
      he: 'חֲנֻכָּה שָׂמֵחַ וּמֵאִיר!',
      fr: 'Hanoukka Saméa’h !',
      es: '¡Jánuka Sameaj!',
      ru: 'Ханука Самеах!',
    },
    messages: {
      en: '“A little bit of light dispels much darkness.” Wishing you and your family eight luminous nights filled with warmth, joy, and revealed miracles.',
      he: '״מעט מן האור דוחה הרבה מן החושך.״ מאחלים לכם ולמשפחתכם שמונה לילות מאירים, שמחים ומלאי ניסים גלויים.',
      fr: '« Un peu de lumière repousse beaucoup d’obscurité. » Nous vous souhaitons huit nuits lumineuses remplies de joie, de paix et de miracles.',
      es: '“Un poco de luz disipa mucha oscuridad.” Les deseamos ocho noches luminosas llenas de alegría, calidez y milagros revelados.',
      ru: '«Немного света рассеивает много тьмы». Желаем вам и вашей семье восемь светлых ночей, полных тепла, радости и чудес.',
    },
  },
  {
    id: 'family-blessing',
    label: 'Family & Home',
    headlines: {
      en: 'Warmest Chanukah Wishes',
      he: 'ברכות חמות לחג האורים',
      fr: 'Chaleureux vœux de Hanoukka',
      es: 'Cálidos deseos de Jánuka',
      ru: 'Тёплые поздравления с Ханукой',
    },
    messages: {
      en: 'May the glow of your menorah brighten every room of your home and carry peace, health, and sweetness throughout the entire year.',
      he: 'יהי רצון שאור החנוכייה יאיר כל פינה בביתכם ויביא שלום, בריאות, ברכה ומתיקות לכל השנה כולה.',
      fr: 'Que la lueur de votre Ménorah illumine chaque pièce de votre foyer et apporte paix, santé et douceur toute l’année.',
      es: 'Que el resplandor de su Janukiá ilumine cada rincón de su hogar y traiga paz, salud y dulzura todo el año.',
      ru: 'Пусть свет вашей ханукии озарит каждый уголок дома и принесёт мир, здоровье и благословение на весь год.',
    },
  },
  {
    id: 'increasing-light',
    label: 'Ever-Growing Light',
    headlines: {
      en: 'From Strength to Strength',
      he: 'מוֹסִיף וְהוֹלֵךְ',
      fr: 'Toujours plus de lumière',
      es: 'Cada noche más luz',
      ru: 'Прибавляя свет каждый день',
    },
    messages: {
      en: 'Just as we add another flame each night, may each day ahead bring you new inspiration, goodness, and reasons to celebrate.',
      he: 'כשם שמוסיפים נר בכל לילה, כך יביא עמו כל יום חדש השראה, טוב ושמחה מתעצמת.',
      fr: 'Tout comme nous ajoutons une flamme chaque soir, que chaque jour à venir vous apporte nouvelle inspiration et bonheur.',
      es: 'Así como añadimos una llama cada noche, que cada día les traiga nueva inspiración, bondad y motivos de alegría.',
      ru: 'Подобно тому как мы добавляем по свече каждый вечер, пусть каждый день дарит новое вдохновение и радость.',
    },
  },
  {
    id: 'friend-note',
    label: 'Thinking of You',
    headlines: {
      en: 'Sending You a Light',
      he: 'שולחים לכם אור של חנוכה',
      fr: 'Une lumière pour vous',
      es: 'Enviándote una luz',
      ru: 'Дарим вам свет Хануки',
    },
    messages: {
      en: 'Across the miles, we are lighting our menorah thinking of you with gratitude and friendship. Happy Chanukah!',
      he: 'גם ממרחק, אנו מדליקים את החנוכייה וחושבים עליכם בהוקרה ובידידות. חג אורים שמח!',
      fr: 'Malgré la distance, nous allumons notre Ménorah en pensant à vous avec amitié et gratitude. Joyeuse Hanoukka !',
      es: 'A pesar de la distancia, encendemos nuestra Janukiá pensando en ustedes con cariño y gratitud. ¡Feliz Jánuka!',
      ru: 'Даже на расстоянии мы зажигаем ханукию, вспоминая о вас с теплом и благодарностью. Счастливой Хануки!',
    },
  },
];

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const w of words) {
    const test = current ? `${current} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = w;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function GreetingCardBuilder() {
  const { lang } = useLanguage();
  const [cardLang, setCardLang] = useState<SiteLangId>(lang);
  const [themeId, setThemeId] = useState<GreetingThemeId>('lapis');
  const [presetId, setPresetId] = useState<string>(GREETING_PRESETS[0].id);
  const [toName, setToName] = useState<string>('The Goldstein Family');
  const [fromName, setFromName] = useState<string>('With warmth, The Levy Family');
  const [customMessage, setCustomMessage] = useState<string>('');
  const [litCandles, setLitCandles] = useState<number>(8);
  const [copied, setCopied] = useState<boolean>(false);
  const [downloading, setDownloading] = useState<boolean>(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const theme = GREETING_THEMES[themeId];
  const preset = GREETING_PRESETS.find((p) => p.id === presetId) ?? GREETING_PRESETS[0];
  const headline = preset.headlines[cardLang] ?? preset.headlines.en;
  const messageText = customMessage.trim() || preset.messages[cardLang] || preset.messages.en;
  const isRtl = SITE_LANGUAGES[cardLang].dir === 'rtl';

  const handleDownloadPng = () => {
    setDownloading(true);
    try {
      const canvas = canvasRef.current ?? document.createElement('canvas');
      canvas.width = 1600;
      canvas.height = 1120;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Background
      ctx.fillStyle = theme.bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Subtle archival double border
      ctx.strokeStyle = theme.outerBorder;
      ctx.lineWidth = 6;
      ctx.strokeRect(48, 48, canvas.width - 96, canvas.height - 96);

      ctx.strokeStyle = theme.innerBorder;
      ctx.lineWidth = 2;
      ctx.strokeRect(68, 68, canvas.width - 136, canvas.height - 136);

      // Draw Straight-Branched Rambam Menorah centered near top
      const cx = canvas.width / 2;
      const baseY = 390;
      const cupY = 232;
      const shamashCupY = 198;
      const branchXs = [
        cx - 216,
        cx - 162,
        cx - 108,
        cx - 54,
        cx + 54,
        cx + 108,
        cx + 162,
        cx + 216,
      ];
      const junctionYs = [350, 326, 302, 278, 278, 302, 326, 350];

      ctx.strokeStyle = theme.menorahColor;
      ctx.fillStyle = theme.menorahColor;
      ctx.lineCap = 'round';

      // Center stem & base
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(cx, shamashCupY);
      ctx.lineTo(cx, baseY);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx - 72, baseY);
      ctx.lineTo(cx + 72, baseY);
      ctx.lineTo(cx + 46, baseY - 22);
      ctx.lineTo(cx - 46, baseY - 22);
      ctx.closePath();
      ctx.fill();

      // Branches + flames
      branchXs.forEach((bx, i) => {
        const slot = 8 - i; // right-to-left: rightmost is 1
        ctx.strokeStyle = theme.menorahColor;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx, junctionYs[i]);
        ctx.lineTo(bx, cupY);
        ctx.stroke();

        ctx.fillStyle = theme.menorahColor;
        ctx.fillRect(bx - 12, cupY - 4, 24, 8);

        if (slot <= litCandles) {
          // Outer flame
          ctx.fillStyle = theme.flameOuter;
          ctx.beginPath();
          ctx.ellipse(bx, cupY - 28, 8, 17, 0, 0, Math.PI * 2);
          ctx.fill();
          // Inner flame
          ctx.fillStyle = theme.flameInner;
          ctx.beginPath();
          ctx.ellipse(bx, cupY - 24, 4, 9, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Shamash cup & flame
      ctx.fillStyle = theme.menorahColor;
      ctx.fillRect(cx - 14, shamashCupY - 4, 28, 9);
      ctx.fillStyle = theme.flameOuter;
      ctx.beginPath();
      ctx.ellipse(cx, shamashCupY - 30, 9, 19, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = theme.flameInner;
      ctx.beginPath();
      ctx.ellipse(cx, shamashCupY - 25, 4.5, 10, 0, 0, Math.PI * 2);
      ctx.fill();

      // Hebrew Top Greeting
      ctx.textAlign = 'center';
      ctx.fillStyle = theme.accentColor;
      ctx.font = '600 42px "Frank Ruhl Libre", Georgia, serif';
      ctx.fillText('חֲנֻכָּה שָׂמֵחַ', cx, 470);

      // Headline
      ctx.fillStyle = theme.titleColor;
      ctx.font = '600 66px Fraunces, Georgia, serif';
      ctx.fillText(headline, cx, 558);

      // Recipient ("To ...")
      let nextY = 626;
      if (toName.trim()) {
        ctx.fillStyle = theme.accentColor;
        ctx.font = '500 32px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText(toName.trim(), cx, nextY);
        nextY += 56;
      }

      // Wrapped message body
      ctx.fillStyle = theme.bodyColor;
      ctx.font = '400 32px Georgia, serif';
      const lines = wrapCanvasText(ctx, messageText, 1180);
      lines.slice(0, 5).forEach((line, idx) => {
        ctx.fillText(line, cx, nextY + idx * 48);
      });

      // Sender signature
      const sigY = Math.min(970, nextY + Math.min(lines.length, 5) * 48 + 54);
      if (fromName.trim()) {
        ctx.fillStyle = theme.titleColor;
        ctx.font = 'italic 500 34px Fraunces, Georgia, serif';
        ctx.fillText(fromName.trim(), cx, sigY);
      }

      // Subtle footer mark
      ctx.fillStyle = theme.mutedColor;
      ctx.font = '500 20px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('OHR CHANUKAH · 5787', cx, 1034);

      const url = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = `chanukah-greeting-card-${cardLang}.png`;
      a.click();
    } finally {
      setDownloading(false);
    }
  };

  const handleCopyText = async () => {
    const formatted = [
      `🕎 ${headline} — חֲנֻכָּה שָׂמֵחַ`,
      toName.trim() ? `\n${toName.trim()},` : '',
      `\n${messageText}`,
      fromName.trim() ? `\n${fromName.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <canvas ref={canvasRef} className="hidden" aria-hidden="true" />

      {/* Left Column: Controls (5 cols) */}
      <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E2DBD0] p-5 sm:p-6 space-y-5">
        <div>
          <p className="text-[11px] font-medium tracking-widest uppercase text-[#B86F14]">
            SEND A LIGHT · GREETING CARD
          </p>
          <h3 className="text-xl font-serif font-medium text-[#1C1917] mt-0.5">
            Design a Shareable Chanukah Card
          </h3>
          <p className="text-xs text-[#57534E] mt-1">
            Download a crisp high-resolution PNG for WhatsApp, text, or email — or copy the formatted greeting.
          </p>
        </div>

        {/* Language */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-[#44403C] block">Card Language</label>
          <div className="flex flex-wrap gap-1.5">
            {SITE_LANG_ORDER.map((id) => {
              const active = cardLang === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setCardLang(id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1D3B6E] text-[#F9F6F0] border-[#1D3B6E]'
                      : 'bg-[#F9F6F0] text-[#292524] border-[#E2DBD0] hover:border-[#1D3B6E]'
                  }`}
                >
                  <CountryFlag lang={id} />
                  <span>{SITE_LANGUAGES[id].shortCode}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Theme */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-[#44403C] block">Card Palette</label>
          <div className="grid grid-cols-3 gap-2">
            {(Object.values(GREETING_THEMES) as GreetingTheme[]).map((th) => (
              <button
                key={th.id}
                type="button"
                onClick={() => setThemeId(th.id)}
                className={`px-2.5 py-2 rounded-lg border text-xs font-medium text-start transition-colors cursor-pointer ${
                  themeId === th.id
                    ? 'border-[#1D3B6E] bg-[#F9F6F0] text-[#1D3B6E]'
                    : 'border-[#E2DBD0] bg-white text-[#57534E] hover:border-[#B86F14]'
                }`}
              >
                <span
                  className="block w-full h-3 rounded-xs mb-1.5 border border-black/10"
                  style={{ backgroundColor: th.bg }}
                />
                <span className="block truncate">{th.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Message Preset */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-[#44403C] block">Message Preset</label>
          <div className="grid grid-cols-2 gap-1.5">
            {GREETING_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setPresetId(p.id);
                  setCustomMessage('');
                }}
                className={`px-3 py-2 text-xs font-medium rounded-lg border text-start transition-colors cursor-pointer ${
                  presetId === p.id && !customMessage
                    ? 'bg-[#1D3B6E] text-[#F9F6F0] border-[#1D3B6E]'
                    : 'bg-white text-[#292524] border-[#E2DBD0] hover:border-[#1D3B6E]'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Lit Candles Count */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-[#44403C]">Lit Menorah Night</span>
            <span className="font-mono text-[#B86F14] tabular-nums">Night {litCandles}</span>
          </div>
          <div className="grid grid-cols-8 gap-1">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setLitCandles(n)}
                className={`py-1.5 text-xs font-semibold rounded-md tabular-nums cursor-pointer transition-colors ${
                  litCandles === n
                    ? 'bg-[#D98218] text-[#111827]'
                    : 'bg-[#EFEAE0] text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        {/* To / From / Custom Message */}
        <div className="space-y-3">
          <div>
            <label className="text-xs font-medium text-[#44403C] block mb-1">To / Dedication</label>
            <input
              type="text"
              value={toName}
              onChange={(e) => setToName(e.target.value)}
              placeholder="Dear Sarah & David"
              className="w-full px-3 py-2 text-sm bg-white border border-[#D6CEBE] rounded-lg text-[#1C1917] focus:outline-none focus:border-[#1D3B6E]"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-[#44403C] block mb-1">
              Personal Message (optional — overrides preset)
            </label>
            <textarea
              rows={3}
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              placeholder={preset.messages[cardLang]}
              className="w-full px-3 py-2 text-sm bg-white border border-[#D6CEBE] rounded-lg text-[#1C1917] focus:outline-none focus:border-[#1D3B6E]"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-[#44403C] block mb-1">From</label>
            <input
              type="text"
              value={fromName}
              onChange={(e) => setFromName(e.target.value)}
              placeholder="With love, The Cohen Family"
              className="w-full px-3 py-2 text-sm bg-white border border-[#D6CEBE] rounded-lg text-[#1C1917] focus:outline-none focus:border-[#1D3B6E]"
            />
          </div>
        </div>

        {/* Export Actions */}
        <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={handleDownloadPng}
            disabled={downloading}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 min-h-[44px] py-2.5 text-sm font-medium rounded-xl bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download PNG Image</span>
          </button>

          <button
            type="button"
            onClick={handleCopyText}
            className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] py-2.5 text-sm font-medium rounded-xl border border-[#D6CEBE] bg-[#F9F6F0] text-[#1C1917] hover:bg-[#EFEAE0] transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-[#15803D]" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied!' : 'Copy Text'}</span>
          </button>
        </div>
      </div>

      {/* Right Column: Live Shareable Card Preview (7 cols) */}
      <div className="lg:col-span-7 space-y-3">
        <div className="flex items-center justify-between text-xs text-[#57534E]">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <Sparkles className="w-3.5 h-3.5 text-[#B86F14]" />
            Live Shareable Preview (1600 × 1120 PNG)
          </span>
          <span className="inline-flex items-center gap-1 text-[#78716C]">
            <Send className="w-3 h-3" />
            Ready for WhatsApp, SMS & Email
          </span>
        </div>

        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          className="rounded-2xl p-6 sm:p-10 shadow-md transition-colors"
          style={{
            backgroundColor: theme.bg,
            border: `2px solid ${theme.outerBorder}`,
          }}
        >
          <div
            className="rounded-xl px-6 py-8 sm:px-10 sm:py-12 text-center space-y-5"
            style={{ border: `1px solid ${theme.innerBorder}` }}
          >
            {/* Rambam Menorah Emblem */}
            <svg viewBox="0 0 220 110" className="w-44 sm:w-52 h-auto mx-auto" aria-hidden="true">
              {[
                { slot: 8, x: 24, jy: 78 },
                { slot: 7, x: 46, jy: 68 },
                { slot: 6, x: 68, jy: 58 },
                { slot: 5, x: 90, jy: 48 },
                { slot: 4, x: 130, jy: 48 },
                { slot: 3, x: 152, jy: 58 },
                { slot: 2, x: 174, jy: 68 },
                { slot: 1, x: 196, jy: 78 },
              ].map((b) => (
                <g key={b.slot}>
                  <line
                    x1="110"
                    y1={b.jy}
                    x2={b.x}
                    y2="34"
                    stroke={theme.menorahColor}
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                  <line
                    x1={b.x - 5}
                    y1="34"
                    x2={b.x + 5}
                    y2="34"
                    stroke={theme.menorahColor}
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  {b.slot <= litCandles && (
                    <g>
                      <ellipse cx={b.x} cy="22" rx="3.4" ry="7.2" fill={theme.flameOuter} />
                      <ellipse cx={b.x} cy="24" rx="1.6" ry="3.8" fill={theme.flameInner} />
                    </g>
                  )}
                </g>
              ))}
              {/* Center stem & Shamash */}
              <line x1="110" y1="22" x2="110" y2="96" stroke={theme.menorahColor} strokeWidth="4.2" />
              <line x1="103" y1="22" x2="117" y2="22" stroke={theme.menorahColor} strokeWidth="3.4" strokeLinecap="round" />
              <polygon points="82,98 138,98 128,89 92,89" fill={theme.menorahColor} />
              <ellipse cx="110" cy="10" rx="3.8" ry="8" fill={theme.flameOuter} />
              <ellipse cx="110" cy="12" rx="1.8" ry="4.2" fill={theme.flameInner} />
            </svg>

            <p
              dir="rtl"
              className="font-hebrew text-xl sm:text-2xl font-semibold"
              style={{ color: theme.accentColor }}
            >
              חֲנֻכָּה שָׂמֵחַ
            </p>

            <h4
              className="font-serif text-2xl sm:text-4xl font-semibold tracking-tight"
              style={{ color: theme.titleColor }}
            >
              {headline}
            </h4>

            {toName.trim() && (
              <p className="text-sm sm:text-base font-medium" style={{ color: theme.accentColor }}>
                {toName}
              </p>
            )}

            <p
              className="max-w-xl mx-auto text-sm sm:text-base font-serif leading-relaxed"
              style={{ color: theme.bodyColor }}
            >
              {messageText}
            </p>

            {fromName.trim() && (
              <p
                className="pt-2 font-serif italic text-base sm:text-lg font-medium"
                style={{ color: theme.titleColor }}
              >
                {fromName}
              </p>
            )}

            <p
              className="pt-3 text-[10px] tracking-[0.22em] uppercase"
              style={{ color: theme.mutedColor }}
            >
              OHR CHANUKAH · 5787
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
