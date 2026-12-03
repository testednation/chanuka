import { useEffect, useMemo, useState } from 'react';
import { DAILY_INSIGHTS } from '../data/chanukahData';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedDailyInsight } from '../i18n/liturgyTranslations';
import type { SiteLangId } from '../i18n/translations';
import {
  ZMANIM_CHANGED_EVENT,
  ZmanimCity,
  computeChanukahScheduleForCity,
  loadSavedZmanimCity,
} from '../utils/zmanim';

interface NightCalendarMeta {
  day: number;
  kind: 'erev-shabbat' | 'motzaei-shabbat' | 'weekday';
  blessingsCount: 2 | 3;
  dates: Record<SiteLangId, string>;
}

// Accurate Chanukah 5787 (December 4 – 12, 2026) calendar dates & Shabbat timing structure
const CHANUKAH_5787_NIGHTS: NightCalendarMeta[] = [
  {
    day: 1,
    kind: 'erev-shabbat',
    blessingsCount: 3,
    dates: {
      en: 'Fri, Dec 4, 2026',
      he: 'יום ו׳, 4 בדצמ׳ 2026',
      fr: 'Ven. 4 déc. 2026',
      es: 'Vie, 4 dic 2026',
      ru: 'Пт, 4 дек 2026',
    },
  },
  {
    day: 2,
    kind: 'motzaei-shabbat',
    blessingsCount: 2,
    dates: {
      en: 'Sat, Dec 5, 2026',
      he: 'מוצ״ש, 5 בדצמ׳ 2026',
      fr: 'Sam. 5 déc. 2026',
      es: 'Sáb, 5 dic 2026',
      ru: 'Сб, 5 дек 2026',
    },
  },
  {
    day: 3,
    kind: 'weekday',
    blessingsCount: 2,
    dates: {
      en: 'Sun, Dec 6, 2026',
      he: 'יום א׳, 6 בדצמ׳ 2026',
      fr: 'Dim. 6 déc. 2026',
      es: 'Dom, 6 dic 2026',
      ru: 'Вс, 6 дек 2026',
    },
  },
  {
    day: 4,
    kind: 'weekday',
    blessingsCount: 2,
    dates: {
      en: 'Mon, Dec 7, 2026',
      he: 'יום ב׳, 7 בדצמ׳ 2026',
      fr: 'Lun. 7 déc. 2026',
      es: 'Lun, 7 dic 2026',
      ru: 'Пн, 7 дек 2026',
    },
  },
  {
    day: 5,
    kind: 'weekday',
    blessingsCount: 2,
    dates: {
      en: 'Tue, Dec 8, 2026',
      he: 'יום ג׳, 8 בדצמ׳ 2026',
      fr: 'Mar. 8 déc. 2026',
      es: 'Mar, 8 dic 2026',
      ru: 'Вт, 8 дек 2026',
    },
  },
  {
    day: 6,
    kind: 'weekday',
    blessingsCount: 2,
    dates: {
      en: 'Wed, Dec 9, 2026',
      he: 'יום ד׳, 9 בדצמ׳ 2026',
      fr: 'Mer. 9 déc. 2026',
      es: 'Mié, 9 dic 2026',
      ru: 'Ср, 9 дек 2026',
    },
  },
  {
    day: 7,
    kind: 'weekday',
    blessingsCount: 2,
    dates: {
      en: 'Thu, Dec 10, 2026',
      he: 'יום ה׳, 10 בדצמ׳ 2026',
      fr: 'Jeu. 10 déc. 2026',
      es: 'Jue, 10 dic 2026',
      ru: 'Чт, 10 дек 2026',
    },
  },
  {
    day: 8,
    kind: 'erev-shabbat',
    blessingsCount: 2,
    dates: {
      en: 'Fri, Dec 11, 2026',
      he: 'יום ו׳, 11 בדצמ׳ 2026',
      fr: 'Ven. 11 déc. 2026',
      es: 'Vie, 11 dic 2026',
      ru: 'Пт, 11 дек 2026',
    },
  },
];

