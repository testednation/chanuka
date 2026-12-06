import { useEffect, useState } from 'react';
import {
  X,
  RotateCcw,
  SlidersHorizontal,
  Check,
  Eye,
  Layers,
  ScrollText,
  Compass,
  Sparkles,
} from 'lucide-react';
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
import {
  ExperienceMode,
  LayoutMode,
  SITE_THEMES,
  SITE_THEME_ORDER,
  SiteThemeId,
  getNavigationCopy,
} from '../data/siteNavigation';
import { useLanguage } from '../i18n/LanguageContext';

interface StyleMenuProps {
  isOpen: boolean;
  onClose: () => void;
  experienceMode: ExperienceMode;
  onChangeExperienceMode: (mode: ExperienceMode) => void;
  theme: SiteThemeId;
  previewTheme: SiteThemeId | null;
  onChangeTheme: (theme: SiteThemeId) => void;
  onPreviewTheme: (theme: SiteThemeId | null) => void;
  layoutMode: LayoutMode;
  onChangeLayoutMode: (mode: LayoutMode) => void;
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

export function StyleMenu({
  isOpen,
  onClose,
  experienceMode,
  onChangeExperienceMode,
  theme,
  previewTheme,
  onChangeTheme,
  onPreviewTheme,
  layoutMode,
  onChangeLayoutMode,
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
}: StyleMenuProps) {
  const { t, lang } = useLanguage();
  const copy = getNavigationCopy(lang);
  const [activeTab, setActiveTab] = useState<'appearance' | 'typography'>('appearance');

  const clearPreviews = () => {
    onPreviewTheme(null);
    onPreviewSiteFont(null);
    onPreviewHebrewFont(null);
    onPreviewFontScale(null);
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onPreviewTheme(null);
        onPreviewSiteFont(null);
        onPreviewHebrewFont(null);
        onPreviewFontScale(null);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose, onPreviewTheme, onPreviewSiteFont, onPreviewHebrewFont, onPreviewFontScale]);

  if (!isOpen) return null;

  const effectiveThemeId = previewTheme ?? theme;
  const effectiveTheme = SITE_THEMES[effectiveThemeId];
  const effectiveSite = SITE_FONTS[previewSiteFont ?? siteFont];
  const effectiveHebrew = HEBREW_FONTS[previewHebrewFont ?? hebrewFont];
  const effectiveScale = FONT_SCALES[previewFontScale ?? fontScale];

  const isHoverPreviewing =
    previewTheme !== null ||
    previewSiteFont !== null ||
    previewHebrewFont !== null ||
    previewFontScale !== null;

  const isModified =
    theme !== 'parchment' ||
    layoutMode !== 'focused' ||
    siteFont !== 'editorial' ||
    hebrewFont !== 'frank' ||
    fontScale !== 'standard';

