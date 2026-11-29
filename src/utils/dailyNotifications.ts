import { DAILY_INSIGHTS } from '../data/chanukahData';
import { getLocalizedDailyInsight } from '../i18n/liturgyTranslations';
import { SITE_LANGUAGES, TRANSLATIONS, type SiteLangId } from '../i18n/translations';

export const NOTIF_PREFS_STORAGE_KEY = 'ohr_chanukah_daily_notifications_v1';
export const NOTIF_PREFS_EVENT = 'ohr-chanukah-notif-prefs-changed';
export const OPEN_CHANUKAH_DAY_EVENT = 'ohr-chanukah-open-day';

export interface DailyNotificationPrefs {
  enabled: boolean;
  /** 24-hour local time string "HH:MM", default "16:30" */
  time: string;
  /** Enabled Chanukah days (1..8) */
  days: number[];
  /** Map of day (1..8) -> ISO date string ("YYYY-MM-DD") already notified */
  notifiedDates: Record<number, string>;
}

export interface ChanukahDayDateMeta {
  day: number;
  isoDate: string; // Local YYYY-MM-DD for Chanukah 5787 (Dec 4 – Dec 11, 2026)
  shortDate: Record<SiteLangId, string>;
}

export const CHANUKAH_5787_DATES: ChanukahDayDateMeta[] = [
  {
    day: 1,
    isoDate: '2026-12-04',
    shortDate: {
      en: 'Fri, Dec 4',
      he: 'ו׳, 4 בדצמ׳',
      fr: 'Ven. 4 déc.',
      es: 'Vie, 4 dic',
      ru: 'Пт, 4 дек',
    },
  },
  {
    day: 2,
    isoDate: '2026-12-05',
    shortDate: {
      en: 'Sat, Dec 5',
      he: 'שבת, 5 בדצמ׳',
      fr: 'Sam. 5 déc.',
      es: 'Sáb, 5 dic',
      ru: 'Сб, 5 дек',
    },
  },
  {
    day: 3,
    isoDate: '2026-12-06',
    shortDate: {
      en: 'Sun, Dec 6',
      he: 'א׳, 6 בדצמ׳',
      fr: 'Dim. 6 déc.',
      es: 'Dom, 6 dic',
      ru: 'Вс, 6 дек',
    },
  },
  {
    day: 4,
    isoDate: '2026-12-07',
    shortDate: {
      en: 'Mon, Dec 7',
      he: 'ב׳, 7 בדצמ׳',
      fr: 'Lun. 7 déc.',
      es: 'Lun, 7 dic',
      ru: 'Пн, 7 дек',
    },
  },
  {
    day: 5,
    isoDate: '2026-12-08',
    shortDate: {
      en: 'Tue, Dec 8',
      he: 'ג׳, 8 בדצמ׳',
      fr: 'Mar. 8 déc.',
      es: 'Mar, 8 dic',
      ru: 'Вт, 8 дек',
    },
  },
  {
    day: 6,
    isoDate: '2026-12-09',
    shortDate: {
      en: 'Wed, Dec 9',
      he: 'ד׳, 9 בדצמ׳',
      fr: 'Mer. 9 déc.',
      es: 'Mié, 9 dic',
      ru: 'Ср, 9 дек',
    },
  },
  {
    day: 7,
    isoDate: '2026-12-10',
    shortDate: {
      en: 'Thu, Dec 10',
      he: 'ה׳, 10 בדצמ׳',
      fr: 'Jeu. 10 déc.',
      es: 'Jue, 10 dic',
      ru: 'Чт, 10 дек',
    },
  },
  {
    day: 8,
    isoDate: '2026-12-11',
    shortDate: {
      en: 'Fri, Dec 11',
      he: 'ו׳, 11 בדצמ׳',
      fr: 'Ven. 11 déc.',
      es: 'Vie, 11 dic',
      ru: 'Пт, 11 дек',
    },
  },
];

export const DEFAULT_NOTIFICATION_PREFS: DailyNotificationPrefs = {
  enabled: false,
  time: '16:30',
  days: [1, 2, 3, 4, 5, 6, 7, 8],
  notifiedDates: {},
};

