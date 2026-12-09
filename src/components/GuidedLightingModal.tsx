import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Flame,
  Music,
  X,
} from 'lucide-react';
import { HEBREW_FONTS, HebrewFontId, NusachId } from '../data/chanukahData';
import { useLanguage } from '../i18n/LanguageContext';
import type { SiteLangId } from '../i18n/translations';
import {
  getLocalizedBlessings,
  getLocalizedHaneirot,
  getLocalizedMaozTzur,
} from '../i18n/liturgyTranslations';
import {
  FAMILY_LIT_CHANGED_EVENT,
  loadFamilyLitNights,
  markFamilyNightLit,
} from '../utils/zmanim';

interface GuidedLightingModalProps {
  isOpen: boolean;
  onClose: () => void;
  night: number;
  onChangeNight: (night: number) => void;
  nusach: NusachId;
  hebrewFont: HebrewFontId;
  onPlayMaozTzur?: () => void;
}

const COPY: Record<
  SiteLangId,
  {
    header: string;
    nightLabel: (n: number) => string;
    stepOf: (cur: number, total: number) => string;
    back: string;
    next: string;
    finish: string;
    markedLit: string;
    markTonightLit: string;
    playMaoz: string;
    swipeHint: string;
    steps: Array<{
      kicker: string;
      title: string;
      instruction: string;
    }>;
  }