  const handleClose = () => {
    clearPreviews();
    onClose();
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-end md:items-stretch justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="style-menu-title"
    >
      <div
        className="fixed inset-0 bg-[#111D36]/30 md:bg-[#111D36]/15 transition-opacity"
        onClick={handleClose}
        aria-hidden="true"
      />

      <div
        className="relative z-10 w-full md:max-w-[430px] max-h-[90dvh] md:max-h-none md:h-full border-t md:border-t-0 md:border-s rounded-t-2xl md:rounded-none shadow-2xl flex flex-col overflow-hidden"
        style={{
          backgroundColor: 'var(--theme-bg, #F9F6F0)',
          borderColor: 'var(--theme-border, #E2DBD0)',
        }}
      >
        {/* Header */}
        <div
          className="px-5 py-4 border-b flex items-center justify-between gap-4 shrink-0"
          style={{ borderColor: 'var(--theme-border, #E2DBD0)' }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className="w-8 h-8 rounded-lg border flex items-center justify-center shrink-0"
              style={{
                backgroundColor: 'var(--theme-surface, #EFEAE0)',
                borderColor: 'var(--theme-border, #E2DBD0)',
                color: 'var(--theme-accent, #1D3B6E)',
              }}
            >
              <SlidersHorizontal className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h2
                id="style-menu-title"
                className="font-serif text-base font-semibold text-[#1C1917] truncate"
              >
                {copy.styleMenuTitle}
              </h2>
              <p className="text-[11px] text-[#57534E] truncate">{copy.styleMenuSubtitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close style menu"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-[#57534E] hover:text-[#1C1917] hover:bg-black/5 transition-colors cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-[#1D3B6E]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Clean 2-Tab Bar (Keeps the Style Menu itself uncluttered) */}
        <div
          className="px-5 pt-3.5 pb-3 border-b shrink-0"
          style={{ borderColor: 'var(--theme-border, #E2DBD0)' }}
        >
          <div
            className="grid grid-cols-2 gap-1 p-1 rounded-lg border"
            style={{
              backgroundColor: 'var(--theme-surface, #EFEAE0)',
              borderColor: 'var(--theme-border, #E2DBD0)',
            }}
            role="tablist"
            aria-label={copy.styleMenuTitle}
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'appearance'}
              onClick={() => setActiveTab('appearance')}
              className={`min-h-[38px] py-1.5 px-3 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'appearance'
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              {copy.tabAppearance}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'typography'}
              onClick={() => setActiveTab('typography')}
              className={`min-h-[38px] py-1.5 px-3 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'typography'
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              {copy.tabTypography}
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          {/* Compact Live Specimen Card */}
          <div
            className="rounded-xl p-4 border transition-colors space-y-2"
            style={{
              backgroundColor: effectiveTheme.bgCanvas,
              borderColor: isHoverPreviewing ? effectiveTheme.secondary : effectiveTheme.border,
            }}
          >
            <div className="flex items-center justify-between gap-2 text-[11px] text-[#57534E]">
              <span
                className="inline-flex items-center gap-1.5 font-medium"
                style={{ color: effectiveTheme.accent }}
              >
                <Eye className="w-3.5 h-3.5 shrink-0" />
                {isHoverPreviewing ? t.fontStudio.livePreviewing : effectiveTheme.label}
              </span>
              <span className="truncate">
                {effectiveSite.label} · {effectiveHebrew.label}
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-3 pt-1">
              <p
                className="text-base font-medium text-[#1C1917] leading-snug"
                style={{ fontFamily: effectiveSite.displayFamily }}
              >
                Add a Little Light
              </p>
              <p
                className="font-hebrew text-lg leading-snug shrink-0"
                style={{
                  fontFamily: effectiveHebrew.cssFamily,
                  color: effectiveTheme.accent,
                }}
              >
                נֵר חֲנֻכָּה
              </p>
            </div>
          </div>

          {activeTab === 'appearance' ? (
            <>
              {/* 0. Experience Level: Simple (Beginner) vs Advanced (Expert) */}
              <div className="space-y-2.5">
                <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                  {copy.modeLabel}
                </h3>
                <div className="grid grid-cols-1 gap-2">
                  {(
                    [
                      {
                        id: 'beginner',
                        title: copy.modeBeginner,
                        desc: copy.modeBeginnerDesc,
                        icon: Compass,
                      },
                      {
                        id: 'advanced',
                        title: copy.modeAdvanced,
                        desc: copy.modeAdvancedDesc,
                        icon: Sparkles,
                      },
                    ] as const
                  ).map((opt) => {
                    const Icon = opt.icon;
                    const active = experienceMode === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onChangeExperienceMode(opt.id)}
                        aria-pressed={active}
                        className={`w-full flex items-start gap-3 px-3.5 py-3 rounded-xl border text-start transition-colors cursor-pointer touch-manipulation ${
                          active ? 'bg-white shadow-xs' : 'bg-white/50 hover:bg-white'
                        }`}
                        style={{
                          borderColor: active
                            ? 'var(--theme-accent, #1D3B6E)'
                            : 'var(--theme-border, #E2DBD0)',
                        }}
                      >
                        <span
                          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                          style={{
                            backgroundColor: active
                              ? 'var(--theme-accent, #1D3B6E)'
                              : 'var(--theme-surface, #EFEAE0)',
                            color: active ? '#F9F6F0' : '#57534E',
                          }}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-medium text-[#1C1917]">{opt.title}</span>
                            {active && (
                              <Check
                                className="w-4 h-4 shrink-0"
                                style={{ color: 'var(--theme-accent, #1D3B6E)' }}
                              />
                            )}
                          </div>
                          <p className="text-xs text-[#57534E] mt-0.5 leading-relaxed">
                            {opt.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 1. Layout Simplicity / Page View */}
              <div className="space-y-2.5">
                <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                  {copy.layoutModeTitle}
                </h3>
                <div className="grid grid-cols-1 gap-2">
                  {(
                    [
                      {
                        id: 'focused',
                        title: copy.layoutFocused,
                        desc: copy.layoutFocusedDesc,
                        icon: Layers,
                      },
                      {
                        id: 'scroll',
                        title: copy.layoutScroll,
                        desc: copy.layoutScrollDesc,
                        icon: ScrollText,
                      },
                    ] as const
                  ).map((opt) => {
                    const Icon = opt.icon;
                    const active = layoutMode === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onChangeLayoutMode(opt.id)}
                        aria-pressed={active}
                        className={`w-full flex items-start gap-3 px-3.5 py-3 rounded-xl border text-start transition-colors cursor-pointer touch-manipulation ${
                          active ? 'bg-white shadow-xs' : 'bg-white/50 hover:bg-white'
                        }`}
                        style={{
                          borderColor: active
                            ? 'var(--theme-accent, #1D3B6E)'
                            : 'var(--theme-border, #E2DBD0)',
                        }}
                      >
                        <span
                          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                          style={{
                            backgroundColor: active
                              ? 'var(--theme-accent, #1D3B6E)'
                              : 'var(--theme-surface, #EFEAE0)',
                            color: active ? '#F9F6F0' : '#57534E',
                          }}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-medium text-[#1C1917]">{opt.title}</span>
                            {active && (
                              <Check
                                className="w-4 h-4 shrink-0"
                                style={{ color: 'var(--theme-accent, #1D3B6E)' }}
                              />
                            )}
                          </div>
                          <p className="text-xs text-[#57534E] mt-0.5 leading-relaxed">
                            {opt.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Color Theme */}
              <div className="space-y-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                    {copy.colorThemeTitle}
                  </h3>
                  <span className="text-[11px] text-[#78716C]">{copy.colorThemeHint}</span>
                </div>

                <div
                  className="grid grid-cols-2 gap-2.5"
                  onMouseLeave={() => onPreviewTheme(null)}
                >
                  {SITE_THEME_ORDER.map((id) => {
                    const cfg = SITE_THEMES[id];
                    const selected = theme === id;
                    const previewed = previewTheme === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => {
                          onChangeTheme(id);
                          onPreviewTheme(null);
                        }}
                        onMouseEnter={() => onPreviewTheme(id)}
                        onFocus={() => onPreviewTheme(id)}
                        onBlur={() => onPreviewTheme(null)}
                        aria-pressed={selected}
                        className={`flex flex-col gap-2.5 p-3 rounded-xl border text-start transition-all cursor-pointer touch-manipulation ${
                          selected
                            ? 'bg-white shadow-xs'
                            : previewed
                            ? 'bg-white'
                            : 'bg-white/60 hover:bg-white'
                        }`}
                        style={{
                          borderColor: selected
                            ? cfg.accent
                            : previewed
                            ? cfg.secondary
                            : 'var(--theme-border, #E2DBD0)',
                        }}
                      >
                        <div className="flex items-center justify-between gap-2 w-full">
                          <div className="flex items-center gap-1" aria-hidden="true">
                            {cfg.swatches.map((hex, i) => (
                              <span
                                key={i}
                                className="w-4 h-4 rounded-full border border-black/15"
                                style={{ backgroundColor: hex }}
                              />
                            ))}
                          </div>
                          {selected && (
                            <Check className="w-3.5 h-3.5 shrink-0" style={{ color: cfg.accent }} />
                          )}
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-[#1C1917] leading-tight">
                            {cfg.label}
                          </p>
                          <p className="text-[11px] text-[#57534E] mt-0.5 leading-snug">
                            {cfg.note}
                          </p>
                        </div>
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
                    {effectiveScale.percent}%
                  </span>
                </div>

                <div
                  className="grid grid-cols-3 gap-1 p-1 rounded-xl border"
                  style={{
                    backgroundColor: 'var(--theme-surface, #EFEAE0)',
                    borderColor: 'var(--theme-border, #E2DBD0)',
                  }}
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
                        className={`min-h-[40px] py-2 px-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer touch-manipulation ${
                          active ? 'text-[#F9F6F0]' : 'text-[#44403C] hover:text-[#1C1917] hover:bg-white'
                        }`}
                        style={
                          active
                            ? { backgroundColor: 'var(--theme-accent, #1D3B6E)' }
                            : undefined
                        }
                      >
                        {sc.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Typography Tab: 1. Site Font */}
              <div className="space-y-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                    {t.fontStudio.siteTypography}
                  </h3>
                  <span className="text-[11px] text-[#78716C]">{t.fontStudio.headingsAndBody}</span>
                </div>

                <div className="space-y-2" onMouseLeave={() => onPreviewSiteFont(null)}>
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
                        className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border text-start transition-colors cursor-pointer touch-manipulation ${
                          isSelected || isPreviewing ? 'bg-white shadow-xs' : 'bg-white/60 hover:bg-white'
                        }`}
                        style={{
                          borderColor: isSelected
                            ? 'var(--theme-accent, #1D3B6E)'
                            : isPreviewing
                            ? 'var(--theme-secondary, #B86F14)'
                            : 'var(--theme-border, #E2DBD0)',
                        }}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span
                              className="text-sm font-semibold text-[#1C1917]"
                              style={{ fontFamily: opt.displayFamily }}
                            >
                              {opt.label}
                            </span>
                            {isSelected && (
                              <Check
                                className="w-3.5 h-3.5 shrink-0"
                                style={{ color: 'var(--theme-accent, #1D3B6E)' }}
                              />
                            )}
                          </div>
                          <span
                            className="block text-xs text-[#57534E] mt-0.5 truncate"
                            style={{ fontFamily: opt.bodyFamily }}
                          >
                            {opt.pairingLabel}
                          </span>
                        </div>
                        <span
                          className="text-lg font-semibold shrink-0"
                          style={{
                            fontFamily: opt.displayFamily,
                            color: 'var(--theme-accent, #1D3B6E)',
                          }}
                          aria-hidden="true"
                        >
                          Aa
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Typography Tab: 2. Hebrew Script */}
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
                        className={`flex flex-col justify-between gap-1.5 p-3 rounded-xl border text-start transition-colors cursor-pointer touch-manipulation ${
                          isSelected || isPreviewing ? 'bg-white shadow-xs' : 'bg-white/60 hover:bg-white'
                        }`}
                        style={{
                          borderColor: isSelected
                            ? 'var(--theme-accent, #1D3B6E)'
                            : isPreviewing
                            ? 'var(--theme-secondary, #B86F14)'
                            : 'var(--theme-border, #E2DBD0)',
                        }}
                      >
                        <div className="flex items-center justify-between gap-1 w-full">
                          <span className="text-xs font-semibold text-[#1C1917] truncate">
                            {opt.label}
                          </span>
                          {isSelected && (
                            <Check
                              className="w-3.5 h-3.5 shrink-0"
                              style={{ color: 'var(--theme-accent, #1D3B6E)' }}
                            />
                          )}
                        </div>
                        <span
                          className={`font-hebrew text-xl text-right w-full leading-snug ${opt.className}`}
                          style={{
                            fontFamily: opt.cssFamily,
                            color: 'var(--theme-accent, #1D3B6E)',
                          }}
                        >
                          חֲנֻכָּה
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div
          className="px-5 py-3.5 border-t flex items-center justify-between gap-3 shrink-0 pb-safe"
          style={{
            borderColor: 'var(--theme-border, #E2DBD0)',
            backgroundColor: 'var(--theme-surface, #EFEAE0)',
          }}
        >
          <button
            type="button"
            onClick={onResetDefaults}
            disabled={!isModified}
            className="inline-flex items-center gap-1.5 px-3 min-h-[40px] text-xs font-medium text-[#57534E] hover:text-[#1C1917] disabled:opacity-40 transition-colors cursor-pointer touch-manipulation"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {copy.resetAll}
          </button>

          <button
            type="button"
            onClick={handleClose}
            className="px-5 min-h-[40px] text-xs font-semibold text-[#F9F6F0] rounded-lg transition-colors cursor-pointer touch-manipulation"
            style={{ backgroundColor: 'var(--theme-accent, #1D3B6E)' }}
          >
            {copy.done}
          </button>
        </div>
      </div>
    </div>
  );
}