export interface NotificationCopy {
  buttonLabel: string;
  buttonActiveLabel: string;
  panelKicker: string;
  panelTitle: string;
  panelDescription: string;
  enableAction: string;
  disableAction: string;
  permissionDeniedHint: string;
  unsupportedHint: string;
  timeLabel: string;
  daysLabel: string;
  selectAll: string;
  clearAll: string;
  nextAlertPrefix: string;
  noUpcomingAlerts: string;
  testButton: (day: number) => string;
  testSentConfirmation: (day: number) => string;
  testFallbackNotice: string;
  browserTabNote: string;
  closeLabel: string;
  dayShort: (day: number) => string;
  notificationPrefix: (day: number) => string;
  actionPrefix: string;
}

export const NOTIFICATION_COPY: Record<SiteLangId, NotificationCopy> = {
  en: {
    buttonLabel: 'Daily Alerts',
    buttonActiveLabel: 'Daily Alerts On',
    panelKicker: 'WEB NOTIFICATIONS · CHANUKAH 5787',
    panelTitle: 'Daily Inspiration Browser Alerts',
    panelDescription:
      'Receive a browser notification with the daily Chabad teaching and practical light action for each of the eight days of Chanukah.',
    enableAction: 'Enable Daily Alerts',
    disableAction: 'Turn Off Alerts',
    permissionDeniedHint:
      'Browser notifications are currently blocked for this site. Please allow notifications in your browser address bar settings, then try again.',
    unsupportedHint:
      'This browser does not support Web Notifications. You can still use the printable 8-day checklist.',
    timeLabel: 'Daily alert time',
    daysLabel: 'Alert days (Chanukah 5787)',
    selectAll: 'All 8 days',
    clearAll: 'Clear',
    nextAlertPrefix: 'Next scheduled alert:',
    noUpcomingAlerts: 'Select at least one upcoming Chanukah day above to schedule an alert.',
    testButton: (day) => `Send Test Alert (Day ${day})`,
    testSentConfirmation: (day) => `Browser notification sent for Day ${day}.`,
    testFallbackNotice:
      'Preview shown below (your browser or embedded preview may suppress native OS popups).',
    browserTabNote:
      'Browser alerts fire automatically at your chosen time whenever Ohr Chanukah is open in a browser tab.',
    closeLabel: 'Close',
    dayShort: (day) => `Day ${day}`,
    notificationPrefix: (day) => `Chanukah Day ${day}`,
    actionPrefix: 'Today’s Action:',
  },
  he: {
    buttonLabel: 'התראות יומיות',
    buttonActiveLabel: 'התראות פעילות',
    panelKicker: 'התראות דפדפן · חנוכה תשפ״ז',
    panelTitle: 'התראות השראה יומית לשמונת ימי חנוכה',
    panelDescription:
      'קבלו התראת דפדפן יומית עם רעיון חב״די קצר ופעולת אור מעשית לכל אחד משמונת ימי החנוכה.',
    enableAction: 'הפעלת התראות יומיות',
    disableAction: 'כיבוי התראות',
    permissionDeniedHint:
      'התראות הדפדפן חסומות כרגע עבור אתר זה. יש לאפשר התראות בהגדרות הדפדפן ולנסות שוב.',
    unsupportedHint:
      'דפדפן זה אינו תומך בהתראות אינטרנט. ניתן להשתמש בלוח 8 הימים להדפסה.',
    timeLabel: 'שעת ההתראה היומית',
    daysLabel: 'ימי התראה (חנוכה תשפ״ז)',
    selectAll: 'כל 8 הימים',
    clearAll: 'נקה',
    nextAlertPrefix: 'ההתראה הבאה המתוזמנת:',
    noUpcomingAlerts: 'בחרו לפחות יום חנוכה אחד קרוב כדי לתזמן התראה.',
    testButton: (day) => `שלח התראת ניסיון (יום ${day})`,
    testSentConfirmation: (day) => `התראת דפדפן נשלחה עבור יום ${day}.`,
    testFallbackNotice:
      'תצוגה מקדימה מוצגת מטה (ייתכן שהדפדפן או התצוגה המשובצת מסתירים חלונות התראה).',
    browserTabNote:
      'ההתראות מופעלות אוטומטית בשעה שבחרתם כאשר האתר פתוח בלשונית הדפדפן.',
    closeLabel: 'סגירה',
    dayShort: (day) => `יום ${day}`,
    notificationPrefix: (day) => `חנוכה יום ${day}`,
    actionPrefix: 'פעולת היום:',
  },
  fr: {
    buttonLabel: 'Alertes quotidiennes',
    buttonActiveLabel: 'Alertes activées',
    panelKicker: 'NOTIFICATIONS WEB · HANOUKKA 5787',
    panelTitle: 'Alertes quotidiennes d’inspiration',
    panelDescription:
      'Recevez une notification du navigateur avec l’enseignement du jour et une action lumineuse pour chacun des huit jours de Hanoukka.',
    enableAction: 'Activer les alertes',
    disableAction: 'Désactiver les alertes',
    permissionDeniedHint:
      'Les notifications sont bloquées pour ce site. Autorisez-les dans les paramètres du navigateur puis réessayez.',
    unsupportedHint:
      'Ce navigateur ne prend pas en charge les notifications Web. Vous pouvez utiliser le calendrier imprimable.',
    timeLabel: 'Heure de l’alerte',
    daysLabel: 'Jours d’alerte (Hanoukka 5787)',
    selectAll: 'Les 8 jours',
    clearAll: 'Effacer',
    nextAlertPrefix: 'Prochaine alerte prévue :',
    noUpcomingAlerts: 'Sélectionnez au moins un jour à venir pour programmer une alerte.',
    testButton: (day) => `Tester l’alerte (Jour ${day})`,
    testSentConfirmation: (day) => `Notification envoyée pour le Jour ${day}.`,
    testFallbackNotice:
      'Aperçu affiché ci-dessous (le navigateur peut masquer les fenêtres système).',
    browserTabNote:
      'Les alertes se déclenchent automatiquement à l’heure choisie tant que cet onglet reste ouvert.',
    closeLabel: 'Fermer',
    dayShort: (day) => `Jour ${day}`,
    notificationPrefix: (day) => `Hanoukka · Jour ${day}`,
    actionPrefix: 'Action du jour :',
  },
  es: {
    buttonLabel: 'Alertas diarias',
    buttonActiveLabel: 'Alertas activas',
    panelKicker: 'NOTIFICACIONES WEB · JÁNUKA 5787',
    panelTitle: 'Alertas diarias de inspiración',
    panelDescription:
      'Recibe una notificación del navegador con la enseñanza diaria y la acción de luz para cada uno de los ocho días de Jánuka.',
    enableAction: 'Activar alertas diarias',
    disableAction: 'Desactivar alertas',
    permissionDeniedHint:
      'Las notificaciones están bloqueadas para este sitio. Permítelas en la configuración del navegador e inténtalo de nuevo.',
    unsupportedHint:
      'Este navegador no admite notificaciones web. Puedes usar el calendario imprimible de 8 días.',
    timeLabel: 'Hora diaria de alerta',
    daysLabel: 'Días de alerta (Jánuka 5787)',
    selectAll: 'Los 8 días',
    clearAll: 'Limpiar',
    nextAlertPrefix: 'Próxima alerta programada:',
    noUpcomingAlerts: 'Selecciona al menos un día próximo de Jánuka para programar una alerta.',
    testButton: (day) => `Enviar alerta de prueba (Día ${day})`,
    testSentConfirmation: (day) => `Notificación enviada para el Día ${day}.`,
    testFallbackNotice:
      'Vista previa abajo (tu navegador puede ocultar las notificaciones emergentes).',
    browserTabNote:
      'Las alertas del navegador se activan automáticamente a la hora elegida mientras esta pestaña permanezca abierta.',
    closeLabel: 'Cerrar',
    dayShort: (day) => `Día ${day}`,
    notificationPrefix: (day) => `Jánuka · Día ${day}`,
    actionPrefix: 'Acción de hoy:',
  },
  ru: {
    buttonLabel: 'Уведомления',
    buttonActiveLabel: 'Уведомления вкл.',
    panelKicker: 'ВЕБ-УВЕДОМЛЕНИЯ · ХАНУКА 5787',
    panelTitle: 'Ежедневные уведомления с вдохновением',
    panelDescription:
      'Получайте уведомления браузера с ежедневной идеей дня и практическим действием на каждый из восьми дней Хануки.',
    enableAction: 'Включить уведомления',
    disableAction: 'Отключить уведомления',
    permissionDeniedHint:
      'Уведомления заблокированы для этого сайта. Разрешите их в настройках браузера и попробуйте снова.',
    unsupportedHint:
      'Ваш браузер не поддерживает веб-уведомления. Вы можете распечатать календарь на 8 дней.',
    timeLabel: 'Время уведомления',
    daysLabel: 'Дни уведомлений (Ханука 5787)',
    selectAll: 'Все 8 дней',
    clearAll: 'Очистить',
    nextAlertPrefix: 'Ближайшее уведомление:',
    noUpcomingAlerts: 'Выберите хотя бы один предстоящий день Хануки выше.',
    testButton: (day) => `Тестовое уведомление (День ${day})`,
    testSentConfirmation: (day) => `Уведомление отправлено для Дня ${day}.`,
    testFallbackNotice:
      'Предпросмотр ниже (браузер может скрывать системные всплывающие окна).',
    browserTabNote:
      'Уведомления срабатывают автоматически в выбранное время, пока сайт открыт во вкладке браузера.',
    closeLabel: 'Закрыть',
    dayShort: (day) => `День ${day}`,
    notificationPrefix: (day) => `Ханука · День ${day}`,
    actionPrefix: 'Дело дня:',
  },
};