> = {
  en: {
    header: 'Guided Candle-Lighting Flow',
    nightLabel: (n) => `Night ${n}`,
    stepOf: (c, t) => `Step ${c} of ${t}`,
    back: 'Previous',
    next: 'Next Step',
    finish: 'Done',
    markedLit: 'Tonight marked as lit!',
    markTonightLit: 'Mark Tonight as Lit',
    playMaoz: 'Play Maoz Tzur',
    swipeHint: 'Swipe or tap Next to move through each step',
    steps: [
      {
        kicker: 'Step 01 · Preparation',
        title: 'Place the Shamash (Helper Candle)',
        instruction:
          'Set the Shamash in its raised or distinct center holder. We light the Shamash first and use it to kindle all the Chanukah candles.',
      },
      {
        kicker: 'Step 02 · Setup (Right → Left)',
        title: 'Insert Tonight’s Candles Right to Left',
        instruction:
          'Starting from the far right side of the Menorah, place one candle for each night moving leftward. Tonight’s newest candle sits furthest to the left.',
      },
      {
        kicker: 'Step 03 · Blessings',
        title: 'Light the Shamash & Recite the Blessings',
        instruction:
          'Hold the lit Shamash in your hand and recite the blessings below before touching the flame to the Chanukah candles.',
      },
      {
        kicker: 'Step 04 · Kindling (Left → Right)',
        title: 'Kindle Left to Right & Recite Haneirot Halalu',
        instruction:
          'Always light the newest candle (furthest left) first, then move rightward. After lighting the first candle, recite Haneirot Halalu.',
      },
      {
        kicker: 'Step 05 · Celebration',
        title: 'Sing Maoz Tzur & Enjoy the Lights',
        instruction:
          'Place the Shamash in its holder, pause to gaze at the flames, sing Maoz Tzur together, and record tonight in your family lighting log.',
      },
    ],
  },
  he: {
    header: 'מדריך הדלקה מודרך צעד אחר צעד',
    nightLabel: (n) => `לילה ${n}`,
    stepOf: (c, t) => `שלב ${c} מתוך ${t}`,
    back: 'הקודם',
    next: 'לשלב הבא',
    finish: 'סיום',
    markedLit: 'הלילה סומן כהודלק!',
    markTonightLit: 'סימון ההדלקה להערב',
    playMaoz: 'נגן מעוז צור',
    swipeHint: 'החליקו או לחצו להמשך בין השלבים',
    steps: [
      {
        kicker: 'שלב 01 · הכנה',
        title: 'מניחים את השמש',
        instruction:
          'מניחים את השמש במקומו המוגבה או הנפרד. בעזרת השמש מדליקים את נרות החנוכה.',
      },
      {
        kicker: 'שלב 02 · סידור (מימין לשמאל)',
        title: 'מסדרים את הנרות מימין לשמאל',
        instruction:
          'מתחילים מהקצה הימני של החנוכייה ומוסיפים נר לכל לילה לכיוון שמאל. הנר החדש של הערב נמצא הכי משמאל.',
      },
      {
        kicker: 'שלב 03 · ברכות',
        title: 'מדליקים את השמש ומברכים',
        instruction:
          'אוחזים בשמש הדלוק ומברכים את הברכות לפני הדלקת נרות החנוכה.',
      },
      {
        kicker: 'שלב 04 · הדלקה (משמאל לימין)',
        title: 'מדליקים משמאל לימין ואומרים הנרות הללו',
        instruction:
          'מדליקים תחילה את הנר החדש (השמאלי ביותר) ופונים ימינה. לאחר הנר הראשון אומרים "הנרות הללו".',
      },
      {
        kicker: 'שלב 05 · שמחה ושירה',
        title: 'שרים מעוז צור ונהנים מהאור',
        instruction:
          'מניחים את השמש במקומו, מתבוננים באור הנרות, שרים מעוז צור ומסמנים את ההדלקה המשפחתית.',
      },
    ],
  },
  fr: {
    header: 'Allumage guidé étape par étape',
    nightLabel: (n) => `Nuit ${n}`,
    stepOf: (c, t) => `Étape ${c} sur ${t}`,
    back: 'Précédent',
    next: 'Suivant',
    finish: 'Terminer',
    markedLit: 'Allumage enregistré !',
    markTonightLit: 'Marquer ce soir comme allumé',
    playMaoz: 'Écouter Maoz Tsour',
    swipeHint: 'Glissez ou appuyez sur Suivant pour continuer',
    steps: [
      {
        kicker: 'Étape 01 · Préparation',
        title: 'Placer le Chamach',
        instruction:
          'Placez le Chamach (bougie serviteur) sur son support surélevé ou distinct. Il sert à allumer les bougies de Hanoukka.',
      },
      {
        kicker: 'Étape 02 · Placement (Droite → Gauche)',
        title: 'Disposer les bougies de droite à gauche',
        instruction:
          'En partant de l’extrême droite de la Ménorah, placez une bougie par nuit vers la gauche. La nouvelle bougie est la plus à gauche.',
      },
      {
        kicker: 'Étape 03 · Bénédictions',
        title: 'Allumer le Chamach et réciter les bénédictions',
        instruction:
          'Tenez le Chamach allumé et récitez les bénédictions ci-dessous avant d’allumer les bougies de Hanoukka.',
      },
      {
        kicker: 'Étape 04 · Allumage (Gauche → Droite)',
        title: 'Allumer de gauche à droite & réciter Hanérot Halálou',
        instruction:
          'Allumez toujours la bougie la plus à gauche en premier, puis allez vers la droite. Récitez Hanérot Halálou après la première bougie.',
      },
      {
        kicker: 'Étape 05 · Chant',
        title: 'Chanter Maoz Tsour & célébrer',
        instruction:
          'Reposez le Chamach, contemplez la lumière, chantez Maoz Tsour et cochez cette nuit dans votre suivi familial.',
      },
    ],
  },
  es: {
    header: 'Guía paso a paso del encendido',
    nightLabel: (n) => `Noche ${n}`,
    stepOf: (c, t) => `Paso ${c} de ${t}`,
    back: 'Anterior',
    next: 'Siguiente',
    finish: 'Listo',
    markedLit: '¡Noche marcada como encendida!',
    markTonightLit: 'Marcar esta noche como encendida',
    playMaoz: 'Escuchar Maoz Tzur',
    swipeHint: 'Desliza o toca Siguiente para avanzar',
    steps: [
      {
        kicker: 'Paso 01 · Preparación',
        title: 'Coloca el Shamash (vela auxiliar)',
        instruction:
          'Coloca el Shamash en su soporte elevado o separado. Lo encendemos primero para encender con él las velas de Jánuka.',
      },
      {
        kicker: 'Paso 02 · Colocación (Derecha → Izquierda)',
        title: 'Coloca las velas de derecha a izquierda',
        instruction:
          'Empezando por el extremo derecho de la Janukiá, añade una vela por cada noche hacia la izquierda.',
      },
      {
        kicker: 'Paso 03 · Bendiciones',
        title: 'Enciende el Shamash y recita las bendiciones',
        instruction:
          'Sostén el Shamash encendido y recita las bendiciones antes de encender las velas de Jánuka.',
      },
      {
        kicker: 'Paso 04 · Encendido (Izquierda → Derecha)',
        title: 'Enciende de izquierda a derecha y recita Haneirot Halalu',
        instruction:
          'Enciende primero la vela más nueva (extremo izquierdo) y avanza hacia la derecha. Tras la primera vela, recita Haneirot Halalu.',
      },
      {
        kicker: 'Paso 05 · Celebración',
        title: 'Canta Maoz Tzur y disfruta la luz',
        instruction:
          'Coloca el Shamash en su lugar, contempla las llamas, canta Maoz Tzur y registra esta noche en tu seguimiento familiar.',
      },
    ],
  },
  ru: {
    header: 'Пошаговое руководство по зажиганию',
    nightLabel: (n) => `Ночь ${n}`,
    stepOf: (c, t) => `Шаг ${c} из ${t}`,
    back: 'Назад',
    next: 'Далее',
    finish: 'Готово',
    markedLit: 'Эта ночь отмечена!',
    markTonightLit: 'Отметить сегодняшнее зажигание',
    playMaoz: 'Включить «Маоз Цур»',
    swipeHint: 'Свайпайте или нажимайте «Далее»',
    steps: [
      {
        kicker: 'Шаг 01 · Подготовка',
        title: 'Поставьте шамаш (служебную свечу)',
        instruction:
          'Установите шамаш на отдельное или приподнятое место. От него зажигают все ханукальные свечи.',
      },
      {
        kicker: 'Шаг 02 · Расстановка (Справа → Налево)',
        title: 'Установите свечи справа налево',
        instruction:
          'Начиная с правого края ханукии, поставьте по одной свече за каждую ночь, двигаясь влево. Новая свеча — крайняя слева.',
      },
      {
        kicker: 'Шаг 03 · Благословения',
        title: 'Зажгите шамаш и произнесите благословения',
        instruction:
          'Держа зажжённый шамаш в руке, прочтите благословения ниже перед тем, как зажигать основные свечи.',
      },
      {
        kicker: 'Шаг 04 · Зажигание (Слева → Направо)',
        title: 'Зажгите слева направо и прочтите «Анерот алалу»',
        instruction:
          'Всегда начинайте с самой новой (крайней левой) свечи и двигайтесь вправо. После первой свечи прочтите «Анерот алалу».',
      },
      {
        kicker: 'Шаг 05 · Праздник',
        title: 'Спойте «Маоз Цур» и отметьте вечер',
        instruction:
          'Поставьте шамаш на место, полюбуйтесь огнями, спойте «Маоз Цур» всей семьёй и отметьте эту ночь в семейном трекере.',
      },
    ],
  },
};

