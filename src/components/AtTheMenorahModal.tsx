import { useEffect, useState } from 'react';
import { Flame, Minus, Plus, Sun, X, Eye } from 'lucide-react';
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

  const [scaleStep, setScaleStep] = useState<number>(1); // 0 = normal, 1 = large, 2 = xl
  const [showTranslit, setShowTranslit] = useState<boolean>(true);
  const [showTranslation, setShowTranslation] = useState<boolean>(lang !== 'he');
  const [wakeLocked, setWakeLocked] = useState<boolean>(false);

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

  const hebrewSizeClass =
    scaleStep === 0
      ? 'text-2xl sm:text-3xl leading-[1.95]'
      : scaleStep === 1
      ? 'text-3xl sm:text-4xl leading-[1.95]'
      : 'text-4xl sm:text-5xl leading-[1.9]';

  const translitSizeClass =
    scaleStep === 0 ? 'text-sm sm:text-base' : scaleStep === 1 ? 'text-base sm:text-lg' : 'text-lg sm:text-xl';

  return (
    <div
      className={`no-print fixed inset-0 z-50 bg-[#0A1324] text-[#FBF8F1] flex flex-col ${hebrewFontClass}`}
      role="dialog"
      aria-modal="true"
      aria-label={copy.title}
    >
      {/* Top Candlelight Control Bar */}
      <div className="shrink-0 px-4 sm:px-6 py-3.5 border-b border-white/10 bg-[#070E1C] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <Flame className="w-5 h-5 text-[#F59E0B] shrink-0" />
          <div className="min-w-0">
            <h2 className="font-serif text-base sm:text-lg font-medium text-[#FBF8F1] truncate">
              {copy.title}
            </h2>
            <p className="text-xs text-[#94A3B8] flex items-center gap-2">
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
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <ShareModuleButton
            target={{ chapter: 'siddur', sub: 'night-mode', night }}
            title={`${copy.title} (${copy.nightLabel(night)})`}
            variant="dark"
          />

          {/* Font size controls */}
          <div className="inline-flex items-center rounded-lg border border-white/15 bg-white/5 p-0.5">
            <button
              type="button"
              onClick={() => setScaleStep((s) => Math.max(0, s - 1))}
              disabled={scaleStep === 0}
              aria-label="Decrease text size"
              className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-md text-[#CBD5E1] hover:text-white hover:bg-white/10 disabled:opacity-35 cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="px-2 text-xs font-mono text-[#FDE68A] select-none">A</span>
            <button
              type="button"
              onClick={() => setScaleStep((s) => Math.min(2, s + 1))}
              disabled={scaleStep === 2}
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

      {/* Quick Night & Layer Bar */}
      <div className="shrink-0 px-4 sm:px-6 py-2.5 border-b border-white/10 bg-[#0D1930] flex flex-wrap items-center justify-between gap-3">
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

      {/* Main High-Contrast Candlelight Reading Canvas */}
      <div className="flex-1 overflow-y-auto px-5 sm:px-8 py-8 sm:py-10">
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

              <p className={`font-hebrew text-[#FFFDF7] ${hebrewSizeClass}`} dir="rtl">
                {blessing.hebrew}
              </p>

              {showTranslit && (
                <p
                  className={`text-[#FDE68A]/90 italic leading-relaxed ${translitSizeClass}`}
                  dir="ltr"
                >
                  {blessing.transliteration}
                </p>
              )}

              {showTranslation && blessing.translation && (
                <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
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

            <p className={`font-hebrew text-[#FFFDF7] ${hebrewSizeClass}`} dir="rtl">
              {localizedHaneirot.hebrew}
            </p>

            {showTranslit && (
              <p
                className={`text-[#FDE68A]/90 italic leading-relaxed ${translitSizeClass}`}
                dir="ltr"
              >
                {localizedHaneirot.transliteration}
              </p>
            )}

            {showTranslation && localizedHaneirot.translation && (
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                {localizedHaneirot.translation}
              </p>
            )}
          </article>
        </div>
      </div>
    </div>
  );
}
