import { useEffect, useState } from 'react';
import { X, RotateCcw, Type, Check, Eye } from 'lucide-react';
import {
  FONT_SCALES,
  FONT_SCALE_ORDER,
  FontScaleId,
  HEBREW_FONTS,
  HEBREW_FONT_ORDER,
  HebrewFontId,
  SITE_FONTS,
  SITE_FONT_ORDER,
  SiteFontId,
} from '../data/chanukahData';
import { useLanguage } from '../i18n/LanguageContext';

interface SiteFontStudioProps {
  isOpen: boolean;
  onClose: () => void;
  siteFont: SiteFontId;
  previewSiteFont: SiteFontId | null;
  onChangeSiteFont: (font: SiteFontId) => void;
  onPreviewSiteFont: (font: SiteFontId | null) => void;
  hebrewFont: HebrewFontId;
  previewHebrewFont: HebrewFontId | null;
  onChangeHebrewFont: (font: HebrewFontId) => void;
  onPreviewHebrewFont: (font: HebrewFontId | null) => void;
  fontScale: FontScaleId;
  previewFontScale: FontScaleId | null;
  onChangeFontScale: (scale: FontScaleId) => void;
  onPreviewFontScale: (scale: FontScaleId | null) => void;
  onResetDefaults: () => void;
}

type SpecimenPresetId = 'blessing' | 'haneirot' | 'maoz' | 'custom';

const SPECIMEN_PRESETS: Record<
  Exclude<SpecimenPresetId, 'custom'>,
  {
    label: string;
    englishTitle: string;
    englishBody: string;
    hebrew: string;
  }
> = {
  blessing: {
    label: 'Candle Blessing',
    englishTitle: 'Add a Little Light, Dispel Much Darkness',
    englishBody:
      'Blessed are You, L-rd our G-d, King of the universe, Who has sanctified us with His commandments and commanded us to kindle the Chanukah light.',
    hebrew:
      'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לְהַדְלִיק נֵר חֲנֻכָּה.',
  },
  haneirot: {
    label: 'Haneirot Halalu',
    englishTitle: 'These Sacred Lights We Kindle',
    englishBody:
      'Throughout all eight days of Chanukah, these lights are sacred, and we behold them to give thanks for Your miracles and wonders.',
    hebrew:
      'הַנֵּרוֹת הַלָּלוּ אָנוּ מַדְלִיקִין עַל הַנִּסִּים וְעַל הַפֻּרְקָן וְעַל הַגְּבוּרוֹת וְעַל הַתְּשׁוּעוֹת.',
  },
  maoz: {
    label: 'Maoz Tzur',
    englishTitle: 'Mighty Rock of My Salvation',
    englishBody:
      'From the one remaining flask of pure olive oil, a miracle was wrought for eight days of song and jubilation.',
    hebrew:
      'מָעוֹז צוּר יְשׁוּעָתִי לְךָ נָאֶה לְשַׁבֵּחַ, תִּכּוֹן בֵּית תְּפִלָּתִי וְשָׁם תּוֹדָה נְזַבֵּחַ.',
  },
};