export function isNotificationsSupported(): boolean {
  return typeof window !== 'undefined' && 'Notification' in window;
}

export function getNotificationPermission(): NotificationPermission | 'unsupported' {
  if (!isNotificationsSupported()) return 'unsupported';
  return window.Notification.permission;
}

export async function requestNotificationPermission(): Promise<
  NotificationPermission | 'unsupported'
> {
  if (!isNotificationsSupported()) return 'unsupported';
  try {
    const result = await window.Notification.requestPermission();
    return result;
  } catch {
    return window.Notification.permission;
  }
}

export function loadNotificationPrefs(): DailyNotificationPrefs {
  if (typeof window === 'undefined') return DEFAULT_NOTIFICATION_PREFS;
  try {
    const raw = window.localStorage.getItem(NOTIF_PREFS_STORAGE_KEY);
    if (!raw) return DEFAULT_NOTIFICATION_PREFS;
    const parsed = JSON.parse(raw) as Partial<DailyNotificationPrefs>;
    const days = Array.isArray(parsed.days)
      ? parsed.days.filter((n): n is number => typeof n === 'number' && n >= 1 && n <= 8)
      : DEFAULT_NOTIFICATION_PREFS.days;
    const time =
      typeof parsed.time === 'string' && /^\d{2}:\d{2}$/.test(parsed.time)
        ? parsed.time
        : DEFAULT_NOTIFICATION_PREFS.time;
    const notifiedDates =
      parsed.notifiedDates && typeof parsed.notifiedDates === 'object'
        ? parsed.notifiedDates
        : {};
    return {
      enabled: Boolean(parsed.enabled),
      time,
      days,
      notifiedDates,
    };
  } catch {
    return DEFAULT_NOTIFICATION_PREFS;
  }
}

