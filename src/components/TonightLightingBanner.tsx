import { useEffect, useMemo, useState } from 'react';
import { Check, Clock, Flame, Share2, Sparkles } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { SiteLangId } from '../i18n/translations';
import {
  FAMILY_LIT_CHANGED_EVENT,
  ZMANIM_CHANGED_EVENT,
  ZMANIM_CITIES,
  ZmanimCity,
  computeChanukahScheduleForCity,
  detectChanukahNight,
  getDefaultChanukahNight,
  getNextLightingCountdown,
  loadFamilyLitNights,
  loadSavedZmanimCity,
  toggleFamilyLitNight,
} from '../utils/zmanim';

interface TonightLightingBannerProps {
  onOpenMenorahNight: (night: number) => void;
  onOpenGuidedFlow: (night: number) => void;
  onOpenShareCard: (night: number) => void;
}

const COPY: Record<
  SiteLangId,
  {
    tonightIs: (n: number) => string;
    upcomingLabel: (n: number) => string;
    lightAt: (time: string, city: string) => string;
    familyLog: (count: number) => string;
    lightNow: string;
    guided: string;
    shareCard: string;
    toggleNightAria: (n: number, lit: boolean) => string;
  }
> = {
  en: {
    tonightIs: (n) => `Tonight is Night ${n} of Chanukah`,
    upcomingLabel: (n) => `Night ${n} of Chanukah`,
    lightAt: (time, city) => `Light at ${time} (${city})`,
    familyLog: (c) => `Family Check-Off · ${c}/8 lit`,
    lightNow: 'Light Menorah',
    guided: 'Step-by-Step',
    shareCard: 'Share Card',
    toggleNightAria: (n, lit) =>
      lit ? `Unmark Night ${n} as lit` : `Mark Night ${n} as lit`,
  },
  he: {
    tonightIs: (n) => `הערב לילה ${n} של חנוכה`,
    upcomingLabel: (n) => `לילה ${n} של חנוכה`,
    lightAt: (time, city) => `הדלקה ב-${time} (${city})`,
    familyLog: (c) => `מעקב משפחתי · ${c}/8 לילות`,
    lightNow: 'להדלקת החנוכייה',
    guided: 'מדריך צעד אחר צעד',
    shareCard: 'כרטיס שיתוף',
    toggleNightAria: (n, lit) =>
      lit ? `ביטול סימון לילה ${n}` : `סימון לילה ${n} כהודלק`,
  },
  fr: {
    tonightIs: (n) => `Ce soir : Nuit ${n} de Hanoukka`,
    upcomingLabel: (n) => `Nuit ${n} de Hanoukka`,
    lightAt: (time, city) => `Allumage à ${time} (${city})`,
    familyLog: (c) => `Suivi familial · ${c}/8 nuits`,
    lightNow: 'Allumer',
    guided: 'Pas à pas',
    shareCard: 'Carte',
    toggleNightAria: (n, lit) =>
      lit ? `Décocher la nuit ${n}` : `Cocher la nuit ${n}`,
  },
  es: {
    tonightIs: (n) => `Esta noche es la Noche ${n} de Jánuka`,
    upcomingLabel: (n) => `Noche ${n} de Jánuka`,
    lightAt: (time, city) => `Encendido ${time} (${city})`,
    familyLog: (c) => `Registro familiar · ${c}/8 noches`,
    lightNow: 'Encender',
    guided: 'Paso a paso',
    shareCard: 'Tarjeta',
    toggleNightAria: (n, lit) =>
      lit ? `Desmarcar noche ${n}` : `Marcar noche ${n} como encendida`,
  },
  ru: {
    tonightIs: (n) => `Сегодня ${n}-я ночь Хануки`,
    upcomingLabel: (n) => `${n}-я ночь Хануки`,
    lightAt: (time, city) => `Зажигание в ${time} (${city})`,
    familyLog: (c) => `Семейный трекер · ${c}/8 ночей`,
    lightNow: 'Зажечь',
    guided: 'Пошагово',
    shareCard: 'Открытка',
    toggleNightAria: (n, lit) =>
      lit ? `Снять отметку с ночи ${n}` : `Отметить ночь ${n}`,
  },
};

