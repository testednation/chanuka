import { useEffect, useRef, useState } from 'react';
import { Flame, Minus, Plus, Sun, X, Eye, Moon } from 'lucide-react';
import { HEBREW_FONTS, HebrewFontId, NusachId } from '../data/chanukahData';
import { useLanguage } from '../i18n/LanguageContext';
import type { SiteLangId } from '../i18n/translations';
import {
  getLocalizedBlessings,
  getLocalizedHaneirot,
  getLocalizedNusachInfo,
} from '../i18n/liturgyTranslations';
import { ShareModuleButton } from './ShareModuleButton';

interface AtTheMenorahModalProps {
  isOpen: boolean;
  onClose: () => void;
  night: number;
  onChangeNight: (night: number) => void;
  nusach: NusachId;
  hebrewFont: HebrewFontId;
  includeShehecheyanu: boolean;
  onToggleShehecheyanu: () => void;
}

type CandleContrastTheme = 'midnight' | 'candlelight';

const MODAL_COPY: Record<
  SiteLangId,
  {
    title: string;
    nightLabel: (n: number) => string;
    screenAwake: string;
    shehecheyanu: string;
    translit: string;
    translation: string;
    afterFirstCandle: string;
    close: string;
    compact: string;
    comfortable: string;
    largePrint: string;
    midnightTheme: string;
    candlelightTheme: string;
    pinchHint: string;
  }
> = {
  en: {
    title: 'At the Menorah — Candlelight Reading Mode',
    nightLabel: (n) => `Night ${n}`,
    screenAwake: 'Screen stays awake',
    shehecheyanu: 'Shehecheyanu',
    translit: 'Transliteration',
    translation: 'Translation',
    afterFirstCandle: 'Recite after kindling the first candle',
    close: 'Close',
    compact: 'Compact',
    comfortable: 'Comfortable',
    largePrint: 'Large Print',
    midnightTheme: 'Midnight',
    candlelightTheme: 'Warm Candlelight',
    pinchHint: 'Pinch to zoom text',
  },
  he: {
    title: 'ליד החנוכייה — מצב קריאה לילי',
    nightLabel: (n) => `לילה ${n}`,
    screenAwake: 'המסך נשאר דלוק',
    shehecheyanu: 'שהחיינו',
    translit: 'תעתיק',
    translation: 'תרגום',
    afterFirstCandle: 'אומרים לאחר הדלקת הנר הראשון',
    close: 'סגירה',
    compact: 'קומפקטי',
    comfortable: 'נוח',
    largePrint: 'אותיות גדולות',
    midnightTheme: 'כחול לילה',
    candlelightTheme: 'אור נרות חם',
    pinchHint: 'ניתן להגדיל בצביטה',
  },
  fr: {
    title: 'Devant la Ménorah — Mode lecture nocturne',
    nightLabel: (n) => `Nuit ${n}`,
    screenAwake: 'Écran maintenu allumé',
    shehecheyanu: 'Chéhé’héyanou',
    translit: 'Phonétique',
    translation: 'Traduction',
    afterFirstCandle: 'À réciter après la première bougie',
    close: 'Fermer',
    compact: 'Compact',
    comfortable: 'Confort',
    largePrint: 'Grands caractères',
    midnightTheme: 'Minuit',
    candlelightTheme: 'Lueur chaude',
    pinchHint: 'Pincez pour zoomer',
  },
  es: {
    title: 'Junto a la Janukiá — Modo lectura nocturna',
    nightLabel: (n) => `Noche ${n}`,
    screenAwake: 'Pantalla siempre activa',
    shehecheyanu: 'Shehejeyanu',
    translit: 'Fonética',
    translation: 'Traducción',
    afterFirstCandle: 'Recitar tras encender la primera vela',
    close: 'Cerrar',
    compact: 'Compacto',
    comfortable: 'Cómodo',
    largePrint: 'Letra grande',
    midnightTheme: 'Medianoche',
    candlelightTheme: 'Luz cálida',
    pinchHint: 'Pellizca para ampliar',
  },
  ru: {
    title: 'У Ханукии — Ночной режим чтения',
    nightLabel: (n) => `Ночь ${n}`,
    screenAwake: 'Экран не гаснет',
    shehecheyanu: 'Шегехеяну',
    translit: 'Транслитерация',
    translation: 'Перевод',
    afterFirstCandle: 'Читают после зажигания первой свечи',
    close: 'Закрыть',
    compact: 'Компактный',
    comfortable: 'Обычный',
    largePrint: 'Крупный шрифт',
    midnightTheme: 'Ночной синий',
    candlelightTheme: 'Тёплый свет свечи',
    pinchHint: 'Увеличивайте текст жестом двумя пальцами',
  },
};