interface ScheduleCopy {
  buttonLabel: string;
  kicker: string;
  title: string;
  seasonSpan: string;
  familyLine: string;
  quickRules: string[];
  colNight: string;
  colLighting: string;
  colInspiration: string;
  colChecklist: string;
  nightLabel: (n: number) => string;
  candlesCount: (n: number) => string;
  blessingsNote: (count: 2 | 3) => string;
  timingErevShabbatTitle: string;
  timingErevShabbatDetail: string;
  timingMotzaeiShabbatTitle: string;
  timingMotzaeiShabbatDetail: string;
  timingWeekdayTitle: string;
  timingWeekdayDetail: string;
  localTimeField: string;
  actionPrefix: string;
  checkCandles: string;
  checkBlessings: string;
  checkAction: string;
  blessingsRefLabel: string;
  blessingsRefText: string;
  notesLine: string;
  footerCredit: string;
}

const SCHEDULE_COPY: Record<SiteLangId, ScheduleCopy> = {
  en: {
    buttonLabel: 'Print 8-Day Checklist',
    kicker: 'PRINTABLE FAMILY SCHEDULE · CHANUKAH 5787',
    title: 'Eight Nights of Chanukah — Lighting Schedule & Daily Checklist',
    seasonSpan: 'Dec 4 – Dec 12, 2026 · 25 Kislev – 2 Tevet',
    familyLine: 'Family / City:',
    quickRules: [
      'Place candles right → left',
      'Light newest first (left → right)',
      'Burn at least 30 min past nightfall',
      'Recite Shehecheyanu on Night 1',
    ],
    colNight: 'Night & Date',
    colLighting: 'Candle Lighting Time',
    colInspiration: 'Daily Inspiration & Mitzvah Action',
    colChecklist: 'Checklist',
    nightLabel: (n) => `Night ${n}`,
    candlesCount: (n) => `${n} + Shamash`,
    blessingsNote: (c) => (c === 3 ? '3 blessings (+ Shehecheyanu)' : '2 blessings'),
    timingErevShabbatTitle: 'Erev Shabbat — Before Shabbat Candles',
    timingErevShabbatDetail: 'Light ~18 min before sunset; use extra oil/long candles.',
    timingMotzaeiShabbatTitle: 'Motzaei Shabbat — After Havdalah',
    timingMotzaeiShabbatDetail: 'Light after Shabbat ends at nightfall (Tzeit).',
    timingWeekdayTitle: 'At Sunset / Nightfall (Tzeit)',
    timingWeekdayDetail: 'Chabad custom: after sunset, before 30 min past sunset.',
    localTimeField: 'Local time:',
    actionPrefix: 'Action:',
    checkCandles: 'Candles lit',
    checkBlessings: 'Blessings',
    checkAction: 'Daily action',
    blessingsRefLabel: 'Blessings:',
    blessingsRefText:
      '1) Lehadlik Ner Chanukah · 2) She’asah Nissim · 3) Shehecheyanu (Night 1 only) · Then Haneirot Halalu & Maoz Tzur.',
    notesLine: 'Family notes / dedications:',
    footerCredit: 'Ohr Chanukah · Chanukah Sameach',
  },
  he: {
    buttonLabel: 'הדפסת לוח 8 הימים',
    kicker: 'לוח משפחתי להדפסה · חנוכה תשפ״ז',
    title: 'לוח שמונת ימי חנוכה — זמני הדלקה, השראה יומית ורשימת מעקב',
    seasonSpan: '4–12 בדצמבר 2026 · כ״ה כסלו – ב׳ טבת',
    familyLine: 'משפחה / עיר:',
    quickRules: [
      'מניחים מימין לשמאל',
      'מדליקים משמאל לימין (הנר החדש תחילה)',
      'ידלק לפחות 30 דק׳ אחר צאת הכוכבים',
      'שהחיינו בלילה הראשון',
    ],
    colNight: 'לילה ותאריך',
    colLighting: 'זמן הדלקת נרות',
    colInspiration: 'השראה יומית ופעולה מעשית',
    colChecklist: 'מעקב',
    nightLabel: (n) => `לילה ${n}`,
    candlesCount: (n) => `${n} + שמש`,
    blessingsNote: (c) => (c === 3 ? '3 ברכות (+ שהחיינו)' : '2 ברכות'),
    timingErevShabbatTitle: 'ערב שבת — לפני נרות שבת',
    timingErevShabbatDetail: 'מדליקים לפני הדלקת נרות שבת עם שמן/נרות ארוכים.',
    timingMotzaeiShabbatTitle: 'מוצאי שבת — לאחר הבדלה',
    timingMotzaeiShabbatDetail: 'מדליקים בצאת השבת לאחר הבדלה.',
    timingWeekdayTitle: 'בשקיעה / צאת הכוכבים',
    timingWeekdayDetail: 'מנהג חב״ד: לאחר השקיעה ולפני חלוף חצי שעה.',
    localTimeField: 'שעה מקומית:',
    actionPrefix: 'פעולה:',
    checkCandles: 'הדלקה',
    checkBlessings: 'ברכות',
    checkAction: 'פעולה יומית',
    blessingsRefLabel: 'ברכות:',
    blessingsRefText:
      '1) להדליק נר חנוכה · 2) שעשה נסים · 3) שהחיינו (לילה א׳ בלבד) · ולאחר מכן הנרות הללו ומעוז צור.',
    notesLine: 'הערות והקדשות משפחתיות:',
    footerCredit: 'אור חנוכה · חנוכה שמח',
  },
  fr: {
    buttonLabel: 'Imprimer le calendrier 8 jours',
    kicker: 'CALENDRIER FAMILIAL À IMPRIMER · HANOUKKA 5787',
    title: 'Les 8 Nuits de Hanoukka — Horaires d’allumage & Liste quotidienne',
    seasonSpan: '4 – 12 décembre 2026 · 25 Kislev – 2 Tévet',
    familyLine: 'Famille / Ville :',
    quickRules: [
      'Placer de droite à gauche',
      'Allumer de gauche à droite',
      'Brûler au moins 30 min après la nuit',
      'Chéhé’héyanou le 1er soir',
    ],
    colNight: 'Nuit & Date',
    colLighting: 'Allumage des bougies',
    colInspiration: 'Inspiration du jour & Action',
    colChecklist: 'Suivi',
    nightLabel: (n) => `Nuit ${n}`,
    candlesCount: (n) => `${n} + Chamach`,
    blessingsNote: (c) => (c === 3 ? '3 bénédictions (+ Chéhé’héyanou)' : '2 bénédictions'),
    timingErevShabbatTitle: 'Veille de Chabbat — Avant Chabbat',
    timingErevShabbatDetail: 'Allumer ~18 min avant le coucher du soleil ; bougies longues.',
    timingMotzaeiShabbatTitle: 'Sortie de Chabbat — Après Havdala',
    timingMotzaeiShabbatDetail: 'Allumer après la fin de Chabbat à la tombée de la nuit.',
    timingWeekdayTitle: 'Coucher du soleil / Tombée de la nuit',
    timingWeekdayDetail: 'Coutume Habad : après le coucher du soleil.',
    localTimeField: 'Heure locale :',
    actionPrefix: 'Action :',
    checkCandles: 'Allumage',
    checkBlessings: 'Bénédictions',
    checkAction: 'Action du jour',
    blessingsRefLabel: 'Bénédictions :',
    blessingsRefText:
      '1) Léhadlik Ner Hanoukka · 2) Chéassa Nissim · 3) Chéhé’héyanou (1er soir) · Puis Hanérot Halalou & Maoz Tsour.',
    notesLine: 'Notes familiales / dédicaces :',
    footerCredit: 'Ohr Chanukah · Hanoukka Saméa’h',
  },
  es: {
    buttonLabel: 'Imprimir calendario de 8 días',
    kicker: 'CALENDARIO FAMILIAR IMPRIMIBLE · JÁNUKA 5787',
    title: 'Las 8 Noches de Jánuka — Horarios de encendido y lista diaria',
    seasonSpan: '4 – 12 de diciembre de 2026 · 25 Kislev – 2 Tevet',
    familyLine: 'Familia / Ciudad:',
    quickRules: [
      'Colocar de derecha a izquierda',
      'Encender de izquierda a derecha',
      'Arder al menos 30 min tras anochecer',
      'Shehejeyanu la 1.ª noche',
    ],
    colNight: 'Noche y fecha',
    colLighting: 'Hora de encendido',
    colInspiration: 'Inspiración diaria y acción',
    colChecklist: 'Lista',
    nightLabel: (n) => `Noche ${n}`,
    candlesCount: (n) => `${n} + Shamash`,
    blessingsNote: (c) => (c === 3 ? '3 bendiciones (+ Shehejeyanu)' : '2 bendiciones'),
    timingErevShabbatTitle: 'Víspera de Shabat — Antes de Shabat',
    timingErevShabbatDetail: 'Encender ~18 min antes de la puesta del sol; velas largas.',
    timingMotzaeiShabbatTitle: 'Salida de Shabat — Tras Havdalá',
    timingMotzaeiShabbatDetail: 'Encender después de finalizar Shabat al anochecer.',
    timingWeekdayTitle: 'Puesta del sol / Anochecer (Tzeit)',
    timingWeekdayDetail: 'Costumbre Jabad: tras la puesta del sol.',
    localTimeField: 'Hora local:',
    actionPrefix: 'Acción:',
    checkCandles: 'Velas',
    checkBlessings: 'Bendiciones',
    checkAction: 'Acción diaria',
    blessingsRefLabel: 'Bendiciones:',
    blessingsRefText:
      '1) Lehadlik Ner Jánuka · 2) Sheasá Nisim · 3) Shehejeyanu (solo Noche 1) · Luego Hanerot Halalu y Maoz Tzur.',
    notesLine: 'Notas familiares / dedicatorias:',
    footerCredit: 'Ohr Chanukah · Jánuka Sameaj',
  },
  ru: {
    buttonLabel: 'Печать календаря на 8 дней',
    kicker: 'СЕМЕЙНЫЙ КАЛЕНДАРЬ ДЛЯ ПЕЧАТИ · ХАНУКА 5787',
    title: 'Восемь ночей Хануки — Расписание зажигания и чек-лист',
    seasonSpan: '4 – 12 декабря 2026 · 25 Кислева – 2 Тевета',
    familyLine: 'Семья / Город:',
    quickRules: [
      'Ставить справа налево',
      'Зажигать слева направо',
      'Гореть не менее 30 мин после темноты',
      'Шегехеяну в 1-ю ночь',
    ],
    colNight: 'Ночь и дата',
    colLighting: 'Время зажигания',
    colInspiration: 'Идея дня и практическое действие',
    colChecklist: 'Чек-лист',
    nightLabel: (n) => `Ночь ${n}`,
    candlesCount: (n) => `${n} + Шамаш`,
    blessingsNote: (c) => (c === 3 ? '3 благословения (+ Шегехеяну)' : '2 благословения'),
    timingErevShabbatTitle: 'Канун Шаббата — до субботних свечей',
    timingErevShabbatDetail: 'Зажечь за ~18 мин до заката; больше масла/длинные свечи.',
    timingMotzaeiShabbatTitle: 'Исход Шаббата — после Авдалы',
    timingMotzaeiShabbatDetail: 'Зажечь после окончания Шаббата с выходом звёзд.',
    timingWeekdayTitle: 'На закате / выход звёзд (Цейт)',
    timingWeekdayDetail: 'Обычай Хабада: после заката солнца.',
    localTimeField: 'Местное время:',
    actionPrefix: 'Действие:',
    checkCandles: 'Свечи',
    checkBlessings: 'Благословения',
    checkAction: 'Дело дня',
    blessingsRefLabel: 'Благословения:',
    blessingsRefText:
      '1) Леадлик нер Ханука · 2) Шеаса нисим · 3) Шегехеяну (только 1-я ночь) · Затем Анерот алалу и Маоз Цур.',
    notesLine: 'Семейные заметки / посвящения:',
    footerCredit: 'Ohr Chanukah · Ханука Самеах',
  },
};

