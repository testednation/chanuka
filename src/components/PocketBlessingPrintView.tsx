import { useEffect, useState } from 'react';
import { NusachId } from '../data/chanukahData';
import { useLanguage } from '../i18n/LanguageContext';
import type { SiteLangId } from '../i18n/translations';
import {
  getLocalizedBlessings,
  getLocalizedHaneirot,
  getLocalizedMaozTzur,
  getLocalizedNusachInfo,
} from '../i18n/liturgyTranslations';

const POCKET_PRINT_EVENT = 'ohr-chanukah-print-pocket-blessings';

const LABELS: Record<
  SiteLangId,
  {
    button: string;
    frontTitle: string;
    foldNote: string;
    backTitle: string;
    lightingSteps: string[];
    night1Note: string;
  }
> = {
  en: {
    button: 'Print Pocket Blessing Card',
    frontTitle: 'Chanukah Candle-Lighting Blessings',
    foldNote: 'Fold vertically along the center line to keep beside your Menorah',
    backTitle: 'Quick Lighting Order & Maoz Tzur',
    lightingSteps: [
      '1. Set the Shamash in its raised or distinct spot.',
      '2. Insert candles Right → Left (1 on Night 1, up to 8 on Night 8).',
      '3. Hold the lit Shamash and recite Blessings 1 & 2 (plus 3 on Night 1).',
      '4. Kindle candles Left → Right (newest candle first), then recite Haneirot Halalu.',
    ],
    night1Note: 'First night only',
  },
  he: {
    button: 'הדפסת כרטיס ברכות כיס מתקפל',
    frontTitle: 'ברכות הדלקת נרות חנוכה',
    foldNote: 'קפלו לאורך קו האמצע והניחו ליד החנוכייה',
    backTitle: 'סדר ההדלקה ומעוז צור',
    lightingSteps: [
      '1. מניחים את השמש במקומו הנפרד.',
      '2. מסדרים את הנרות מימין לשמאל לפי מספר הלילה.',
      '3. אוחזים בשמש הדלוק ומברכים (בלילה הראשון מוסיפים שהחיינו).',
      '4. מדליקים משמאל לימין ואומרים הנרות הללו.',
    ],
    night1Note: 'בלילה הראשון בלבד',
  },
  fr: {
    button: 'Imprimer carte de poche',
    frontTitle: 'Bénédictions des bougies de Hanoukka',
    foldNote: 'Pliez le long de la ligne centrale pour garder près de la Ménorah',
    backTitle: 'Ordre d’allumage & Maoz Tsour',
    lightingSteps: [
      '1. Placez le Chamach sur son support distinct.',
      '2. Disposez les bougies de droite à gauche.',
      '3. Tenez le Chamach allumé et récitez les bénédictions.',
      '4. Allumez de gauche à droite puis récitez Hanérot Halálou.',
    ],
    night1Note: 'Première nuit uniquement',
  },
  es: {
    button: 'Imprimir tarjeta de bolsillo',
    frontTitle: 'Bendiciones de las velas de Jánuka',
    foldNote: 'Dobla por la línea central para tener junto a tu Janukiá',
    backTitle: 'Orden de encendido y Maoz Tzur',
    lightingSteps: [
      '1. Coloca el Shamash en su lugar separado.',
      '2. Pon las velas de derecha a izquierda.',
      '3. Sostén el Shamash encendido y recita las bendiciones.',
      '4. Enciende de izquierda a derecha y recita Haneirot Halalu.',
    ],
    night1Note: 'Solo la primera noche',
  },
  ru: {
    button: 'Печать карманной карточки благословений',
    frontTitle: 'Благословения на зажигание ханукальных свечей',
    foldNote: 'Согните по центральной линии и поставьте рядом с ханукиёй',
    backTitle: 'Порядок зажигания и «Маоз Цур»',
    lightingSteps: [
      '1. Установите шамаш на отдельное место.',
      '2. Поставьте свечи справа налево по номеру ночи.',
      '3. Держа зажжённый шамаш, прочтите благословения.',
      '4. Зажгите слева направо и прочтите «Анерот алалу».',
    ],
    night1Note: 'Только в первую ночь',
  },
};

export function getPocketPrintLabel(lang: SiteLangId): string {
  return (LABELS[lang] ?? LABELS.en).button;
}

