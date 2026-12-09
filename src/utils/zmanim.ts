import type { SiteLangId } from '../i18n/translations';

export interface ZmanimCity {
  id: string;
  name: string;
  region: string;
  country: string;
  lat: number;
  lng: number;
  timeZone: string;
  isIsrael?: boolean;
  /** Standard Erev Shabbat candle lighting offset before sunset (usually 18; Jerusalem 40) */
  shabbatOffsetMin?: number;
}

export interface NightZmanim {
  day: number;
  isoDate: string; // YYYY-MM-DD (evening)
  kind: 'erev-shabbat' | 'motzaei-shabbat' | 'weekday';
  sunsetEpochMs: number;
  nightfallEpochMs: number;
  recommendedEpochMs: number;
  sunsetFormatted: string;
  nightfallFormatted: string;
  recommendedFormatted: string;
}

export const ZMANIM_STORAGE_KEY = 'ohr-chanukah-zmanim-location';
export const ZMANIM_CHANGED_EVENT = 'ohr-chanukah-zmanim-changed';

export const ZMANIM_CITIES: ZmanimCity[] = [
  { id: 'brooklyn', name: 'New York (Crown Heights)', region: 'NY', country: 'USA', lat: 40.6694, lng: -73.9422, timeZone: 'America/New_York' },
  { id: 'jerusalem', name: 'Jerusalem', region: 'Israel', country: 'Israel', lat: 31.7683, lng: 35.2137, timeZone: 'Asia/Jerusalem', isIsrael: true, shabbatOffsetMin: 40 },
  { id: 'tel-aviv', name: 'Tel Aviv', region: 'Israel', country: 'Israel', lat: 32.0853, lng: 34.7818, timeZone: 'Asia/Jerusalem', isIsrael: true, shabbatOffsetMin: 20 },
  { id: 'safed', name: 'Tzfat (Safed)', region: 'Israel', country: 'Israel', lat: 32.9646, lng: 35.496, timeZone: 'Asia/Jerusalem', isIsrael: true, shabbatOffsetMin: 30 },
  { id: 'monsey', name: 'Monsey', region: 'NY', country: 'USA', lat: 41.1112, lng: -74.0685, timeZone: 'America/New_York' },
  { id: 'lakewood', name: 'Lakewood', region: 'NJ', country: 'USA', lat: 40.0979, lng: -74.2176, timeZone: 'America/New_York' },
  { id: 'miami', name: 'Miami', region: 'FL', country: 'USA', lat: 25.7617, lng: -80.1918, timeZone: 'America/New_York' },
  { id: 'boca-raton', name: 'Boca Raton', region: 'FL', country: 'USA', lat: 26.3683, lng: -80.1289, timeZone: 'America/New_York' },
  { id: 'los-angeles', name: 'Los Angeles', region: 'CA', country: 'USA', lat: 34.0522, lng: -118.2437, timeZone: 'America/Los_Angeles' },
  { id: 'san-francisco', name: 'San Francisco', region: 'CA', country: 'USA', lat: 37.7749, lng: -122.4194, timeZone: 'America/Los_Angeles' },
  { id: 'seattle', name: 'Seattle', region: 'WA', country: 'USA', lat: 47.6062, lng: -122.3321, timeZone: 'America/Los_Angeles' },
  { id: 'chicago', name: 'Chicago', region: 'IL', country: 'USA', lat: 41.8781, lng: -87.6298, timeZone: 'America/Chicago' },
  { id: 'dallas', name: 'Dallas', region: 'TX', country: 'USA', lat: 32.7767, lng: -96.797, timeZone: 'America/Chicago' },
  { id: 'houston', name: 'Houston', region: 'TX', country: 'USA', lat: 29.7604, lng: -95.3698, timeZone: 'America/Chicago' },
  { id: 'boston', name: 'Boston', region: 'MA', country: 'USA', lat: 42.3601, lng: -71.0589, timeZone: 'America/New_York' },
  { id: 'baltimore', name: 'Baltimore', region: 'MD', country: 'USA', lat: 39.2904, lng: -76.6122, timeZone: 'America/New_York' },
  { id: 'atlanta', name: 'Atlanta', region: 'GA', country: 'USA', lat: 33.749, lng: -84.388, timeZone: 'America/New_York' },
  { id: 'detroit', name: 'Detroit', region: 'MI', country: 'USA', lat: 42.3314, lng: -83.0458, timeZone: 'America/Detroit' },
  { id: 'cleveland', name: 'Cleveland', region: 'OH', country: 'USA', lat: 41.4993, lng: -81.6944, timeZone: 'America/New_York' },
  { id: 'denver', name: 'Denver', region: 'CO', country: 'USA', lat: 39.7392, lng: -104.9903, timeZone: 'America/Denver' },
  { id: 'phoenix', name: 'Phoenix', region: 'AZ', country: 'USA', lat: 33.4484, lng: -112.074, timeZone: 'America/Phoenix' },
  { id: 'las-vegas', name: 'Las Vegas', region: 'NV', country: 'USA', lat: 36.1699, lng: -115.1398, timeZone: 'America/Los_Angeles' },
  { id: 'toronto', name: 'Toronto', region: 'ON', country: 'Canada', lat: 43.6532, lng: -79.3832, timeZone: 'America/Toronto' },
  { id: 'montreal', name: 'Montreal', region: 'QC', country: 'Canada', lat: 45.5017, lng: -73.5673, timeZone: 'America/Toronto' },
  { id: 'vancouver', name: 'Vancouver', region: 'BC', country: 'Canada', lat: 49.2827, lng: -123.1207, timeZone: 'America/Vancouver' },
  { id: 'london', name: 'London', region: 'England', country: 'UK', lat: 51.5072, lng: -0.1276, timeZone: 'Europe/London' },
  { id: 'manchester', name: 'Manchester', region: 'England', country: 'UK', lat: 53.4808, lng: -2.2426, timeZone: 'Europe/London' },
  { id: 'paris', name: 'Paris', region: 'Île-de-France', country: 'France', lat: 48.8566, lng: 2.3522, timeZone: 'Europe/Paris' },
  { id: 'marseille', name: 'Marseille', region: 'Provence', country: 'France', lat: 43.2965, lng: 5.3698, timeZone: 'Europe/Paris' },
  { id: 'antwerp', name: 'Antwerp', region: 'Flanders', country: 'Belgium', lat: 51.2194, lng: 4.4025, timeZone: 'Europe/Brussels' },
  { id: 'amsterdam', name: 'Amsterdam', region: 'North Holland', country: 'Netherlands', lat: 52.3676, lng: 4.9041, timeZone: 'Europe/Amsterdam' },
  { id: 'berlin', name: 'Berlin', region: 'Berlin', country: 'Germany', lat: 52.52, lng: 13.405, timeZone: 'Europe/Berlin' },
  { id: 'zurich', name: 'Zurich', region: 'Zurich', country: 'Switzerland', lat: 47.3769, lng: 8.5417, timeZone: 'Europe/Zurich' },
  { id: 'vienna', name: 'Vienna', region: 'Vienna', country: 'Austria', lat: 48.2082, lng: 16.3738, timeZone: 'Europe/Vienna' },
  { id: 'rome', name: 'Rome', region: 'Lazio', country: 'Italy', lat: 41.9028, lng: 12.4964, timeZone: 'Europe/Rome' },
  { id: 'madrid', name: 'Madrid', region: 'Madrid', country: 'Spain', lat: 40.4168, lng: -3.7038, timeZone: 'Europe/Madrid' },
  { id: 'moscow', name: 'Moscow', region: 'Moscow', country: 'Russia', lat: 55.7558, lng: 37.6173, timeZone: 'Europe/Moscow' },
  { id: 'st-petersburg', name: 'Saint Petersburg', region: 'NW', country: 'Russia', lat: 59.9343, lng: 30.3351, timeZone: 'Europe/Moscow' },
  { id: 'kyiv', name: 'Kyiv', region: 'Kyiv', country: 'Ukraine', lat: 50.4501, lng: 30.5234, timeZone: 'Europe/Kyiv' },
  { id: 'buenos-aires', name: 'Buenos Aires', region: 'BA', country: 'Argentina', lat: -34.6037, lng: -58.3816, timeZone: 'America/Argentina/Buenos_Aires' },
  { id: 'mexico-city', name: 'Mexico City', region: 'CDMX', country: 'Mexico', lat: 19.4326, lng: -99.1332, timeZone: 'America/Mexico_City' },
  { id: 'sao-paulo', name: 'São Paulo', region: 'SP', country: 'Brazil', lat: -23.5505, lng: -46.6333, timeZone: 'America/Sao_Paulo' },
  { id: 'melbourne', name: 'Melbourne', region: 'VIC', country: 'Australia', lat: -37.8136, lng: 144.9631, timeZone: 'Australia/Melbourne' },
  { id: 'sydney', name: 'Sydney', region: 'NSW', country: 'Australia', lat: -33.8688, lng: 151.2093, timeZone: 'Australia/Sydney' },
  { id: 'johannesburg', name: 'Johannesburg', region: 'Gauteng', country: 'South Africa', lat: -26.2041, lng: 28.0473, timeZone: 'Africa/Johannesburg' },
  { id: 'dubai', name: 'Dubai', region: 'Dubai', country: 'UAE', lat: 25.2048, lng: 55.2708, timeZone: 'Asia/Dubai' },
  { id: 'tokyo', name: 'Tokyo', region: 'Kanto', country: 'Japan', lat: 35.6762, lng: 139.6503, timeZone: 'Asia/Tokyo' },
];