export function getSchedulePrintButtonLabel(lang: SiteLangId): string {
  return SCHEDULE_COPY[lang]?.buttonLabel ?? SCHEDULE_COPY.en.buttonLabel;
}

export function triggerPrintChanukahSchedule(): void {
  if (typeof window === 'undefined') return;
  document.body.dataset.printTarget = 'chanukah-schedule';
  const cleanup = () => {
    if (document.body.dataset.printTarget === 'chanukah-schedule') {
      delete document.body.dataset.printTarget;
    }
    window.removeEventListener('afterprint', cleanup);
  };
  window.addEventListener('afterprint', cleanup);
  window.print();
  window.setTimeout(cleanup, 3500);
}

/** Tiny ink-friendly candle diagram showing N flames + 1 shamash */
function MiniCandleRow({ count }: { count: number }) {
  return (
    <svg
      viewBox="0 0 98 14"
      className="w-[74px] h-[11px] shrink-0"
      aria-hidden="true"
    >
      {/* 8 candle positions (right-to-left filled for nights 1..8) */}
      {[8, 7, 6, 5, 4, 3, 2, 1].map((pos, idx) => {
        const lit = pos <= count;
        const x = 4 + idx * 10;
        return (
          <g key={pos}>
            {lit ? (
              <>
                <circle cx={x} cy={3.5} r={2} fill="#B86F14" />
                <rect x={x - 1.5} y={6.2} width={3} height={7} rx={0.6} fill="#1D3B6E" />
              </>
            ) : (
              <rect
                x={x - 1.5}
                y={6.2}
                width={3}
                height={7}
                rx={0.6}
                fill="none"
                stroke="#C7BFB2"
                strokeWidth={0.8}
              />
            )}
          </g>
        );
      })}
      {/* Shamash separated slightly to the right */}
      <g>
        <circle cx={91} cy={2.4} r={2} fill="#B86F14" />
        <rect x={89.4} y={5} width={3.2} height={8.2} rx={0.6} fill="#9A5A0E" />
      </g>
    </svg>
  );
}

