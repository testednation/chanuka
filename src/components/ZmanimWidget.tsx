import { useEffect, useMemo, useState } from 'react';
import { Clock, MapPin, Navigation, Printer, ChevronDown, ChevronUp, Search } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { SiteLangId } from '../i18n/translations';
import {
  ZMANIM_CITIES,
  ZmanimCity,
  computeChanukahScheduleForCity,
  createCustomLocationCity,
  getNextLightingCountdown,
  loadSavedZmanimCity,
  saveZmanimCity,
} from '../utils/zmanim';
import { triggerPrintChanukahSchedule } from './ChanukahSchedulePrintView';
import { ShareModuleButton } from './ShareModuleButton';

interface ZmanimWidgetProps {
  selectedNight: number;
  onSelectNight?: (night: number) => void;
}

const COPY: Record<
  SiteLangId,
  {
    kicker: string;
    heading: string;
    useGps: string;
    locating: string;
    gpsError: string;
    searchPlaceholder: string;
    countdownPrefix: (night: number) => string;
    lightBeforeShabbat: string;
    lightAfterShabbat: string;
    lightSunset: string;
    sunsetLabel: string;
    nightfallLabel: string;
    showAll8: string;
    hideAll8: string;
    printWithTimes: string;
    autoFilledNote: string;
    nightCol: string;
    timingCol: string;
    windowCol: string;
    daysShort: string;
    hrsShort: string;
    minShort: string;
    secShort: string;
    seasonPassed: string;
  }