const CHANUKAH_5787_DATES: Array<{
  day: number;
  year: number;
  month: number; // 1-12
  date: number;
  isoDate: string;
  kind: 'erev-shabbat' | 'motzaei-shabbat' | 'weekday';
}> = [
  { day: 1, year: 2026, month: 12, date: 4, isoDate: '2026-12-04', kind: 'erev-shabbat' },
  { day: 2, year: 2026, month: 12, date: 5, isoDate: '2026-12-05', kind: 'motzaei-shabbat' },
  { day: 3, year: 2026, month: 12, date: 6, isoDate: '2026-12-06', kind: 'weekday' },
  { day: 4, year: 2026, month: 12, date: 7, isoDate: '2026-12-07', kind: 'weekday' },
  { day: 5, year: 2026, month: 12, date: 8, isoDate: '2026-12-08', kind: 'weekday' },
  { day: 6, year: 2026, month: 12, date: 9, isoDate: '2026-12-09', kind: 'weekday' },
  { day: 7, year: 2026, month: 12, date: 10, isoDate: '2026-12-10', kind: 'weekday' },
  { day: 8, year: 2026, month: 12, date: 11, isoDate: '2026-12-11', kind: 'erev-shabbat' },
];

const DEG_TO_RAD = Math.PI / 180;
const RAD_TO_DEG = 180 / Math.PI;