/** Print-ready hollow checkbox square with label */
function PrintCheckItem({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-1.5 leading-none">
      <span
        aria-hidden="true"
        className="inline-block w-[11px] h-[11px] shrink-0 border border-[#1C1917] rounded-[1.5px] bg-white"
      />
      <span className="text-[8.5pt] text-[#292524] whitespace-nowrap">{label}</span>
    </div>
  );
}

/**
 * Print-only 8-Day Chanukah Schedule, Candle Lighting Calendar & Daily Inspiration Checklist.
 * Hidden on screen (`hidden`), rendered cleanly on 1 US Letter / A4 portrait page when printed.
 */
export function ChanukahSchedulePrintView() {
  const { lang, t, langMeta } = useLanguage();
  const copy = SCHEDULE_COPY[lang] ?? SCHEDULE_COPY.en;
  const [savedCity, setSavedCity] = useState<ZmanimCity | null>(() => loadSavedZmanimCity());

  useEffect(() => {
    const syncCity = () => setSavedCity(loadSavedZmanimCity());
    window.addEventListener(ZMANIM_CHANGED_EVENT, syncCity);
    window.addEventListener('storage', syncCity);
    return () => {
      window.removeEventListener(ZMANIM_CHANGED_EVENT, syncCity);
      window.removeEventListener('storage', syncCity);
    };
  }, []);

  const localZmanimByDay = useMemo(() => {
    if (!savedCity) return null;
    const rows = computeChanukahScheduleForCity(savedCity, lang);
    return new Map(rows.map((r) => [r.day, r]));
  }, [savedCity, lang]);

  // If the user invokes browser Print (Ctrl+P / Cmd+P) directly when no Coloring Sheet
  // or Blessing Card print target is active, default cleanly to this 8-day schedule checklist.
  useEffect(() => {
    let autoActivated = false;

    const handleBeforePrint = () => {
      if (!document.body.dataset.printTarget) {
        const hasColoringSheet = Boolean(
          document.querySelector('.print-only-sheet, .print-only-book')
        );
        if (!hasColoringSheet) {
          document.body.dataset.printTarget = 'chanukah-schedule';
          autoActivated = true;
        }
      }
    };

    const handleAfterPrint = () => {
      if (autoActivated && document.body.dataset.printTarget === 'chanukah-schedule') {
        delete document.body.dataset.printTarget;
      }
      autoActivated = false;
    };

    window.addEventListener('beforeprint', handleBeforePrint);
    window.addEventListener('afterprint', handleAfterPrint);
    return () => {
      window.removeEventListener('beforeprint', handleBeforePrint);
      window.removeEventListener('afterprint', handleAfterPrint);
    };
  }, []);

  return (
    <section
      aria-label={copy.title}
      dir={langMeta.dir}
      className="hidden print-chanukah-schedule text-[#1C1917] bg-white"
    >
      <div className="w-full max-w-[7.6in] mx-auto">
        {/* Archival Editorial Masthead */}
        <header className="pb-2.5 border-b-2 border-[#1C1917]">
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-[7.5pt] font-semibold tracking-[0.14em] uppercase text-[#57534E]">
              {copy.kicker}
            </p>
            <p
              dir="rtl"
              className="font-hebrew text-[11pt] font-semibold text-[#1D3B6E] leading-none"
            >
              לוּחַ שְׁמוֹנַת יְמֵי חֲנֻכָּה
            </p>
          </div>

          <div className="mt-1 flex items-baseline justify-between gap-4">
            <h1 className="font-serif text-[15.5pt] font-semibold text-[#1C1917] leading-tight tracking-tight">
              {copy.title}
            </h1>
          </div>

          <div className="mt-1.5 flex items-baseline justify-between gap-4 text-[8.5pt] text-[#44403C]">
            <span className="font-medium tabular-nums">{copy.seasonSpan}</span>
            <span className="flex items-baseline gap-1.5 shrink-0">
              <span className="text-[#57534E]">{copy.familyLine}</span>
              {savedCity ? (
                <span className="font-semibold text-[#1D3B6E] border-b border-[#78716C] px-1">
                  {savedCity.name}
                </span>
              ) : (
                <span className="inline-block w-[1.8in] border-b border-[#78716C]" />
              )}
            </span>
          </div>

          {/* Quick Halachic Lighting Reminders Strip */}
          <div className="mt-2 pt-1.5 border-t border-[#D6CEBE] flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 text-[7.8pt] text-[#292524]">
            {copy.quickRules.map((rule, idx) => (
              <span key={idx} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <span aria-hidden="true" className="text-[#A8A29E]">
                    ·
                  </span>
                )}
                <span>{rule}</span>
              </span>
            ))}
          </div>
        </header>

        {/* 8-Day Schedule & Checklist Table */}
        <table className="w-full border-collapse mt-2">
          <thead>
            <tr className="border-b border-[#1C1917] text-[7.5pt] uppercase tracking-[0.1em] text-[#57534E]">
              <th className="py-1.5 pe-2 text-start font-semibold w-[20%]">{copy.colNight}</th>
              <th className="py-1.5 px-2 text-start font-semibold w-[27%]">{copy.colLighting}</th>
              <th className="py-1.5 px-2 text-start font-semibold w-[37%]">
                {copy.colInspiration}
              </th>
              <th className="py-1.5 ps-2 text-start font-semibold w-[16%]">{copy.colChecklist}</th>
            </tr>
          </thead>

          <tbody>
            {CHANUKAH_5787_NIGHTS.map((meta) => {
              const insight = DAILY_INSIGHTS.find((d) => d.day === meta.day) ?? DAILY_INSIGHTS[0];
              const localized = getLocalizedDailyInsight(meta.day, lang);
              const dayTitle = t.daily.dayTitles[meta.day] ?? insight.title;
              const isShabbatSpecial = meta.kind !== 'weekday';

              const timingTitle =
                meta.kind === 'erev-shabbat'
                  ? copy.timingErevShabbatTitle
                  : meta.kind === 'motzaei-shabbat'
                  ? copy.timingMotzaeiShabbatTitle
                  : copy.timingWeekdayTitle;

              const timingDetail =
                meta.kind === 'erev-shabbat'
                  ? copy.timingErevShabbatDetail
                  : meta.kind === 'motzaei-shabbat'
                  ? copy.timingMotzaeiShabbatDetail
                  : copy.timingWeekdayDetail;

              return (
                <tr
                  key={meta.day}
                  className="border-b border-[#D6CEBE] align-top break-inside-avoid"
                >
                  {/* Column 1: Night, Candles, Gregorian & Hebrew Date */}
                  <td className="py-[7px] pe-2">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-mono text-[8pt] font-semibold tabular-nums text-[#9A5A0E]">
                        {String(meta.day).padStart(2, '0')}
                      </span>
                      <span className="font-serif text-[10pt] font-semibold text-[#1C1917]">
                        {copy.nightLabel(meta.day)}
                      </span>
                    </div>
                    <p className="text-[8pt] font-medium text-[#292524] mt-0.5 tabular-nums">
                      {meta.dates[lang]}
                    </p>
                    <p className="text-[7.5pt] text-[#57534E] leading-tight">
                      {localized.hebrewDate}
                    </p>
                    <div className="mt-1 flex items-center gap-1.5">
                      <MiniCandleRow count={meta.day} />
                      <span className="text-[7pt] font-medium text-[#57534E] tabular-nums whitespace-nowrap">
                        {copy.candlesCount(meta.day)}
                      </span>
                    </div>
                  </td>

                  {/* Column 2: Candle Lighting Time & Halachic Timing */}
                  <td className="py-[7px] px-2 border-s border-[#EAE4D9]">
                    <p
                      className={`text-[8.2pt] font-semibold leading-snug ${
                        isShabbatSpecial ? 'text-[#9A5A0E]' : 'text-[#1D3B6E]'
                      }`}
                    >
                      {timingTitle}
                    </p>
                    <p className="text-[7.4pt] text-[#44403C] leading-snug mt-0.5">
                      {timingDetail}
                    </p>
                    <div className="mt-1.5 flex items-baseline justify-between gap-2 text-[7.6pt]">
                      {(() => {
                        const localRow = localZmanimByDay?.get(meta.day);
                        if (localRow) {
                          return (
                            <span className="text-[#1C1917] tabular-nums">
                              <span className="text-[#57534E]">{copy.localTimeField}</span>{' '}
                              <strong className="font-semibold text-[#1D3B6E]">
                                {localRow.recommendedFormatted}
                              </strong>
                            </span>
                          );
                        }
                        return (
                          <span className="text-[#57534E] shrink-0">
                            {copy.localTimeField}{' '}
                            <span className="inline-block w-[0.68in] border-b border-[#78716C]" />
                          </span>
                        );
                      })()}
                    </div>
                    <p className="mt-0.5 text-[7.2pt] font-medium text-[#57534E]">
                      {copy.blessingsNote(meta.blessingsCount)}
                    </p>
                  </td>

                  {/* Column 3: Daily Inspiration Summary & Practical Mitzvah Action */}
                  <td className="py-[7px] px-2 border-s border-[#EAE4D9]">
                    <p className="font-serif text-[9.5pt] font-semibold text-[#1C1917] leading-snug">
                      {dayTitle}
                    </p>
                    <p className="text-[7.7pt] text-[#44403C] italic font-serif leading-snug mt-0.5">
                      {localized.subtitle}
                    </p>
                    <p className="text-[7.6pt] text-[#1C1917] leading-snug mt-1">
                      <strong className="font-semibold text-[#1D3B6E]">
                        {copy.actionPrefix}
                      </strong>{' '}
                      {localized.dailyActionTitle}
                    </p>
                  </td>

                  {/* Column 4: Printable Pen-and-Paper Checklist */}
                  <td className="py-[7px] ps-2 border-s border-[#EAE4D9]">
                    <div className="flex flex-col gap-1.5 pt-0.5">
                      <PrintCheckItem label={copy.checkCandles} />
                      <PrintCheckItem label={copy.checkBlessings} />
                      <PrintCheckItem label={copy.checkAction} />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Compact Archival Footer: Blessings Reference + Family Notes */}
        <footer className="mt-2.5 pt-2 border-t border-[#1C1917] space-y-1.5">
          <p className="text-[7.6pt] text-[#292524] leading-snug">
            <strong className="font-semibold text-[#1D3B6E]">{copy.blessingsRefLabel}</strong>{' '}
            {copy.blessingsRefText}
          </p>

          <div className="flex items-baseline gap-2 pt-0.5 text-[8pt] text-[#57534E]">
            <span className="shrink-0">{copy.notesLine}</span>
            <span className="flex-1 border-b border-[#A8A29E]" />
          </div>

          <div className="flex items-center justify-between pt-0.5 text-[7.5pt] text-[#57534E]">
            <span>{copy.footerCredit}</span>
            <span dir="rtl" className="font-hebrew text-[8.5pt] text-[#1C1917]">
              חֲנֻכָּה שָׂמֵחַ
            </span>
          </div>
        </footer>
      </div>
    </section>
  );
}