export function saveNotificationPrefs(prefs: DailyNotificationPrefs): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(NOTIF_PREFS_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage write errors
  }
  window.dispatchEvent(new CustomEvent(NOTIF_PREFS_EVENT, { detail: prefs }));
}

/** Build a clean SVG menorah badge data URI for notification icons */
const MENORAH_ICON_DATA_URI =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#1D3B6E"/><path d="M32 14v32M22 46h20M16 24v6c0 4 4 6 16 6s16-2 16-6v-6M22 24v4c0 2.5 3 4 10 4s10-1.5 10-4v-4" stroke="#F9F6F0" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="32" cy="10" r="3" fill="#F59E0B"/><circle cx="16" cy="20" r="2.2" fill="#F59E0B"/><circle cx="22" cy="20" r="2.2" fill="#F59E0B"/><circle cx="42" cy="20" r="2.2" fill="#F59E0B"/><circle cx="48" cy="20" r="2.2" fill="#F59E0B"/></svg>'
  );

export interface SentNotificationPayload {
  ok: boolean;
  nativeDispatched: boolean;
  reason?: 'unsupported' | 'denied' | 'error';
  day: number;
  title: string;
  body: string;
}

export function buildChanukahNotificationContent(day: number, lang: SiteLangId) {
  const safeDay = Math.min(8, Math.max(1, day));
  const copy = NOTIFICATION_COPY[lang] ?? NOTIFICATION_COPY.en;
  const siteT = TRANSLATIONS[lang] ?? TRANSLATIONS.en;
  const insight = DAILY_INSIGHTS.find((d) => d.day === safeDay) ?? DAILY_INSIGHTS[0];
  const localized = getLocalizedDailyInsight(safeDay, lang);
  const dayTitle = siteT.daily.dayTitles[safeDay] ?? insight.title;

  const title = `${copy.notificationPrefix(safeDay)} · ${dayTitle}`;
  const body = `${localized.subtitle} — ${copy.actionPrefix} ${localized.dailyActionTitle}`;

  return { day: safeDay, title, body };
}