export function GuidedLightingModal({
  isOpen,
  onClose,
  night,
  onChangeNight,
  nusach,
  hebrewFont,
  onPlayMaozTzur,
}: GuidedLightingModalProps) {
  const { lang, langMeta } = useLanguage();
  const copy = COPY[lang] ?? COPY.en;
  const isRtl = langMeta.dir === 'rtl';

  const [step, setStep] = useState(0);
  const [litNights, setLitNights] = useState<number[]>(() => loadFamilyLitNights());
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setStep(0);
    setLitNights(loadFamilyLitNights());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setStep((s) => Math.min(4, s + 1));
      if (e.key === 'ArrowLeft') setStep((s) => Math.max(0, s - 1));
    };
    const onLitChange = () => setLitNights(loadFamilyLitNights());

    window.addEventListener('keydown', onKey);
    window.addEventListener(FAMILY_LIT_CHANGED_EVENT, onLitChange);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener(FAMILY_LIT_CHANGED_EVENT, onLitChange);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const hebrewFontClass = HEBREW_FONTS[hebrewFont].className;
  const blessings = getLocalizedBlessings(nusach, lang).filter(
    (b) => !b.onlyNightOne || night === 1
  );
  const haneirot = getLocalizedHaneirot(nusach, lang);
  const maozData = getLocalizedMaozTzur(lang);
  const maoz = maozData.stanzas[0];
  const isTonightMarked = litNights.includes(night);
  const currentMeta = copy.steps[step];

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const startX = touchStartXRef.current;
    touchStartXRef.current = null;
    if (startX === null) return;
    const endX = e.changedTouches[0]?.clientX ?? startX;
    const dx = endX - startX;
    if (Math.abs(dx) < 48) return;
    const forward = isRtl ? dx > 0 : dx < 0;
    if (forward) {
      setStep((s) => Math.min(4, s + 1));
    } else {
      setStep((s) => Math.max(0, s - 1));
    }
  };

  return (
    <div
      className={`no-print fixed inset-0 z-50 bg-[#111D36]/65 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 ${hebrewFontClass}`}
      role="dialog"
      aria-modal="true"
      aria-label={copy.header}
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-2xl max-h-[92vh] rounded-t-3xl sm:rounded-2xl bg-[#F9F6F0] border border-[#E2DBD0] shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Top Bar */}
        <div className="px-5 py-4 bg-white border-b border-[#E2DBD0] flex items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <p className="text-[11px] font-medium tracking-wider uppercase text-[#B86F14]">
              {copy.header} · {copy.nightLabel(night)}
            </p>
            <p className="text-xs text-[#57534E] mt-0.5">{copy.stepOf(step + 1, 5)}</p>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={night}
              onChange={(e) => onChangeNight(Number(e.target.value))}
              aria-label={copy.nightLabel(night)}
              className="px-2.5 min-h-[38px] text-xs font-medium rounded-lg border border-[#D6CEBE] bg-[#F9F6F0] text-[#1C1917] cursor-pointer"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <option key={n} value={n}>
                  {copy.nightLabel(n)}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-[#57534E] hover:text-[#1C1917] hover:bg-black/5 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 5-Step Progress Indicator */}
        <div className="px-5 pt-3 pb-1 bg-white border-b border-[#EFEAE0] shrink-0">
          <div className="grid grid-cols-5 gap-1.5">
            {[0, 1, 2, 3, 4].map((idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setStep(idx)}
                aria-label={copy.stepOf(idx + 1, 5)}
                className="py-1.5 cursor-pointer"
              >
                <span
                  className={`block h-1.5 rounded-full transition-colors ${
                    idx <= step ? 'bg-[#1D3B6E]' : 'bg-[#E2DBD0]'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Step Body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-6 space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B86F14]">
              {currentMeta.kicker}
            </p>
            <h3 className="mt-1 text-xl sm:text-2xl font-serif font-medium text-[#1C1917]">
              {currentMeta.title}
            </h3>
            <p className="mt-2 text-sm sm:text-base text-[#44403C] leading-relaxed">
              {currentMeta.instruction}
            </p>
          </div>

          {/* Visual Mini Menorah Candle Diagram for Steps 0, 1, 3 */}
          {(step === 0 || step === 1 || step === 3) && (
            <div className="rounded-2xl bg-[#111D36] text-[#F9F6F0] px-4 py-5 space-y-3">
              <div className="flex items-end justify-center gap-2 sm:gap-3" dir="ltr">
                {[8, 7, 6, 5].map((pos) => {
                  const active = pos <= night;
                  const lit = step === 3 && active;
                  return (
                    <div key={pos} className="flex flex-col items-center gap-1">
                      <Flame
                        className={`w-4 h-4 transition-opacity ${
                          lit ? 'text-[#F59E0B] opacity-100' : 'opacity-0'
                        }`}
                      />
                      <span
                        className={`w-2.5 h-10 rounded-t-sm transition-colors ${
                          active ? 'bg-[#F9F6F0]' : 'bg-white/15'
                        }`}
                      />
                      <span className="text-[10px] font-mono text-[#94A3B8] tabular-nums">
                        {pos}
                      </span>
                    </div>
                  );
                })}
                {/* Shamash */}
                <div className="flex flex-col items-center gap-1 mx-1.5">
                  <Flame
                    className={`w-5 h-5 ${
                      step >= 2 ? 'text-[#FBBF24]' : 'text-[#F59E0B]/70'
                    }`}
                  />
                  <span className="w-3 h-14 rounded-t-sm bg-[#E89B2D]" />
                  <span className="text-[10px] font-mono text-[#FDE68A]">S</span>
                </div>
                {[4, 3, 2, 1].map((pos) => {
                  const active = pos <= night;
                  const lit = step === 3 && active;
                  return (
                    <div key={pos} className="flex flex-col items-center gap-1">
                      <Flame
                        className={`w-4 h-4 transition-opacity ${
                          lit ? 'text-[#F59E0B] opacity-100' : 'opacity-0'
                        }`}
                      />
                      <span
                        className={`w-2.5 h-10 rounded-t-sm transition-colors ${
                          active ? 'bg-[#F9F6F0]' : 'bg-white/15'
                        }`}
                      />
                      <span className="text-[10px] font-mono text-[#94A3B8] tabular-nums">
                        {pos}
                      </span>
                    </div>
                  );
                })}
              </div>
              <p className="text-center text-xs text-[#CBD5E1]">
                {step === 0
                  ? 'S = Shamash'
                  : step === 1
                    ? `1 → ${night} (Right to Left)`
                    : `${night} → 1 (Left to Right)`}
              </p>
            </div>
          )}

          {/* Step 2: Tonight's Blessings */}
          {step === 2 && (
            <div className="space-y-4">
              {blessings.map((b, idx) => (
                <div
                  key={b.id}
                  className="rounded-xl bg-white border border-[#E2DBD0] p-4 sm:p-5 space-y-2"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#B86F14]">
                    0{idx + 1} · {b.title}
                  </p>
                  <p className="font-hebrew text-2xl sm:text-3xl leading-[1.9] text-[#1C1917]" dir="rtl">
                    {b.hebrew}
                  </p>
                  <p className="text-sm italic text-[#1D3B6E]" dir="ltr">
                    {b.transliteration}
                  </p>
                  {b.translation && (
                    <p className="text-sm text-[#44403C] leading-relaxed">{b.translation}</p>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Step 3: Haneirot Halalu */}
          {step === 3 && (
            <div className="rounded-xl bg-white border border-[#E2DBD0] p-4 sm:p-5 space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B86F14]">
                {haneirot.title}
              </p>
              <p className="font-hebrew text-xl sm:text-2xl leading-[1.9] text-[#1C1917]" dir="rtl">
                {haneirot.hebrew}
              </p>
              <p className="text-sm italic text-[#1D3B6E]" dir="ltr">
                {haneirot.transliteration}
              </p>
              {haneirot.translation && (
                <p className="text-sm text-[#44403C] leading-relaxed">{haneirot.translation}</p>
              )}
            </div>
          )}

          {/* Step 4: Maoz Tzur + Mark Tonight Lit */}
          {step === 4 && (
            <div className="space-y-4">
              {maoz && (
                <div className="rounded-xl bg-white border border-[#E2DBD0] p-4 sm:p-5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#B86F14]">
                      {maozData.title} · {maoz.label}
                    </p>
                    {onPlayMaozTzur && (
                      <button
                        type="button"
                        onClick={() => {
                          onPlayMaozTzur();
                          onClose();
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] cursor-pointer"
                      >
                        <Music className="w-3.5 h-3.5" />
                        <span>{copy.playMaoz}</span>
                      </button>
                    )}
                  </div>
                  <p className="font-hebrew text-xl sm:text-2xl leading-[1.9] text-[#1C1917]" dir="rtl">
                    {maoz.hebrew}
                  </p>
                  <p className="text-sm italic text-[#1D3B6E]" dir="ltr">
                    {maoz.transliteration}
                  </p>
                  {maoz.translation && (
                    <p className="text-sm text-[#44403C] leading-relaxed">{maoz.translation}</p>
                  )}
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  const next = markFamilyNightLit(night);
                  setLitNights(next);
                }}
                className={`w-full min-h-[48px] px-4 py-3 rounded-xl font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  isTonightMarked
                    ? 'bg-[#B86F14] text-white'
                    : 'bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D]'
                }`}
              >
                <Check className="w-4 h-4" />
                <span>{isTonightMarked ? copy.markedLit : copy.markTonightLit}</span>
              </button>
            </div>
          )}

          <p className="text-[11px] text-[#78716C] text-center">{copy.swipeHint}</p>
        </div>

        {/* Footer Stepper Controls */}
        <div className="px-5 py-3.5 bg-white border-t border-[#E2DBD0] flex items-center justify-between gap-3 shrink-0 pb-safe">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className="inline-flex items-center gap-1.5 px-4 min-h-[44px] rounded-xl border border-[#D6CEBE] bg-white text-sm font-medium text-[#1C1917] disabled:opacity-40 cursor-pointer"
          >
            <ArrowLeft className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
            <span>{copy.back}</span>
          </button>

          {step < 4 ? (
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(4, s + 1))}
              className="inline-flex items-center gap-1.5 px-5 min-h-[44px] rounded-xl bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] text-sm font-medium cursor-pointer"
            >
              <span>{copy.next}</span>
              <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-5 min-h-[44px] rounded-xl bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] text-sm font-medium cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>{copy.finish}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