> = {
  en: {
    kicker: 'LOCAL CANDLE-LIGHTING TIMES · CHANUKAH 5787',
    heading: 'When to Light Tonight',
    useGps: 'Use My Location',
    locating: 'Locating…',
    gpsError: 'Location access unavailable — choose a city from the list.',
    searchPlaceholder: 'Search city (e.g., Brooklyn, Jerusalem, London, Paris)…',
    countdownPrefix: (n) => `Night ${n} lighting in`,
    lightBeforeShabbat: 'Before Shabbat candles',
    lightAfterShabbat: 'After Shabbat (Havdalah)',
    lightSunset: 'Chabad custom (Sunset)',
    sunsetLabel: 'Sunset',
    nightfallLabel: 'Nightfall (Tzeit)',
    showAll8: 'Show all 8 nights',
    hideAll8: 'Hide 8-night table',
    printWithTimes: 'Print 8-Day Checklist with Times',
    autoFilledNote: 'These local times automatically fill your printable 8-day checklist.',
    nightCol: 'Night',
    timingCol: 'Candle Lighting',
    windowCol: 'Sunset / Nightfall',
    daysShort: 'd',
    hrsShort: 'h',
    minShort: 'm',
    secShort: 's',
    seasonPassed: 'Chanukah 5787 local schedule',
  },
  he: {
    kicker: 'זמני הדלקת נרות מקומיים · חנוכה תשפ״ז',
    heading: 'מתי מדליקים הערב',
    useGps: 'המיקום שלי',
    locating: 'מאתר…',
    gpsError: 'לא ניתן לאתר מיקום — בחרו עיר מהרשימה.',
    searchPlaceholder: 'חיפוש עיר (ירושלים, תל אביב, ניו יורק, פריז)…',
    countdownPrefix: (n) => `הדלקת לילה ${n} בעוד`,
    lightBeforeShabbat: 'לפני נרות שבת',
    lightAfterShabbat: 'בצאת השבת (הבדלה)',
    lightSunset: 'מנהג חב״ד (שקיעה)',
    sunsetLabel: 'שקיעה',
    nightfallLabel: 'צאת הכוכבים',
    showAll8: 'כל 8 הלילות',
    hideAll8: 'הסתרת הלוח',
    printWithTimes: 'הדפסת לוח 8 הימים עם זמנים',
    autoFilledNote: 'הזמנים המקומיים ממלאים אוטומטית את הלוח להדפסה.',
    nightCol: 'לילה',
    timingCol: 'זמן הדלקה',
    windowCol: 'שקיעה / צאת הכוכבים',
    daysShort: 'י׳',
    hrsShort: 'ש׳',
    minShort: 'ד׳',
    secShort: 'שנ׳',
    seasonPassed: 'לוח זמני חנוכה תשפ״ז',
  },
  fr: {
    kicker: 'HORAIRES LOCAUX D’ALLUMAGE · HANOUKKA 5787',
    heading: 'Quand allumer ce soir',
    useGps: 'Ma position',
    locating: 'Localisation…',
    gpsError: 'Géolocalisation indisponible — choisissez une ville.',
    searchPlaceholder: 'Rechercher une ville (Paris, Jérusalem, New York)…',
    countdownPrefix: (n) => `Allumage de la nuit ${n} dans`,
    lightBeforeShabbat: 'Avant Chabbat',
    lightAfterShabbat: 'Après Chabbat (Havdala)',
    lightSunset: 'Coutume Habad (Coucher)',
    sunsetLabel: 'Coucher',
    nightfallLabel: 'Tombée de la nuit',
    showAll8: 'Voir les 8 nuits',
    hideAll8: 'Masquer le tableau',
    printWithTimes: 'Imprimer le calendrier avec horaires',
    autoFilledNote: 'Ces horaires remplissent automatiquement votre liste imprimable.',
    nightCol: 'Nuit',
    timingCol: 'Allumage',
    windowCol: 'Coucher / Nuit',
    daysShort: 'j',
    hrsShort: 'h',
    minShort: 'm',
    secShort: 's',
    seasonPassed: 'Horaires locaux de Hanoukka 5787',
  },
  es: {
    kicker: 'HORARIOS LOCALES DE ENCENDIDO · JÁNUKA 5787',
    heading: 'Cuándo encender esta noche',
    useGps: 'Mi ubicación',
    locating: 'Ubicando…',
    gpsError: 'Ubicación no disponible — elija una ciudad de la lista.',
    searchPlaceholder: 'Buscar ciudad (Buenos Aires, Madrid, Miami, Jerusalén)…',
    countdownPrefix: (n) => `Encendido de la noche ${n} en`,
    lightBeforeShabbat: 'Antes de Shabat',
    lightAfterShabbat: 'Después de Shabat',
    lightSunset: 'Costumbre Jabad (Ocaso)',
    sunsetLabel: 'Ocaso',
    nightfallLabel: 'Anochecer (Tzeit)',
    showAll8: 'Ver las 8 noches',
    hideAll8: 'Ocultar tabla',
    printWithTimes: 'Imprimir calendario con horarios',
    autoFilledNote: 'Estos horarios completan automáticamente su lista imprimible.',
    nightCol: 'Noche',
    timingCol: 'Encendido',
    windowCol: 'Ocaso / Anochecer',
    daysShort: 'd',
    hrsShort: 'h',
    minShort: 'm',
    secShort: 's',
    seasonPassed: 'Horarios locales de Jánuka 5787',
  },
  ru: {
    kicker: 'МЕСТНОЕ ВРЕМЯ ЗАЖИГАНИЯ · ХАНУКА 5787',
    heading: 'Когда зажигать сегодня',
    useGps: 'Моё местоположение',
    locating: 'Определение…',
    gpsError: 'Геолокация недоступна — выберите город из списка.',
    searchPlaceholder: 'Поиск города (Москва, Иерусалим, Нью-Йорк)…',
    countdownPrefix: (n) => `До зажигания ночи ${n}`,
    lightBeforeShabbat: 'До субботних свечей',
    lightAfterShabbat: 'После Шаббата (Авдала)',
    lightSunset: 'Обычай Хабада (Закат)',
    sunsetLabel: 'Закат',
    nightfallLabel: 'Выход звёзд',
    showAll8: 'Все 8 ночей',
    hideAll8: 'Скрыть таблицу',
    printWithTimes: 'Печать календаря со временем',
    autoFilledNote: 'Это время автоматически подставляется в печатный календарь.',
    nightCol: 'Ночь',
    timingCol: 'Зажигание',
    windowCol: 'Закат / Выход звёзд',
    daysShort: 'д',
    hrsShort: 'ч',
    minShort: 'м',
    secShort: 'с',
    seasonPassed: 'Местное расписание Хануки 5787',
  },
};

