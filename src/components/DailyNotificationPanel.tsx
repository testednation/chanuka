import { useEffect, useState } from 'react';
import { Bell, BellOff, BellRing, Check, Clock, Send, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  CHANUKAH_5787_DATES,
  NOTIFICATION_COPY,
  NOTIF_PREFS_EVENT,
  type DailyNotificationPrefs,
  type SentNotificationPayload,
  getNextScheduledAlert,
  getNotificationPermission,
  isNotificationsSupported,
  loadNotificationPrefs,
  requestNotificationPermission,
  saveNotificationPrefs,
  sendChanukahDayNotification,
} from '../utils/dailyNotifications';

interface DailyNotificationPanelProps {
  selectedDay: number;
  onClose: () => void;
}

export function DailyNotificationPanel({ selectedDay, onClose }: DailyNotificationPanelProps) {
  const { lang } = useLanguage();
  const copy = NOTIFICATION_COPY[lang] ?? NOTIFICATION_COPY.en;

  const [prefs, setPrefs] = useState<DailyNotificationPrefs>(() => loadNotificationPrefs());
  const [permission, setPermission] = useState<NotificationPermission | 'unsupported'>(() =>
    getNotificationPermission()
  );
  const [isRequesting, setIsRequesting] = useState(false);
  const [lastPreview, setLastPreview] = useState<SentNotificationPayload | null>(null);

  useEffect(() => {
    const syncPrefs = () => {
      setPrefs(loadNotificationPrefs());
      setPermission(getNotificationPermission());
    };
    window.addEventListener(NOTIF_PREFS_EVENT, syncPrefs);
    return () => window.removeEventListener(NOTIF_PREFS_EVENT, syncPrefs);
  }, []);

  const supported = isNotificationsSupported();
  const isActive = prefs.enabled && permission === 'granted';

  const updatePrefs = (next: DailyNotificationPrefs) => {
    setPrefs(next);
    saveNotificationPrefs(next);
  };

  const handleToggleAlerts = async () => {
    if (!supported) return;

    if (isActive) {
      updatePrefs({ ...prefs, enabled: false });
      setLastPreview(null);
      return;
    }

    setIsRequesting(true);
    const result = await requestNotificationPermission();
    setPermission(result);
    setIsRequesting(false);

    if (result === 'granted') {
      const nextDays = prefs.days.length > 0 ? prefs.days : [1, 2, 3, 4, 5, 6, 7, 8];
      updatePrefs({ ...prefs, enabled: true, days: nextDays });
    } else {
      updatePrefs({ ...prefs, enabled: false });
    }
  };

  const handleTimeChange = (time: string) => {
    if (!/^\d{2}:\d{2}$/.test(time)) return;
    updatePrefs({ ...prefs, time });
  };

  const handleToggleDay = (day: number) => {
    const exists = prefs.days.includes(day);
    const nextDays = exists
      ? prefs.days.filter((d) => d !== day)
      : [...prefs.days, day].sort((a, b) => a - b);
    updatePrefs({ ...prefs, days: nextDays });
  };

  const handleSelectAllDays = () => {
    updatePrefs({ ...prefs, days: [1, 2, 3, 4, 5, 6, 7, 8] });
  };

  const handleClearDays = () => {
    updatePrefs({ ...prefs, days: [] });
  };

  const handleSendTest = async () => {
    if (!supported) return;
    let currentPerm = getNotificationPermission();
    if (currentPerm === 'default') {
      setIsRequesting(true);
      currentPerm = await requestNotificationPermission();
      setPermission(currentPerm);
      setIsRequesting(false);
    }
    if (currentPerm !== 'granted') return;

    const payload = sendChanukahDayNotification(selectedDay, lang, true);
    setLastPreview(payload);
  };

  const nextAlert = getNextScheduledAlert(prefs, lang, lang);

  return (
    <div
      role="region"
      aria-label={copy.panelTitle}
      className="mb-8 sm:mb-10 rounded-2xl bg-white border border-[#D6CEBE] p-5 sm:p-6"
    >
      {/* Top Row: Title + Primary Opt-In Toggle + Close */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#E2DBD0]">
        <div className="min-w-0 max-w-2xl">
          <p className="text-[11px] font-medium tracking-widest uppercase text-[#57534E]">
            {copy.panelKicker}
          </p>
          <h3 className="mt-1 text-lg sm:text-xl font-serif font-medium text-[#1C1917] leading-snug">
            {copy.panelTitle}
          </h3>
          <p className="mt-1.5 text-sm text-[#57534E] leading-relaxed">
            {copy.panelDescription}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {supported && (
            <button
              type="button"
              disabled={isRequesting}
              onClick={handleToggleAlerts}
              className={`inline-flex items-center justify-center gap-2 px-4 min-h-[42px] py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E] disabled:opacity-60 ${
                isActive
                  ? 'bg-[#F9F6F0] text-[#1C1917] border border-[#D6CEBE] hover:bg-[#EFEAE0]'
                  : 'bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D]'
              }`}
            >
              {isActive ? (
                <>
                  <BellOff className="w-4 h-4 text-[#57534E] shrink-0" />
                  <span>{copy.disableAction}</span>
                </>
              ) : (
                <>
                  <Bell className="w-4 h-4 shrink-0" />
                  <span>{copy.enableAction}</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.closeLabel}
            className="inline-flex items-center justify-center w-[42px] h-[42px] rounded-lg border border-[#E2DBD0] text-[#57534E] hover:text-[#1C1917] hover:bg-[#F9F6F0] transition-colors cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-[#1D3B6E]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Unsupported or Blocked Permission Notice */}
      {!supported && (
        <p className="mt-4 text-sm text-[#78350F] bg-[#FEF9EE] border border-[#EBD5A7] rounded-lg px-4 py-3">
          {copy.unsupportedHint}
        </p>
      )}

      {supported && permission === 'denied' && (
        <p className="mt-4 text-sm text-[#9A3412] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-4 py-3">
          {copy.permissionDeniedHint}
        </p>
      )}

      {/* Schedule Controls: Reminder Time + 8 Chanukah Days */}
      {supported && (
        <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Time Picker & Next Alert Summary */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <label
                htmlFor="chanukah-alert-time"
                className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#57534E] mb-2"
              >
                <Clock className="w-3.5 h-3.5 text-[#B86F14]" />
                {copy.timeLabel}
              </label>
              <input
                id="chanukah-alert-time"
                type="time"
                value={prefs.time}
                onChange={(e) => handleTimeChange(e.target.value)}
                className="w-full sm:w-44 min-h-[42px] px-3 py-2 text-sm tabular-nums text-[#1C1917] bg-[#F9F6F0] border border-[#D6CEBE] rounded-lg focus:outline-none focus:border-[#1D3B6E]"
              />
            </div>

            <div className="pt-3 border-t border-[#E2DBD0] text-xs text-[#44403C] leading-relaxed">
              {nextAlert ? (
                <p className="tabular-nums">
                  <span className="text-[#57534E]">{copy.nextAlertPrefix}</span>{' '}
                  <strong className="font-semibold text-[#1C1917]">
                    {copy.dayShort(nextAlert.day)} · {nextAlert.shortDate} ·{' '}
                    {nextAlert.formattedTime}
                  </strong>
                </p>
              ) : (
                <p className="text-[#57534E]">{copy.noUpcomingAlerts}</p>
              )}
            </div>
          </div>

          {/* Right: 8-Day Selection Grid */}
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between gap-3 mb-2.5">
              <span className="text-xs font-medium uppercase tracking-wider text-[#57534E]">
                {copy.daysLabel}
              </span>
              <div className="flex items-center gap-3 text-xs">
                <button
                  type="button"
                  onClick={handleSelectAllDays}
                  className="font-medium text-[#1D3B6E] hover:underline cursor-pointer py-0.5"
                >
                  {copy.selectAll}
                </button>
                <span aria-hidden="true" className="text-[#D6CEBE]">
                  ·
                </span>
                <button
                  type="button"
                  onClick={handleClearDays}
                  className="font-medium text-[#57534E] hover:text-[#1C1917] hover:underline cursor-pointer py-0.5"
                >
                  {copy.clearAll}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {CHANUKAH_5787_DATES.map((meta) => {
                const checked = prefs.days.includes(meta.day);
                return (
                  <button
                    key={meta.day}
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    onClick={() => handleToggleDay(meta.day)}
                    className={`min-h-[48px] px-3 py-2 rounded-lg border text-start transition-colors cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-[#1D3B6E] ${
                      checked
                        ? 'bg-[#F9F6F0] border-[#1D3B6E] text-[#1C1917]'
                        : 'bg-white border-[#E2DBD0] text-[#78716C] hover:border-[#C7BFB2]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="text-xs font-semibold tabular-nums whitespace-nowrap">
                        {copy.dayShort(meta.day)}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`w-4 h-4 rounded-[3px] border flex items-center justify-center shrink-0 ${
                          checked
                            ? 'bg-[#1D3B6E] border-[#1D3B6E] text-[#F9F6F0]'
                            : 'bg-white border-[#C7BFB2]'
                        }`}
                      >
                        {checked && <Check className="w-3 h-3" strokeWidth={2.5} />}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-[#57534E] tabular-nums truncate">
                      {meta.shortDate[lang] ?? meta.shortDate.en}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Footer Row: Test Alert Trigger + Transparent Browser Tab Note */}
      {supported && permission !== 'denied' && (
        <div className="mt-5 pt-4 border-t border-[#E2DBD0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs text-[#57534E] leading-relaxed max-w-xl">{copy.browserTabNote}</p>

          <button
            type="button"
            disabled={isRequesting}
            onClick={handleSendTest}
            className="inline-flex items-center justify-center gap-2 px-3.5 min-h-[40px] py-2 rounded-lg text-xs sm:text-sm font-medium text-[#1D3B6E] bg-[#F9F6F0] border border-[#D6CEBE] hover:bg-[#EFEAE0] transition-colors whitespace-nowrap shrink-0 cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-[#1D3B6E] disabled:opacity-60"
          >
            <Send className="w-3.5 h-3.5 shrink-0" />
            <span>{copy.testButton(selectedDay)}</span>
          </button>
        </div>
      )}

      {/* Inline Confirmation / Preview Card After Test Alert */}
      {lastPreview && lastPreview.ok && (
        <div
          role="status"
          aria-live="polite"
          className="mt-4 p-4 rounded-xl bg-[#F9F6F0] border border-[#D6CEBE] flex items-start gap-3"
        >
          <BellRing className="w-4 h-4 text-[#B86F14] mt-0.5 shrink-0" />
          <div className="min-w-0 flex-1 text-xs">
            <p className="font-semibold text-[#1C1917]">
              {copy.testSentConfirmation(lastPreview.day)}
            </p>
            <p className="mt-1 font-serif text-sm text-[#1D3B6E]">{lastPreview.title}</p>
            <p className="mt-0.5 text-[#44403C] leading-relaxed">{lastPreview.body}</p>
            {!lastPreview.nativeDispatched && (
              <p className="mt-1.5 text-[11px] text-[#57534E]">{copy.testFallbackNotice}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