export function TonightLightingBanner({
  onOpenMenorahNight,
  onOpenGuidedFlow,
  onOpenShareCard,
}: TonightLightingBannerProps) {
  const { lang } = useLanguage();
  const copy = COPY[lang] ?? COPY.en;

  const detectedNight = useMemo(() => detectChanukahNight(), []);
  const targetNight = detectedNight ?? getDefaultChanukahNight();

  const [city, setCity] = useState<ZmanimCity>(
    () => loadSavedZmanimCity() ?? ZMANIM_CITIES[0]
  );
  const [litNights, setLitNights] = useState<number[]>(() => loadFamilyLitNights());
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    const onCityChange = () => setCity(loadSavedZmanimCity() ?? ZMANIM_CITIES[0]);
    const onLitChange = () => setLitNights(loadFamilyLitNights());
    const tick = window.setInterval(() => setNowMs(Date.now()), 30_000);

    window.addEventListener(ZMANIM_CHANGED_EVENT, onCityChange);
    window.addEventListener(FAMILY_LIT_CHANGED_EVENT, onLitChange);
    return () => {
      window.clearInterval(tick);
      window.removeEventListener(ZMANIM_CHANGED_EVENT, onCityChange);
      window.removeEventListener(FAMILY_LIT_CHANGED_EVENT, onLitChange);
    };
  }, []);

  const schedule = useMemo(() => computeChanukahScheduleForCity(city, lang), [city, lang]);
  const tonightData = schedule[targetNight - 1] ?? schedule[0];
  const countdown = useMemo(() => getNextLightingCountdown(schedule, nowMs), [schedule, nowMs]);

  return (
    <div
      className="no-print border-b transition-colors"
      style={{
        backgroundColor: 'var(--theme-surface, #EFEAE0)',
        borderColor: 'var(--theme-border, #E2DBD0)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        {/* Left: Auto-Detected Night + Local Lighting Time */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1C1917]">
            <Flame className="w-4 h-4 text-[#B86F14] shrink-0" aria-hidden="true" />
            <span>
              {detectedNight ? copy.tonightIs(targetNight) : copy.upcomingLabel(targetNight)}
            </span>
          </div>
          <span aria-hidden="true" className="hidden sm:inline text-[#A8A29E]">
            ·
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-[#44403C] tabular-nums">
            <Clock className="w-3.5 h-3.5 text-[#1D3B6E] shrink-0" aria-hidden="true" />
            <span>{copy.lightAt(tonightData.recommendedFormatted, city.name)}</span>
            {countdown.status === 'tonight' && (
              <span className="font-mono font-semibold text-[#B86F14]">
                ({countdown.hours}h {String(countdown.minutes).padStart(2, '0')}m)
              </span>
            )}
          </span>
        </div>

        {/* Center/Right: Family 8-Night Check-Off + Quick Actions */}
        <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3">
          {/* Interactive 8-Night Family Check-Off Dots */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-medium text-[#57534E] whitespace-nowrap">
              {copy.familyLog(litNights.length)}
            </span>
            <div className="flex items-center gap-1" role="group" aria-label={copy.familyLog(litNights.length)}>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => {
                const lit = litNights.includes(n);
                const isTonight = n === targetNight;
                return (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setLitNights(toggleFamilyLitNight(n))}
                    aria-pressed={lit}
                    aria-label={copy.toggleNightAria(n, lit)}
                    title={`Night ${n}`}
                    className={`w-6 h-6 rounded-md text-[10px] font-mono font-semibold tabular-nums flex items-center justify-center transition-all cursor-pointer touch-manipulation ${
                      lit
                        ? 'bg-[#B86F14] text-white shadow-xs'
                        : isTonight
                          ? 'bg-white text-[#1D3B6E] border border-[#1D3B6E]'
                          : 'bg-white/80 text-[#57534E] border border-[#D6CEBE] hover:border-[#1D3B6E]'
                    }`}
                  >
                    {lit ? <Check className="w-3 h-3" strokeWidth={2.8} /> : n}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => onOpenMenorahNight(targetNight)}
              className="inline-flex items-center gap-1 px-2.5 min-h-[34px] text-xs font-medium rounded-lg bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Flame className="w-3.5 h-3.5 shrink-0" />
              <span>{copy.lightNow}</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenGuidedFlow(targetNight)}
              className="inline-flex items-center gap-1 px-2.5 min-h-[34px] text-xs font-medium rounded-lg bg-white border border-[#D6CEBE] text-[#1C1917] hover:border-[#1D3B6E] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#B86F14] shrink-0" />
              <span>{copy.guided}</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenShareCard(targetNight)}
              className="inline-flex items-center gap-1 px-2.5 min-h-[34px] text-xs font-medium rounded-lg bg-white border border-[#D6CEBE] text-[#1C1917] hover:border-[#1D3B6E] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5 text-[#1D3B6E] shrink-0" />
              <span>{copy.shareCard}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