export function sendChanukahDayNotification(
  day: number,
  lang: SiteLangId,
  isTest = false
): SentNotificationPayload {
  const { day: safeDay, title, body } = buildChanukahNotificationContent(day, lang);
  const langMeta = SITE_LANGUAGES[lang] ?? SITE_LANGUAGES.en;

  if (!isNotificationsSupported()) {
    return {
      ok: false,
      nativeDispatched: false,
      reason: 'unsupported',
      day: safeDay,
      title,
      body,
    };
  }

  if (window.Notification.permission !== 'granted') {
    return {
      ok: false,
      nativeDispatched: false,
      reason: 'denied',
      day: safeDay,
      title,
      body,
    };
  }

  try {
    const notification = new window.Notification(title, {
      body,
      icon: MENORAH_ICON_DATA_URI,
      tag: isTest ? `ohr-chanukah-test-day-${safeDay}` : `ohr-chanukah-day-${safeDay}`,
      lang,
      dir: langMeta.dir,
    });

    notification.onclick = () => {
      try {
        window.focus();
      } catch {
        // Ignore focus errors in restricted frames
      }
      window.dispatchEvent(new CustomEvent(OPEN_CHANUKAH_DAY_EVENT, { detail: { day: safeDay } }));
      notification.close();
    };

    return {
      ok: true,
      nativeDispatched: true,
      day: safeDay,
      title,
      body,
    };
  } catch {
    return {
      ok: true,
      nativeDispatched: false,
      reason: 'error',
      day: safeDay,
      title,
      body,
    };
  }
}

export function formatLocalIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseScheduledDate(isoDate: string, timeHHMM: string): Date {
  const [y, m, d] = isoDate.split('-').map(Number);
  const [hh, mm] = timeHHMM.split(':').map(Number);
  return new Date(y, (m || 1) - 1, d || 1, hh || 16, mm || 30, 0, 0);
}

export function formatAlertTimeForLocale(timeHHMM: string, bcp47: string): string {
  const [hh, mm] = timeHHMM.split(':').map(Number);
  const d = new Date(2026, 11, 4, hh || 16, mm || 30, 0, 0);
  try {
    return new Intl.DateTimeFormat(bcp47, {
      hour: 'numeric',
      minute: '2-digit',
    }).format(d);
  } catch {
    return timeHHMM;
  }
}

export interface NextScheduledAlert {
  day: number;
  isoDate: string;
  shortDate: string;
  formattedTime: string;
  targetDate: Date;
}

export function getNextScheduledAlert(
  prefs: DailyNotificationPrefs,
  lang: SiteLangId,
  bcp47: string,
  now: Date = new Date()
): NextScheduledAlert | null {
  const enabledSet = new Set(prefs.days);
  const formattedTime = formatAlertTimeForLocale(prefs.time, bcp47);

  for (const meta of CHANUKAH_5787_DATES) {
    if (!enabledSet.has(meta.day)) continue;
    if (prefs.notifiedDates[meta.day] === meta.isoDate) continue;
    const targetDate = parseScheduledDate(meta.isoDate, prefs.time);
    if (targetDate.getTime() >= now.getTime() - 60_000) {
      return {
        day: meta.day,
        isoDate: meta.isoDate,
        shortDate: meta.shortDate[lang] ?? meta.shortDate.en,
        formattedTime,
        targetDate,
      };
    }
  }
  return null;
}

/**
 * Checks if any enabled Chanukah 5787 day is due right now (same local calendar day
 * and local clock >= preferred reminder time), fires the Web Notification once, and
 * marks it sent in localStorage.
 */
export function checkAndDispatchDueNotification(lang: SiteLangId, now: Date = new Date()): void {
  const prefs = loadNotificationPrefs();
  if (!prefs.enabled) return;
  if (getNotificationPermission() !== 'granted') return;

  const todayIso = formatLocalIsoDate(now);
  const todayMeta = CHANUKAH_5787_DATES.find((d) => d.isoDate === todayIso);
  if (!todayMeta) return;
  if (!prefs.days.includes(todayMeta.day)) return;
  if (prefs.notifiedDates[todayMeta.day] === todayIso) return;

  const dueAt = parseScheduledDate(todayMeta.isoDate, prefs.time);
  if (now.getTime() < dueAt.getTime()) return;

  const result = sendChanukahDayNotification(todayMeta.day, lang, false);
  if (result.ok) {
    saveNotificationPrefs({
      ...prefs,
      notifiedDates: {
        ...prefs.notifiedDates,
        [todayMeta.day]: todayIso,
      },
    });
  }
}