export function ZmanimWidget({ selectedNight, onSelectNight }: ZmanimWidgetProps) {
  const { lang } = useLanguage();
  const copy = COPY[lang] ?? COPY.en;

  const [city, setCity] = useState<ZmanimCity>(
    () => loadSavedZmanimCity() ?? ZMANIM_CITIES[0]
  );
  const [citySearch, setCitySearch] = useState('');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [tableOpen, setTableOpen] = useState(false);
  const [gpsStatus, setGpsStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  // Persist initial default if nothing saved yet so printable checklist auto-populates immediately
  useEffect(() => {
    if (!loadSavedZmanimCity()) {
      saveZmanimCity(city);
    }
  }, [city]);

  // Live 1-second countdown ticker
  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const schedule = useMemo(() => computeChanukahScheduleForCity(city, lang), [city, lang]);
  const countdown = useMemo(() => getNextLightingCountdown(schedule, nowMs), [schedule, nowMs]);
  const activeNightData = schedule[selectedNight - 1] ?? schedule[0];

  const filteredCities = useMemo(() => {
    const q = citySearch.trim().toLowerCase();
    if (!q) return ZMANIM_CITIES;
    return ZMANIM_CITIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.country.toLowerCase().includes(q) ||
        c.region.toLowerCase().includes(q)
    );
  }, [citySearch]);

  const handleChooseCity = (next: ZmanimCity) => {
    setCity(next);
    saveZmanimCity(next);
    setPickerOpen(false);
    setCitySearch('');
    setGpsStatus('idle');
  };

  const handleUseGps = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGpsStatus('error');
      return;
    }
    setGpsStatus('loading');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const custom = createCustomLocationCity(pos.coords.latitude, pos.coords.longitude);
        handleChooseCity(custom);
      },
      () => {
        setGpsStatus('error');
      },
      { enableHighAccuracy: false, timeout: 8000 }
    );
  };

  const getKindLabel = (kind: 'erev-shabbat' | 'motzaei-shabbat' | 'weekday') => {
    if (kind === 'erev-shabbat') return copy.lightBeforeShabbat;
    if (kind === 'motzaei-shabbat') return copy.lightAfterShabbat;
    return copy.lightSunset;
  };

  return (
    <div id="zmanim-widget" className="mt-8 bg-white rounded-2xl border border-[#E2DBD0] overflow-hidden scroll-mt-20">
      {/* Header Row */}
      <div className="px-4 sm:px-6 py-4 bg-[#F9F6F0]/75 border-b border-[#E2DBD0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-medium tracking-widest uppercase text-[#57534E]">
            {copy.kicker}
          </p>
          <h3 className="text-lg sm:text-xl font-serif font-medium text-[#1C1917] mt-0.5">
            {copy.heading}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPickerOpen((v) => !v)}
            className="inline-flex items-center gap-2 px-3 min-h-[40px] py-1.5 text-xs sm:text-sm font-medium bg-white border border-[#D6CEBE] rounded-lg text-[#1C1917] hover:border-[#1D3B6E] transition-colors cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5 text-[#1D3B6E] shrink-0" />
            <span className="truncate max-w-[200px]">{city.name}</span>
            <ChevronDown className={`w-3.5 h-3.5 text-[#78716C] transition-transform ${pickerOpen ? 'rotate-180' : ''}`} />
          </button>

          <button
            type="button"
            onClick={handleUseGps}
            disabled={gpsStatus === 'loading'}
            className="inline-flex items-center gap-1.5 px-3 min-h-[40px] py-1.5 text-xs font-medium bg-[#EFEAE0] hover:bg-[#E5DFD3] text-[#1C1917] rounded-lg transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60"
          >
            <Navigation className="w-3.5 h-3.5 text-[#B86F14]" />
            <span>{gpsStatus === 'loading' ? copy.locating : copy.useGps}</span>
          </button>
        </div>
      </div>

      {/* Expandable City Selector */}
      {pickerOpen && (
        <div className="px-4 sm:px-6 py-4 bg-[#F9F6F0] border-b border-[#E2DBD0] space-y-3">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-[#78716C] absolute start-3 pointer-events-none" />
            <input
              type="search"
              value={citySearch}
              onChange={(e) => setCitySearch(e.target.value)}
              placeholder={copy.searchPlaceholder}
              className="w-full ps-9 pe-3 py-2 text-sm bg-white border border-[#D6CEBE] rounded-lg text-[#1C1917] placeholder:text-[#78716C] focus:outline-none focus:border-[#1D3B6E]"
            />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-1.5 max-h-[210px] overflow-y-auto pe-1">
            {filteredCities.map((c) => {
              const active = c.id === city.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => handleChooseCity(c)}
                  className={`px-2.5 py-2 rounded-lg text-start text-xs transition-colors cursor-pointer border ${
                    active
                      ? 'bg-[#1D3B6E] text-[#F9F6F0] border-[#1D3B6E]'
                      : 'bg-white text-[#292524] border-[#E2DBD0] hover:border-[#1D3B6E]'
                  }`}
                >
                  <span className="block font-medium truncate">{c.name}</span>
                  <span className={`block text-[10px] truncate ${active ? 'text-[#CBD5E1]' : 'text-[#78716C]'}`}>
                    {c.country}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {gpsStatus === 'error' && (
        <p className="px-4 sm:px-6 pt-3 text-xs text-[#9A5A0E]">{copy.gpsError}</p>
      )}

      {/* Primary Readout Grid: Selected Night Time + Live Countdown */}
      <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Selected Night Lighting Time */}
        <div className="md:col-span-7 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
          <div>
            <p className="text-xs font-medium text-[#57534E]">
              {copy.nightCol} {activeNightData.day} · {activeNightData.isoDate}
            </p>
            <p className="text-3xl sm:text-4xl font-serif font-semibold text-[#1D3B6E] tabular-nums tracking-tight mt-0.5">
              {activeNightData.recommendedFormatted}
            </p>
            <p className="text-xs font-medium text-[#B86F14] mt-0.5">
              {getKindLabel(activeNightData.kind)}
            </p>
          </div>

          <div className="sm:border-s sm:border-[#E2DBD0] sm:ps-5 space-y-1 text-xs text-[#57534E] tabular-nums">
            <p>
              <span className="font-medium text-[#1C1917]">{copy.sunsetLabel}:</span>{' '}
              {activeNightData.sunsetFormatted}
            </p>
            <p>
              <span className="font-medium text-[#1C1917]">{copy.nightfallLabel}:</span>{' '}
              {activeNightData.nightfallFormatted}
            </p>
            <p className="text-[11px] text-[#78716C] pt-0.5">{copy.autoFilledNote}</p>
          </div>
        </div>

        {/* Live Countdown Card */}
        <div className="md:col-span-5 rounded-xl bg-[#111D36] text-[#F9F6F0] px-4 py-3.5 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[11px] text-[#CBD5E1]">
              <Clock className="w-3.5 h-3.5 text-[#E89B2D] shrink-0" />
              <span className="truncate">
                {countdown.status === 'passed'
                  ? copy.seasonPassed
                  : copy.countdownPrefix(countdown.targetNight.day)}
              </span>
            </div>
            {countdown.status !== 'passed' ? (
              <p className="mt-1 font-mono text-lg sm:text-xl font-semibold text-[#FDE68A] tabular-nums tracking-tight">
                {countdown.days > 0 && `${countdown.days}${copy.daysShort} `}
                {String(countdown.hours).padStart(2, '0')}
                {copy.hrsShort} {String(countdown.minutes).padStart(2, '0')}
                {copy.minShort} {String(countdown.seconds).padStart(2, '0')}
                {copy.secShort}
              </p>
            ) : (
              <p className="mt-1 text-sm font-serif text-[#FDE68A]">
                {city.name}
              </p>
            )}
          </div>
          {countdown.status !== 'passed' && (
            <div className="text-end shrink-0">
              <p className="text-[10px] uppercase tracking-wider text-[#94A3B8]">
                {copy.nightCol} {countdown.targetNight.day}
              </p>
              <p className="text-sm font-semibold text-white tabular-nums">
                {countdown.targetNight.recommendedFormatted}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Footer Actions: Expand 8 Nights + Print Checklist with Local Times */}
      <div className="px-4 sm:px-6 py-3 bg-[#F9F6F0]/60 border-t border-[#E2DBD0] flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setTableOpen((v) => !v)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D3B6E] hover:underline cursor-pointer py-1"
        >
          {tableOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          <span>{tableOpen ? copy.hideAll8 : copy.showAll8}</span>
        </button>

        <div className="flex flex-wrap items-center gap-4">
          <ShareModuleButton
            target={{ chapter: 'menorah', sub: 'zmanim', night: selectedNight, anchor: 'zmanim-widget' }}
            title={`${copy.heading} (${city.name})`}
            variant="subtle"
          />
          <button
            type="button"
            onClick={triggerPrintChanukahSchedule}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#44403C] hover:text-[#1C1917] hover:underline cursor-pointer py-1"
          >
            <Printer className="w-3.5 h-3.5 text-[#B86F14]" />
            <span>{copy.printWithTimes}</span>
          </button>
        </div>
      </div>

      {/* Collapsible Full 8-Night Local Schedule Table */}
      {tableOpen && (
        <div className="border-t border-[#E2DBD0] overflow-x-auto">
          <table className="w-full text-xs sm:text-sm text-start border-collapse">
            <thead>
              <tr className="bg-[#EFEAE0]/70 text-[#57534E] text-[11px] uppercase tracking-wider border-b border-[#E2DBD0]">
                <th className="py-2.5 px-4 text-start font-semibold">{copy.nightCol}</th>
                <th className="py-2.5 px-4 text-start font-semibold">{copy.timingCol}</th>
                <th className="py-2.5 px-4 text-start font-semibold">{copy.windowCol}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFEAE0]">
              {schedule.map((row) => {
                const isSelected = row.day === selectedNight;
                return (
                  <tr
                    key={row.day}
                    onClick={() => onSelectNight?.(row.day)}
                    className={`transition-colors ${
                      onSelectNight ? 'cursor-pointer hover:bg-[#F9F6F0]' : ''
                    } ${isSelected ? 'bg-[#F9F6F0]' : 'bg-white'}`}
                  >
                    <td className="py-2.5 px-4 whitespace-nowrap">
                      <span className="font-mono text-xs font-semibold text-[#B86F14] me-2 tabular-nums">
                        0{row.day}
                      </span>
                      <span className="font-medium text-[#1C1917]">{row.isoDate}</span>
                    </td>
                    <td className="py-2.5 px-4">
                      <span className="font-semibold text-[#1D3B6E] tabular-nums">
                        {row.recommendedFormatted}
                      </span>
                      <span className="ms-2 text-xs text-[#57534E]">
                        {getKindLabel(row.kind)}
                      </span>
                    </td>
                    <td className="py-2.5 px-4 text-xs text-[#57534E] tabular-nums whitespace-nowrap">
                      {row.sunsetFormatted} / {row.nightfallFormatted}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
