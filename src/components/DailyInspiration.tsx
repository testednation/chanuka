import { useEffect, useState } from 'react';
import { Bell, BellRing, Check, ChevronLeft, ChevronRight, Printer } from 'lucide-react';
import { DAILY_INSIGHTS } from '../data/chanukahData';
import { SafeImage } from './SafeImage';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedDailyInsight } from '../i18n/liturgyTranslations';
import {
  getSchedulePrintButtonLabel,
  triggerPrintChanukahSchedule,
} from './ChanukahSchedulePrintView';
import { DailyNotificationPanel } from './DailyNotificationPanel';
import {
  NOTIFICATION_COPY,
  NOTIF_PREFS_EVENT,
  OPEN_CHANUKAH_DAY_EVENT,
  getNotificationPermission,
  loadNotificationPrefs,
} from '../utils/dailyNotifications';
import { ShareModuleButton } from './ShareModuleButton';

const STORAGE_KEY = 'ohr_chanukah_completed_days_v1';

interface DailyInspirationProps {
  requestedDay?: number | null;
}

export function DailyInspiration({ requestedDay }: DailyInspirationProps = {}) {
  const { t, lang, langMeta } = useLanguage();
  const notifCopy = NOTIFICATION_COPY[lang] ?? NOTIFICATION_COPY.en;
  const [selectedDay, setSelectedDay] = useState<number>(() =>
    requestedDay && requestedDay >= 1 && requestedDay <= 8 ? requestedDay : 1
  );
  const [notifPanelOpen, setNotifPanelOpen] = useState(false);
  const [alertsActive, setAlertsActive] = useState<boolean>(() => {
    const prefs = loadNotificationPrefs();
    return prefs.enabled && getNotificationPermission() === 'granted';
  });
  const [completedDays, setCompletedDays] = useState<number[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed.filter((n) => typeof n === 'number');
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(completedDays));
    } catch {
      // Ignore storage write errors
    }
  }, [completedDays]);

  useEffect(() => {
    if (requestedDay && requestedDay >= 1 && requestedDay <= 8) {
      setSelectedDay(requestedDay);
    }
  }, [requestedDay]);

  useEffect(() => {
    const syncAlertState = () => {
      const prefs = loadNotificationPrefs();
      setAlertsActive(prefs.enabled && getNotificationPermission() === 'granted');
    };
    const handleOpenDay = (event: Event) => {
      const customEvent = event as CustomEvent<{ day?: number }>;
      const day = customEvent.detail?.day;
      if (typeof day === 'number' && day >= 1 && day <= 8) {
        setSelectedDay(day);
      }
    };
    window.addEventListener(NOTIF_PREFS_EVENT, syncAlertState);
    window.addEventListener(OPEN_CHANUKAH_DAY_EVENT, handleOpenDay);
    return () => {
      window.removeEventListener(NOTIF_PREFS_EVENT, syncAlertState);
      window.removeEventListener(OPEN_CHANUKAH_DAY_EVENT, handleOpenDay);
    };
  }, []);

  const insight = DAILY_INSIGHTS.find((d) => d.day === selectedDay) ?? DAILY_INSIGHTS[0];
  const localized = getLocalizedDailyInsight(insight.day, lang);
  const isCompleted = completedDays.includes(insight.day);

  const toggleCompleted = (day: number) => {
    setCompletedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  return (
    <section
      id="daily-inspiration"
      className="py-12 sm:py-16 lg:py-24 scroll-mt-4 md:scroll-mt-16 border-t border-[#E2DBD0]"
      aria-labelledby="daily-inspiration-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <p className="text-[11px] sm:text-xs font-medium tracking-widest uppercase text-[#57534E] mb-2.5 sm:mb-3">
              {t.daily.kicker}
            </p>
            <h2
              id="daily-inspiration-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-serif font-medium text-[#1C1917] tracking-tight"
            >
              {t.daily.heading}
            </h2>
            <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-[#57534E] leading-relaxed">
              {t.daily.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <div className="text-xs sm:text-sm text-[#57534E] tabular-nums me-1">
              {t.daily.actionsCompleted}{' '}
              <strong className="font-semibold text-[#1D3B6E]">
                {completedDays.length} {t.daily.of8}
              </strong>
            </div>

            <button
              type="button"
              onClick={() => setNotifPanelOpen((prev) => !prev)}
              aria-expanded={notifPanelOpen}
              className={`inline-flex items-center justify-center gap-2 px-3.5 min-h-[40px] py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E] ${
                alertsActive || notifPanelOpen
                  ? 'bg-[#1D3B6E] text-[#F9F6F0] border-[#1D3B6E] hover:bg-[#13284D]'
                  : 'bg-white text-[#1C1917] border-[#D6CEBE] hover:bg-[#EFEAE0]/70 hover:border-[#1D3B6E]/40'
              }`}
            >
              {alertsActive ? (
                <BellRing className="w-4 h-4 text-[#FDE68A] shrink-0" />
              ) : (
                <Bell
                  className={`w-4 h-4 shrink-0 ${
                    notifPanelOpen ? 'text-[#FDE68A]' : 'text-[#1D3B6E]'
                  }`}
                />
              )}
              <span>
                {alertsActive ? notifCopy.buttonActiveLabel : notifCopy.buttonLabel}
              </span>
            </button>

            <button
              type="button"
              onClick={triggerPrintChanukahSchedule}
              className="inline-flex items-center justify-center gap-2 px-3.5 min-h-[40px] py-2 text-xs sm:text-sm font-medium text-[#1C1917] bg-white border border-[#D6CEBE] rounded-lg hover:bg-[#EFEAE0]/70 hover:border-[#1D3B6E]/40 transition-colors whitespace-nowrap cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E]"
            >
              <Printer className="w-4 h-4 text-[#1D3B6E] shrink-0" />
              <span>{getSchedulePrintButtonLabel(lang)}</span>
            </button>

            <ShareModuleButton
              target={{ chapter: 'daily', day: selectedDay, anchor: 'daily-inspiration' }}
              title={`${t.daily.dayLabel(selectedDay)}: ${t.daily.dayTitles[selectedDay] ?? insight.title}`}
              className="min-h-[40px] px-3.5 sm:text-sm"
            />
          </div>
        </div>

        {/* Collapsible Browser Notification Opt-In & 8-Day Schedule Panel */}
        {notifPanelOpen && (
          <DailyNotificationPanel
            selectedDay={selectedDay}
            onClose={() => setNotifPanelOpen(false)}
          />
        )}

        {/* Horizontal 8-Day Editorial Timeline Rail (Swipeable snap strip on mobile, grid on sm+) */}
        <div
          className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-2 pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-4 lg:grid-cols-8 mb-8 sm:mb-12"
          role="tablist"
          aria-label="Days of Chanukah"
        >
          {DAILY_INSIGHTS.map((item) => {
            const active = item.day === selectedDay;
            const done = completedDays.includes(item.day);
            const itemLocalized = getLocalizedDailyInsight(item.day, lang);
            return (
              <button
                key={item.day}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedDay(item.day)}
                className={`min-w-[104px] sm:min-w-0 min-h-[56px] shrink-0 snap-start px-3 py-3 rounded-xl text-start transition-colors border cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-[#1D3B6E] ${
                  active
                    ? 'bg-[#1D3B6E] text-[#F9F6F0] border-[#1D3B6E]'
                    : 'bg-white text-[#1C1917] border-[#E2DBD0] hover:bg-[#EFEAE0]/60'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`text-xs font-medium tabular-nums whitespace-nowrap ${
                      active ? 'text-[#FDE68A]' : 'text-[#57534E]'
                    }`}
                  >
                    {t.daily.dayLabel(item.day)}
                  </span>
                  {done && (
                    <Check
                      className={`w-3.5 h-3.5 shrink-0 ${
                        active ? 'text-[#FDE68A]' : 'text-[#1D3B6E]'
                      }`}
                      aria-label={t.daily.completed}
                    />
                  )}
                </div>
                <p
                  className={`text-xs mt-1 truncate ${
                    active ? 'text-[#F9F6F0]/90' : 'text-[#44403C]'
                  }`}
                >
                  {itemLocalized.hebrewDate.split('·')[0].trim()}
                </p>
              </button>
            );
          })}
        </div>

        {/* Asymmetric Museum Editorial Layout (70% Narrative / 30% Margin Notes & Action) */}
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Main Essay Column (8 cols) */}
          <div className="lg:col-span-8">
            <div className="pb-6 border-b border-[#E2DBD0]">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] mb-3">
                <span>{t.daily.dayOf8(insight.day)}</span>
                <span aria-hidden="true">·</span>
                <span>{localized.hebrewDate}</span>
                <span aria-hidden="true">·</span>
                <span>{insight.source}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-medium text-[#1C1917] leading-tight">
                {t.daily.dayTitles[insight.day] ?? insight.title}
              </h3>
              <p className="mt-3 text-base sm:text-lg text-[#57534E] font-serif italic">
                {localized.subtitle}
              </p>
            </div>

            {/* Essay Body Prose (65-72ch comfortable measure with opening drop cap) */}
            <div className="mt-8 max-w-prose space-y-5 text-[#292524] text-base leading-[1.8]">
              <p
                className={`first-letter:text-5xl first-letter:font-serif first-letter:font-medium first-letter:mt-1 first-letter:leading-none first-letter:text-[#1D3B6E] ${
                  langMeta.dir === 'rtl'
                    ? 'first-letter:float-right first-letter:ml-3'
                    : 'first-letter:float-left first-letter:mr-3'
                }`}
              >
                {localized.openingParagraph}
              </p>
              {localized.bodyParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Editorial Pull Quote (Hairline top/bottom dividers, NO thick left accent bar) */}
            <blockquote className="my-10 py-7 border-y border-[#D6CEBE] max-w-2xl">
              <p className="font-serif italic text-xl sm:text-2xl text-[#1C1917] leading-relaxed">
                “{localized.pullQuote}”
              </p>
              <footer className="mt-3 text-xs tracking-wide text-[#57534E]">
                — {localized.pullQuoteAttribution}
              </footer>
            </blockquote>

            {/* Prev / Next Day Navigation */}
            <div className="flex items-center justify-between pt-2 max-w-prose">
              <button
                type="button"
                onClick={() => setSelectedDay((d) => (d > 1 ? d - 1 : 8))}
                className="inline-flex items-center gap-2 min-h-[44px] px-2 -ms-2 text-sm font-medium text-[#44403C] hover:text-[#1D3B6E] transition-colors cursor-pointer touch-manipulation"
              >
                <ChevronLeft className={`w-4 h-4 ${langMeta.dir === 'rtl' ? 'rotate-180' : ''}`} />
                {t.daily.dayLabel(selectedDay > 1 ? selectedDay - 1 : 8)}
              </button>
              <button
                type="button"
                onClick={() => setSelectedDay((d) => (d < 8 ? d + 1 : 1))}
                className="inline-flex items-center gap-2 min-h-[44px] px-2 -me-2 text-sm font-medium text-[#44403C] hover:text-[#1D3B6E] transition-colors cursor-pointer touch-manipulation"
              >
                {t.daily.dayLabel(selectedDay < 8 ? selectedDay + 1 : 1)}
                <ChevronRight className={`w-4 h-4 ${langMeta.dir === 'rtl' ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>

          {/* Margin Sidebar: Archival Figure + Daily Light Action (4 cols) */}
          <aside className="lg:col-span-4 space-y-6 sm:space-y-8">
            <figure className="space-y-2.5">
              <div className="rounded-xl overflow-hidden border border-[#E2DBD0] bg-[#EFEAE0] aspect-[4/3]">
                <SafeImage
                  src={insight.figureImage}
                  alt={insight.figureCaption}
                  fallbackTitle={`Day ${insight.day} — ${insight.title}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="text-xs font-serif italic text-[#57534E] leading-relaxed">
                {insight.figureCaption}
              </figcaption>
            </figure>

            {/* Daily Mitzvah Action Card */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E2DBD0] space-y-4">
              <div>
                <p className="text-xs font-medium text-[#B86F14] mb-1">
                  {t.daily.dayActionKicker(insight.day)}
                </p>
                <h4 className="text-lg font-serif font-medium text-[#1C1917]">
                  {localized.dailyActionTitle}
                </h4>
              </div>

              <p className="text-sm text-[#44403C] leading-relaxed">
                {localized.dailyActionDescription}
              </p>

              <button
                type="button"
                onClick={() => toggleCompleted(insight.day)}
                className={`w-full inline-flex items-center justify-center gap-2 px-4 min-h-[48px] py-2.5 rounded-xl sm:rounded-lg text-sm font-medium transition-colors cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E] ${
                  isCompleted
                    ? 'bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D]'
                    : 'bg-[#F9F6F0] text-[#1C1917] border border-[#D6CEBE] hover:bg-[#EFEAE0]'
                }`}
              >
                <Check className="w-4 h-4" />
                {isCompleted ? t.daily.completed : t.daily.markComplete}
              </button>
            </div>
          </aside>
        </article>
      </div>
    </section>
  );
}