export function triggerPrintPocketBlessings(nusach: NusachId = 'chabad'): void {
  window.dispatchEvent(new CustomEvent(POCKET_PRINT_EVENT, { detail: { nusach } }));
  document.body.dataset.printTarget = 'pocket-blessings';

  const cleanup = () => {
    if (document.body.dataset.printTarget === 'pocket-blessings') {
      delete document.body.dataset.printTarget;
    }
    window.removeEventListener('afterprint', cleanup);
  };
  window.addEventListener('afterprint', cleanup);

  window.setTimeout(() => {
    window.print();
  }, 90);
}

export function PocketBlessingPrintView() {
  const { lang } = useLanguage();
  const copy = LABELS[lang] ?? LABELS.en;
  const [nusach, setNusach] = useState<NusachId>('chabad');

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ nusach?: NusachId }>).detail;
      if (detail?.nusach) setNusach(detail.nusach);
    };
    window.addEventListener(POCKET_PRINT_EVENT, handler);
    return () => window.removeEventListener(POCKET_PRINT_EVENT, handler);
  }, []);

  const nusachInfo = getLocalizedNusachInfo(nusach, lang);
  const blessings = getLocalizedBlessings(nusach, lang);
  const haneirot = getLocalizedHaneirot(nusach, lang);
  const maozData = getLocalizedMaozTzur(lang);
  const maozFirst = maozData.stanzas[0];

  return (
    <div className="print-pocket-blessings hidden bg-white text-[#111827] p-4">
      <div className="border-2 border-[#1D3B6E] rounded-xl overflow-hidden">
        <div className="px-5 py-3 bg-[#1D3B6E] text-white flex items-baseline justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-widest opacity-80">
              Ohr Chanukah · {nusachInfo.label}
            </p>
            <h1 className="font-serif text-lg font-semibold">{copy.frontTitle}</h1>
          </div>
          <p className="text-[10px] opacity-85">{copy.foldNote}</p>
        </div>

        {/* Two-panel foldable layout */}
        <div className="grid grid-cols-2 divide-x divide-dashed divide-[#94A3B8]">
          {/* Left Panel: Blessings 1-3 */}
          <div className="p-4 space-y-3.5">
            {blessings.map((b, i) => (
              <div key={b.id} className="pb-2.5 border-b border-[#E5E7EB] last:border-b-0 space-y-1">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#B86F14]">
                    0{i + 1}. {b.title}
                  </p>
                  {b.onlyNightOne && (
                    <span className="text-[9px] text-[#57534E]">{copy.night1Note}</span>
                  )}
                </div>
                <p className="font-hebrew text-lg leading-[1.7] text-[#111827]" dir="rtl">
                  {b.hebrew}
                </p>
                <p className="text-[10px] italic text-[#1D3B6E] leading-snug" dir="ltr">
                  {b.transliteration}
                </p>
                {b.translation && (
                  <p className="text-[10px] text-[#374151] leading-snug">{b.translation}</p>
                )}
              </div>
            ))}
          </div>

          {/* Right Panel: Haneirot Halalu + Lighting Order + Maoz Tzur */}
          <div className="p-4 space-y-3.5">
            <div className="pb-2.5 border-b border-[#E5E7EB] space-y-1">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#B86F14]">
                {haneirot.title}
              </p>
              <p className="font-hebrew text-base leading-[1.65] text-[#111827]" dir="rtl">
                {haneirot.hebrew}
              </p>
              <p className="text-[10px] italic text-[#1D3B6E] leading-snug" dir="ltr">
                {haneirot.transliteration}
              </p>
            </div>

            {maozFirst && (
              <div className="pb-2.5 border-b border-[#E5E7EB] space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#B86F14]">
                  {maozData.title} · {maozFirst.label}
                </p>
                <p className="font-hebrew text-base leading-[1.65] text-[#111827]" dir="rtl">
                  {maozFirst.hebrew}
                </p>
                <p className="text-[10px] italic text-[#1D3B6E] leading-snug" dir="ltr">
                  {maozFirst.transliteration}
                </p>
              </div>
            )}

            <div className="space-y-1">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#1D3B6E]">
                {copy.backTitle}
              </p>
              <ul className="space-y-1 text-[10px] text-[#374151] leading-snug">
                {copy.lightingSteps.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