/**
 * Pure NOAA astronomical solar evening event calculation.
 * Returns UTC epoch milliseconds when the sun reaches the requested zenith angle
 * (90.833° for apparent sunset, 98.5° for halachic nightfall / Tzeit Hakochavim).
 */
export function calcSolarEveningEpochMs(
  year: number,
  month: number,
  day: number,
  lat: number,
  lng: number,
  zenithDeg: number
): number {
  const startOfYearUtc = Date.UTC(year, 0, 1);
  const targetMidnightUtc = Date.UTC(year, month - 1, day);
  const dayOfYear = Math.floor((targetMidnightUtc - startOfYearUtc) / 86_400_000) + 1;

  // Fractional year gamma (radians) at approx 18:00 local time
  const gamma = ((2 * Math.PI) / 365) * (dayOfYear - 1 + (18 - 12) / 24);

  // Equation of time (minutes)
  const eqTime =
    229.18 *
    (0.000075 +
      0.001868 * Math.cos(gamma) -
      0.032077 * Math.sin(gamma) -
      0.014615 * Math.cos(2 * gamma) -
      0.040849 * Math.sin(2 * gamma));

  // Solar declination angle (radians)
  const decl =
    0.006918 -
    0.399912 * Math.cos(gamma) +
    0.070257 * Math.sin(gamma) -
    0.006758 * Math.cos(2 * gamma) +
    0.000907 * Math.sin(2 * gamma) -
    0.002697 * Math.cos(3 * gamma) +
    0.00148 * Math.sin(3 * gamma);

  const latRad = lat * DEG_TO_RAD;
  const zenithRad = zenithDeg * DEG_TO_RAD;

  const cosHA =
    Math.cos(zenithRad) / (Math.cos(latRad) * Math.cos(decl)) -
    Math.tan(latRad) * Math.tan(decl);

  // Clamp for extreme polar latitudes
  const clampedCosHA = Math.max(-0.999, Math.min(0.999, cosHA));
  const hourAngleDeg = Math.acos(clampedCosHA) * RAD_TO_DEG;

  // Evening event in minutes from 00:00 UTC of that civil date
  // Note: NOAA uses longitude positive east; +hourAngleDeg gives sunset (evening)
  const utcMinutes = 720 - 4 * (lng - hourAngleDeg) - eqTime;

  return targetMidnightUtc + Math.round(utcMinutes * 60_000);
}