export function AtTheMenorahModal({
  isOpen,
  onClose,
  night,
  onChangeNight,
  nusach,
  hebrewFont,
  includeShehecheyanu,
  onToggleShehecheyanu,
}: AtTheMenorahModalProps) {
  const { lang } = useLanguage();
  const copy = MODAL_COPY[lang] ?? MODAL_COPY.en;

  const [zoomScale, setZoomScale] = useState<number>(1.1); // 0.85 to 1.65 (supports presets + pinch-to-zoom)
  const [contrastTheme, setContrastTheme] = useState<CandleContrastTheme>('candlelight');
  const [showTranslit, setShowTranslit] = useState<boolean>(true);
  const [showTranslation, setShowTranslation] = useState<boolean>(lang !== 'he');
  const [wakeLocked, setWakeLocked] = useState<boolean>(false);

  const pinchStartDistRef = useRef<number | null>(null);
  const pinchStartScaleRef = useRef<number>(1.1);

  // Screen Wake Lock API: keep screen lit while standing beside the menorah
  useEffect(() => {
    if (!isOpen) return;

    let sentinel: { release: () => Promise<void> } | null = null;
    let active = true;

    const acquire = async () => {
      try {
        const nav = navigator as Navigator & {
          wakeLock?: { request: (type: 'screen') => Promise<{ release: () => Promise<void> }> };
        };
        if (nav.wakeLock) {
          const lock = await nav.wakeLock.request('screen');
          if (active) {
            sentinel = lock;
            setWakeLocked(true);
          } else {
            await lock.release();
          }
        }
      } catch {
        setWakeLocked(false);
      }
    };

    acquire();

    const onVisChange = () => {
      if (document.visibilityState === 'visible' && active) {
        acquire();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('visibilitychange', onVisChange);
    window.addEventListener('keydown', onKeyDown);

    return () => {
      active = false;
      setWakeLocked(false);
      document.removeEventListener('visibilitychange', onVisChange);
      window.removeEventListener('keydown', onKeyDown);
      if (sentinel) {
        sentinel.release().catch(() => {});
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const localizedNusach = getLocalizedNusachInfo(nusach, lang);
  const localizedBlessings = getLocalizedBlessings(nusach, lang).filter(
    (b) => !b.onlyNightOne || includeShehecheyanu
  );
  const localizedHaneirot = getLocalizedHaneirot(nusach, lang);
  const hebrewFontClass = HEBREW_FONTS[hebrewFont].className;

  const isWarm = contrastTheme === 'candlelight';

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      pinchStartDistRef.current = Math.hypot(dx, dy);
      pinchStartScaleRef.current = zoomScale;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && pinchStartDistRef.current) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      const ratio = dist / pinchStartDistRef.current;
      const clamped = Math.max(0.85, Math.min(1.65, Number((pinchStartScaleRef.current * ratio).toFixed(2))));
      setZoomScale(clamped);
    }
  };

  const handleTouchEnd = () => {
    pinchStartDistRef.current = null;
  };

  const hebrewStyle = {
    fontSize: `${(1.95 * zoomScale).toFixed(3)}rem`,
    lineHeight: 1.95,
  };
  const translitStyle = {
    fontSize: `${(1.02 * zoomScale).toFixed(3)}rem`,
    lineHeight: 1.75,
  };
  const translationStyle = {
    fontSize: `${(1.0 * zoomScale).toFixed(3)}rem`,
    lineHeight: 1.75,
  };

  return (
    <div
      className={`no-print fixed inset-0 z-50 flex flex-col transition-colors ${hebrewFontClass} ${
        isWarm ? 'bg-[#130D07] text-[#FDE9C4]' : 'bg-[#0A1324] text-[#FBF8F1]'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label={copy.title}
    >
      {/* Top Candlelight Control Bar */}
      <div
        className={`shrink-0 px-4 sm:px-6 py-3.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 ${
          isWarm ? 'bg-[#0D0804]' : 'bg-[#070E1C]'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <Flame className="w-5 h-5 text-[#F59E0B] shrink-0" />
          <div className="min-w-0">
            <h2 className="font-serif text-base sm:text-lg font-medium text-[#FFFDF7] truncate">
              {copy.title}
            </h2>
            <p className="text-xs text-[#CBD5E1]/80 flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <span>{localizedNusach.label}</span>
              {wakeLocked && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-[#FDE68A]">
                    <Sun className="w-3 h-3" />
                    {copy.screenAwake}
                  </span>
                </>
              )}
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span className="hidden sm:inline">{copy.pinchHint}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Warm Candlelight vs Midnight Contrast Toggle */}
          <button
            type="button"
            onClick={() => setContrastTheme((c) => (c === 'candlelight' ? 'midnight' : 'candlelight'))}
            className="inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-lg border border-white/15 bg-white/5 hover:bg-white/15 text-xs font-medium text-[#FDE68A] transition-colors cursor-pointer whitespace-nowrap"
          >
            {isWarm ? <Flame className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            <span>{isWarm ? copy.candlelightTheme : copy.midnightTheme}</span>
          </button>

          <ShareModuleButton
            target={{ chapter: 'siddur', sub: 'night-mode', night }}
            title={`${copy.title} (${copy.nightLabel(night)})`}
            variant="dark"
          />

          {/* Font size controls */}
          <div className="inline-flex items-center rounded-lg border border-white/15 bg-white/5 p-0.5">
            <button
              type="button"
              onClick={() => setZoomScale((s) => Math.max(0.85, Number((s - 0.1).toFixed(2))))}
              disabled={zoomScale <= 0.85}
              aria-label="Decrease text size"
              className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-md text-[#CBD5E1] hover:text-white hover:bg-white/10 disabled:opacity-35 cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="px-2 text-xs font-mono tabular-nums text-[#FDE68A] select-none">
              {Math.round(zoomScale * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoomScale((s) => Math.min(1.65, Number((s + 0.1).toFixed(2))))}
              disabled={zoomScale >= 1.65}
              aria-label="Increase text size"
              className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-md text-[#CBD5E1] hover:text-white hover:bg-white/10 disabled:opacity-35 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="inline-flex items-center gap-1.5 px-3 min-h-[40px] rounded-lg bg-white/10 hover:bg-white/20 text-sm font-medium text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
            <span className="hidden sm:inline">{copy.close}</span>
          </button>
        </div>
      </div>

      {/* Quick Night, Reading Presets & Layer Bar */}
      <div
        className={`shrink-0 px-4 sm:px-6 py-2.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 ${
          isWarm ? 'bg-[#1A120A]' : 'bg-[#0D1930]'
        }`}
      >
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => onChangeNight(n)}
              className={`min-w-[36px] min-h-[36px] px-2.5 text-xs font-semibold rounded-lg tabular-nums transition-colors cursor-pointer ${
                night === n
                  ? 'bg-[#D98218] text-[#111827]'
                  : 'bg-white/5 text-[#CBD5E1] hover:bg-white/10'
              }`}
            >
              {n}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          {/* One-tap Reading Size Presets */}
          <div className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 p-0.5">
            {(
              [
                { label: copy.compact, scale: 0.9 },
                { label: copy.comfortable, scale: 1.1 },
                { label: copy.largePrint, scale: 1.4 },
              ] as const
            ).map((preset) => {
              const active = Math.abs(zoomScale - preset.scale) < 0.06;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setZoomScale(preset.scale)}
                  className={`px-2 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active ? 'bg-[#D98218] text-[#111827]' : 'text-[#CBD5E1] hover:text-white'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          {night > 1 && (
            <button
              type="button"
              onClick={onToggleShehecheyanu}
              className={`px-2.5 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                includeShehecheyanu
                  ? 'bg-[#D98218]/20 border-[#F59E0B] text-[#FDE68A]'
                  : 'border-white/15 text-[#94A3B8] hover:text-white'
              }`}
            >
              + {copy.shehecheyanu}
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowTranslit((v) => !v)}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border transition-colors cursor-pointer ${
              showTranslit
                ? 'bg-white/12 border-white/30 text-white'
                : 'border-white/15 text-[#94A3B8] hover:text-white'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            {copy.translit}
          </button>
          {lang !== 'he' && (
            <button
              type="button"
              onClick={() => setShowTranslation((v) => !v)}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                showTranslation
                  ? 'bg-white/12 border-white/30 text-white'
                  : 'border-white/15 text-[#94A3B8] hover:text-white'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              {copy.translation}
            </button>
          )}
        </div>
      </div>

      {/* Main High-Contrast Candlelight Reading Canvas (Supports 2-Finger Pinch-to-Zoom) */}
      <div
        className="flex-1 overflow-y-auto px-5 sm:px-8 py-8 sm:py-10"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className="max-w-3xl mx-auto space-y-10 pb-12">
          {/* Tonight's Blessings */}
          {localizedBlessings.map((blessing, idx) => (
            <article
              key={blessing.id}
              className="pb-8 border-b border-white/12 space-y-4"
            >
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-xs sm:text-sm font-medium tracking-wider uppercase text-[#F59E0B]">
                  0{idx + 1} · {blessing.title}
                </p>
                <span className="text-xs text-[#94A3B8]">{copy.nightLabel(night)}</span>
              </div>

              <p
                className={`font-hebrew ${isWarm ? 'text-[#FFF6E5]' : 'text-[#FFFDF7]'}`}
                style={hebrewStyle}
                dir="rtl"
              >
                {blessing.hebrew}
              </p>

              {showTranslit && (
                <p
                  className="text-[#FDE68A]/90 italic"
                  style={translitStyle}
                  dir="ltr"
                >
                  {blessing.transliteration}
                </p>
              )}

              {showTranslation && blessing.translation && (
                <p
                  className={isWarm ? 'text-[#E7D3B4]' : 'text-[#CBD5E1]'}
                  style={translationStyle}
                >
                  {blessing.translation}
                </p>
              )}
            </article>
          ))}

          {/* Haneirot Halalu */}
          <article className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-xs sm:text-sm font-medium tracking-wider uppercase text-[#F59E0B]">
                {localizedHaneirot.title}
              </p>
              <span className="text-xs text-[#94A3B8]">{copy.afterFirstCandle}</span>
            </div>

            <p
              className={`font-hebrew ${isWarm ? 'text-[#FFF6E5]' : 'text-[#FFFDF7]'}`}
              style={hebrewStyle}
              dir="rtl"
            >
              {localizedHaneirot.hebrew}
            </p>

            {showTranslit && (
              <p
                className="text-[#FDE68A]/90 italic"
                style={translitStyle}
                dir="ltr"
              >
                {localizedHaneirot.transliteration}
              </p>
            )}

            {showTranslation && localizedHaneirot.translation && (
              <p
                className={isWarm ? 'text-[#E7D3B4]' : 'text-[#CBD5E1]'}
                style={translationStyle}
              >
                {localizedHaneirot.translation}
              </p>
            )}
          </article>
        </div>
      </div>
    </div>
  );
}