export function SiteFontStudio({
  isOpen,
  onClose,
  siteFont,
  previewSiteFont,
  onChangeSiteFont,
  onPreviewSiteFont,
  hebrewFont,
  previewHebrewFont,
  onChangeHebrewFont,
  onPreviewHebrewFont,
  fontScale,
  previewFontScale,
  onChangeFontScale,
  onPreviewFontScale,
  onResetDefaults,
}: SiteFontStudioProps) {
  const { t } = useLanguage();
  const [preset, setPreset] = useState<SpecimenPresetId>('blessing');
  const [customEnglish, setCustomEnglish] = useState<string>(
    'Wishing our family a bright and joyful Chanukah!'
  );
  const [customHebrew, setCustomHebrew] = useState<string>(
    'נֵר חֲנֻכָּה · חֲנֻכָּה שָׂמֵחַ וּמְאוֹר גָּדוֹל'
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onPreviewSiteFont(null);
        onPreviewHebrewFont(null);
        onPreviewFontScale(null);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose, onPreviewSiteFont, onPreviewHebrewFont, onPreviewFontScale]);

  if (!isOpen) return null;

  const effectiveSiteId = previewSiteFont ?? siteFont;
  const effectiveHebrewId = previewHebrewFont ?? hebrewFont;
  const effectiveScaleId = previewFontScale ?? fontScale;
  const effectiveSite = SITE_FONTS[effectiveSiteId];
  const effectiveHebrew = HEBREW_FONTS[effectiveHebrewId];
  const isHoverPreviewing =
    previewSiteFont !== null || previewHebrewFont !== null || previewFontScale !== null;
  const isModified =
    siteFont !== 'editorial' || hebrewFont !== 'frank' || fontScale !== 'standard';

  const currentSample =
    preset === 'custom'
      ? {
          englishTitle: customEnglish.trim() || 'Ohr Chanukah',
          englishBody:
            'Hover any pairing below to watch the live website and specimen change immediately, then click to apply.',
          hebrew: customHebrew.trim() || 'חֲנֻכָּה שָׂמֵחַ',
        }
      : SPECIMEN_PRESETS[preset];

  const handleClose = () => {
    onPreviewSiteFont(null);
    onPreviewHebrewFont(null);
    onPreviewFontScale(null);
    onClose();
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-end md:items-stretch justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="font-studio-title"
    >
      {/* Subtle scrim on mobile; light translucent wash on desktop so live page changes stay visible */}
      <div
        className="fixed inset-0 bg-[#111D36]/35 md:bg-[#111D36]/15 transition-opacity"
        onClick={handleClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full md:max-w-[460px] max-h-[90dvh] md:max-h-none md:h-full bg-[#F9F6F0] border-t md:border-t-0 md:border-l border-[#D6CEBE] rounded-t-2xl md:rounded-none shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E2DBD0] bg-[#F9F6F0] flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-lg bg-[#EFEAE0] border border-[#E2DBD0] flex items-center justify-center text-[#1D3B6E] shrink-0">
              <Type className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h2
                id="font-studio-title"
                className="font-serif text-base font-semibold text-[#1C1917] truncate"
              >
                {t.fontStudio.title}
              </h2>
              <p className="text-[11px] text-[#57534E] truncate">
                {t.fontStudio.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close typography studio"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-[#57534E] hover:text-[#1C1917] hover:bg-[#EFEAE0] transition-colors cursor-pointer touch-manipulation"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-6">
          {/* Live Interactive Specimen Stage */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#1D3B6E]">
                <Eye className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {isHoverPreviewing ? t.fontStudio.livePreviewing : t.fontStudio.liveActive}
                </span>
              </div>
              <span className="text-[11px] text-[#57534E]">
                {effectiveSite.label} · {effectiveHebrew.label}
              </span>
            </div>

            {/* Preset Switcher for Specimen */}
            <div
              className="grid grid-cols-4 gap-1 p-1 bg-[#EFEAE0] rounded-lg border border-[#E2DBD0]"
              role="group"
              aria-label="Choose specimen sample text"
            >
              {(
                [
                  { id: 'blessing', label: 'Blessing' },
                  { id: 'haneirot', label: 'Haneirot' },
                  { id: 'maoz', label: 'Maoz Tzur' },
                  { id: 'custom', label: 'Try Text' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPreset(item.id)}
                  className={`py-1.5 px-1.5 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    preset === item.id
                      ? 'bg-white text-[#1D3B6E] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Specimen Preview Canvas */}
            <div
              className={`rounded-xl bg-white border transition-colors p-4 space-y-3 ${
                isHoverPreviewing ? 'border-[#B86F14]' : 'border-[#E2DBD0]'
              } ${effectiveSite.className} ${effectiveHebrew.className}`}
            >
              <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-[#EFEAE0] text-[11px] text-[#57534E]">
                <span>{effectiveSite.pairingLabel}</span>
                <span className="font-medium text-[#B86F14]">
                  {effectiveHebrew.label}
                </span>
              </div>

              <p
                className="font-serif text-xl sm:text-2xl font-medium text-[#1C1917] leading-snug"
                style={{ fontFamily: effectiveSite.displayFamily }}
              >
                {currentSample.englishTitle}
              </p>

              <p
                className="font-hebrew text-lg sm:text-xl leading-[1.95] text-[#1D3B6E] text-right"
                style={{ fontFamily: effectiveHebrew.cssFamily }}
              >
                {currentSample.hebrew}
              </p>

              <p
                className="text-xs sm:text-sm text-[#44403C] leading-relaxed"
                style={{ fontFamily: effectiveSite.bodyFamily }}
              >
                {currentSample.englishBody}
              </p>

              {preset === 'custom' && (
                <div className="pt-2 border-t border-[#EFEAE0] grid grid-cols-1 gap-2">
                  <input
                    type="text"
                    value={customEnglish}
                    onChange={(e) => setCustomEnglish(e.target.value)}
                    placeholder="Type custom English headline..."
                    aria-label="Custom English specimen text"
                    className="w-full px-3 py-2 text-base sm:text-xs rounded-lg bg-[#F9F6F0] border border-[#D6CEBE] text-[#1C1917] focus:outline-none focus:border-[#1D3B6E]"
                  />
                  <input
                    type="text"
                    dir="rtl"
                    value={customHebrew}
                    onChange={(e) => setCustomHebrew(e.target.value)}
                    placeholder="הקלד טקסט בעברית..."
                    aria-label="Custom Hebrew specimen text"
                    className="w-full px-3 py-2 text-base sm:text-xs rounded-lg bg-[#F9F6F0] border border-[#D6CEBE] text-[#1C1917] font-hebrew text-right focus:outline-none focus:border-[#1D3B6E]"
                  />
                </div>
              )}
            </div>
          </div>

          {/* 1. Site English Typography Selector */}
          <div className="space-y-2.5">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                {t.fontStudio.siteTypography}
              </h3>
              <span className="text-[11px] text-[#78716C]">{t.fontStudio.headingsAndBody}</span>
            </div>

            <div
              className="space-y-2"
              onMouseLeave={() => onPreviewSiteFont(null)}
            >
              {SITE_FONT_ORDER.map((id) => {
                const opt = SITE_FONTS[id];
                const isSelected = siteFont === id;
                const isPreviewing = previewSiteFont === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      onChangeSiteFont(id);
                      onPreviewSiteFont(null);
                    }}
                    onMouseEnter={() => onPreviewSiteFont(id)}
                    onFocus={() => onPreviewSiteFont(id)}
                    onBlur={() => onPreviewSiteFont(null)}
                    aria-pressed={isSelected}
                    className={`w-full flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl border text-left transition-all cursor-pointer touch-manipulation ${
                      isSelected
                        ? 'border-[#1D3B6E] bg-white shadow-xs'
                        : isPreviewing
                        ? 'border-[#B86F14] bg-white'
                        : 'border-[#E2DBD0] bg-[#F9F6F0] hover:bg-white'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className="text-base font-semibold text-[#1C1917] leading-tight"
                          style={{ fontFamily: opt.displayFamily }}
                        >
                          {opt.label}
                        </span>
                        {isSelected && (
                          <Check className="w-3.5 h-3.5 text-[#1D3B6E] shrink-0" />
                        )}
                      </div>
                      <span
                        className="block text-xs text-[#57534E] mt-0.5 truncate"
                        style={{ fontFamily: opt.bodyFamily }}
                      >
                        {opt.pairingLabel} · {opt.styleNote}
                      </span>
                    </div>

                    <span
                      className="text-xl font-semibold text-[#1D3B6E] shrink-0 pl-2"
                      style={{ fontFamily: opt.displayFamily }}
                      aria-hidden="true"
                    >
                      Aa
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Hebrew Script Selector */}
          <div className="space-y-2.5">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                {t.fontStudio.hebrewScript}
              </h3>
              <span className="text-[11px] text-[#78716C]">
                {t.fontStudio.siddurSongsCards}
              </span>
            </div>

            <div
              className="grid grid-cols-2 gap-2"
              onMouseLeave={() => onPreviewHebrewFont(null)}
            >
              {HEBREW_FONT_ORDER.map((fid) => {
                const opt = HEBREW_FONTS[fid];
                const isSelected = hebrewFont === fid;
                const isPreviewing = previewHebrewFont === fid;
                return (
                  <button
                    key={fid}
                    type="button"
                    onClick={() => {
                      onChangeHebrewFont(fid);
                      onPreviewHebrewFont(null);
                    }}
                    onMouseEnter={() => onPreviewHebrewFont(fid)}
                    onFocus={() => onPreviewHebrewFont(fid)}
                    onBlur={() => onPreviewHebrewFont(null)}
                    aria-pressed={isSelected}
                    className={`flex flex-col justify-between gap-1.5 p-3 rounded-xl border text-left transition-all cursor-pointer touch-manipulation ${
                      isSelected
                        ? 'border-[#1D3B6E] bg-white shadow-xs'
                        : isPreviewing
                        ? 'border-[#B86F14] bg-white'
                        : 'border-[#E2DBD0] bg-[#F9F6F0] hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 w-full">
                      <span className="text-xs font-semibold text-[#1C1917] truncate">
                        {opt.label}
                      </span>
                      {isSelected && (
                        <Check className="w-3.5 h-3.5 text-[#1D3B6E] shrink-0" />
                      )}
                    </div>
                    <span
                      className={`font-hebrew text-xl text-[#1D3B6E] text-right w-full leading-snug ${opt.className}`}
                      style={{ fontFamily: opt.cssFamily }}
                    >
                      חֲנֻכָּה
                    </span>
                    <span className="text-[11px] text-[#57534E] truncate">
                      {opt.styleNote}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Reading Text Size */}
          <div className="space-y-2.5">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                {t.fontStudio.readingSize}
              </h3>
              <span className="text-[11px] text-[#78716C] tabular-nums">
                {FONT_SCALES[effectiveScaleId].percent}%
              </span>
            </div>

            <div
              className="grid grid-cols-3 gap-1 p-1 bg-[#EFEAE0] rounded-xl border border-[#E2DBD0]"
              role="group"
              aria-label="Reading text size"
              onMouseLeave={() => onPreviewFontScale(null)}
            >
              {FONT_SCALE_ORDER.map((sid) => {
                const sc = FONT_SCALES[sid];
                const active = fontScale === sid;
                return (
                  <button
                    key={sid}
                    type="button"
                    onClick={() => {
                      onChangeFontScale(sid);
                      onPreviewFontScale(null);
                    }}
                    onMouseEnter={() => onPreviewFontScale(sid)}
                    onFocus={() => onPreviewFontScale(sid)}
                    onBlur={() => onPreviewFontScale(null)}
                    aria-pressed={active}
                    className={`min-h-[42px] py-2 px-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer touch-manipulation ${
                      active
                        ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                        : 'text-[#44403C] hover:text-[#1C1917] hover:bg-white'
                    }`}
                  >
                    {sc.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-[#E2DBD0] bg-[#EFEAE0]/60 flex items-center justify-between gap-3 shrink-0 pb-safe">
          <button
            type="button"
            onClick={onResetDefaults}
            disabled={!isModified}
            className="inline-flex items-center gap-1.5 px-3 min-h-[40px] text-xs font-medium text-[#57534E] hover:text-[#1C1917] disabled:opacity-40 transition-colors cursor-pointer touch-manipulation"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {t.fontStudio.resetDefaults}
          </button>

          <button
            type="button"
            onClick={handleClose}
            className="px-5 min-h-[42px] text-xs font-semibold text-[#F9F6F0] bg-[#1D3B6E] rounded-lg hover:bg-[#13284D] transition-colors cursor-pointer touch-manipulation"
          >
            {t.fontStudio.applyClose}
          </button>
        </div>
      </div>
    </div>
  );
}