export function formatZmanTime(
  epochMs: number,
  timeZone: string,
  lang: SiteLangId = 'en'
): string {
  const localeMap: Record<SiteLangId, string> = {
    en: 'en-US',
    he: 'he-IL',
    fr: 'fr-FR',
    es: 'es-ES',
    ru: 'ru-RU',
  };
  try {
    return new Intl.DateTimeFormat(localeMap[lang] ?? 'en-US', {
      hour: 'numeric',
      minute: '2-digit',
      timeZone,
    }).format(new Date(epochMs));
  } catch {
    return new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    }).format(new Date(epochMs));
  }
}

export function computeChanukahScheduleForCity(
  city: ZmanimCity,
  lang: SiteLangId = 'en'
): NightZmanim[] {
  const shabbatOffset = city.shabbatOffsetMin ?? 18;

  return CHANUKAH_5787_DATES.map((d) => {
    const sunsetEpochMs = calcSolarEveningEpochMs(
      d.year,
      d.month,
      d.date,
      city.lat,
      city.lng,
      90.833
    );
    // Standard 8.5° nightfall (Tzeit Hakochavim); guarantee at least 35 min after sunset
    const rawNightfall = calcSolarEveningEpochMs(
      d.year,
      d.month,
      d.date,
      city.lat,
      city.lng,
      98.5
    );
    const nightfallEpochMs = Math.max(rawNightfall, sunsetEpochMs + 35 * 60_000);

    let recommendedEpochMs = sunsetEpochMs;
    if (d.kind === 'erev-shabbat') {
      recommendedEpochMs = sunsetEpochMs - shabbatOffset * 60_000;
    } else if (d.kind === 'motzaei-shabbat') {
      recommendedEpochMs = nightfallEpochMs;
    } else {
      // Chabad custom: at sunset (with nightfall shown alongside)
      recommendedEpochMs = sunsetEpochMs;
    }

    return {
      day: d.day,
      isoDate: d.isoDate,
      kind: d.kind,
      sunsetEpochMs,
      nightfallEpochMs,
      recommendedEpochMs,
      sunsetFormatted: formatZmanTime(sunsetEpochMs, city.timeZone, lang),
      nightfallFormatted: formatZmanTime(nightfallEpochMs, city.timeZone, lang),
      recommendedFormatted: formatZmanTime(recommendedEpochMs, city.timeZone, lang),
    };
  });
}

export function loadSavedZmanimCity(): ZmanimCity | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(ZMANIM_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ZmanimCity;
    if (
      parsed &&
      typeof parsed.name === 'string' &&
      typeof parsed.lat === 'number' &&
      typeof parsed.lng === 'number' &&
      typeof parsed.timeZone === 'string'
    ) {
      return parsed;
    }
  } catch {
    // Ignore invalid storage
  }
  return null;
}

export function saveZmanimCity(city: ZmanimCity | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (city) {
      localStorage.setItem(ZMANIM_STORAGE_KEY, JSON.stringify(city));
    } else {
      localStorage.removeItem(ZMANIM_STORAGE_KEY);
    }
    window.dispatchEvent(new CustomEvent(ZMANIM_CHANGED_EVENT, { detail: city }));
  } catch {
    // Ignore storage error
  }
}

export function findNearestCity(lat: number, lng: number): { city: ZmanimCity; distanceKm: number } {
  let best = ZMANIM_CITIES[0];
  let bestDist = Infinity;

  for (const c of ZMANIM_CITIES) {
    const dLat = (c.lat - lat) * DEG_TO_RAD;
    const dLng = (c.lng - lng) * DEG_TO_RAD;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat * DEG_TO_RAD) *
        Math.cos(c.lat * DEG_TO_RAD) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    const dist = 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    if (dist < bestDist) {
      bestDist = dist;
      best = c;
    }
  }

  return { city: best, distanceKm: bestDist };
}

export function createCustomLocationCity(lat: number, lng: number): ZmanimCity {
  const nearest = findNearestCity(lat, lng);
  if (nearest.distanceKm <= 45) {
    return nearest.city;
  }
  let tz = 'UTC';
  try {
    tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch {
    tz = 'UTC';
  }
  const latStr = `${Math.abs(lat).toFixed(2)}°${lat >= 0 ? 'N' : 'S'}`;
  const lngStr = `${Math.abs(lng).toFixed(2)}°${lng >= 0 ? 'E' : 'W'}`;
  return {
    id: 'custom-gps',
    name: `My Location (${latStr}, ${lngStr})`,
    region: tz.split('/').pop()?.replace(/_/g, ' ') ?? '',
    country: 'Local',
    lat,
    lng,
    timeZone: tz,
  };
}

export interface CountdownState {
  targetNight: NightZmanim;
  remainingMs: number;
  status: 'upcoming' | 'tonight' | 'passed';
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function getNextLightingCountdown(
  schedule: NightZmanim[],
  nowMs: number = Date.now()
): CountdownState {
  // Find the first night whose recommended time (plus 90 min grace window) is still in the future
  const upcoming = schedule.find((n) => n.recommendedEpochMs > nowMs);
  if (upcoming) {
    const diff = Math.max(0, upcoming.recommendedEpochMs - nowMs);
    const totalSec = Math.floor(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const seconds = totalSec % 60;
    return {
      targetNight: upcoming,
      remainingMs: diff,
      status: days === 0 && hours < 18 ? 'tonight' : 'upcoming',
      days,
      hours,
      minutes,
      seconds,
    };
  }

  // Fallback to Night 8 if Chanukah 5787 has concluded
  const last = schedule[schedule.length - 1];
  return {
    targetNight: last,
    remainingMs: 0,
    status: 'passed',
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  };
}

/**
 * Detects tonight's Chanukah night (1–8) for Chanukah 5787 (Dec 4 – Dec 12, 2026)
 * based on the user's local calendar date. Returns null outside Chanukah.
 */
export function detectChanukahNight(now: Date = new Date()): number | null {
  const y = now.getFullYear();
  const m = now.getMonth() + 1;
  const d = now.getDate();
  const iso = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  const match = CHANUKAH_5787_DATES.find((entry) => entry.isoDate === iso);
  if (match) return match.day;
  // Dec 12 daytime is still the 8th day of Chanukah (Zot Chanukah)
  if (iso === '2026-12-12') return 8;
  return null;
}

export function getDefaultChanukahNight(now: Date = new Date()): number {
  return detectChanukahNight(now) ?? 1;
}

/* ============================================================================
 * Family 8-Night Lighting Check-Off Persistence
 * ========================================================================== */
export const FAMILY_LIT_STORAGE_KEY = 'ohr-chanukah-family-lit-nights';
export const FAMILY_LIT_CHANGED_EVENT = 'ohr-chanukah-family-lit-changed';

export function loadFamilyLitNights(): number[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(FAMILY_LIT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return Array.from(
        new Set(parsed.filter((n): n is number => typeof n === 'number' && n >= 1 && n <= 8))
      ).sort((a, b) => a - b);
    }
  } catch {
    // Ignore invalid storage
  }
  return [];
}

export function saveFamilyLitNights(nights: number[]): number[] {
  const clean = Array.from(
    new Set(nights.filter((n) => typeof n === 'number' && n >= 1 && n <= 8))
  ).sort((a, b) => a - b);
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(FAMILY_LIT_STORAGE_KEY, JSON.stringify(clean));
      window.dispatchEvent(new CustomEvent(FAMILY_LIT_CHANGED_EVENT, { detail: clean }));
    } catch {
      // Ignore storage restrictions
    }
  }
  return clean;
}

export function toggleFamilyLitNight(night: number): number[] {
  const current = loadFamilyLitNights();
  const next = current.includes(night)
    ? current.filter((n) => n !== night)
    : [...current, night];
  return saveFamilyLitNights(next);
}

export function markFamilyNightLit(night: number): number[] {
  const current = loadFamilyLitNights();
  if (current.includes(night)) return current;
  return saveFamilyLitNights([...current, night]);
}

