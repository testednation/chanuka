import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { useLanguage } from '../i18n/LanguageContext';
import type { SiteLangId } from '../i18n/translations';

const OFFLINE_COPY: Record<SiteLangId, string> = {
  en: 'Offline mode — blessings, times & guide ready',
  he: 'מצב אופליין — הברכות והזמנים זמינים',
  fr: 'Mode hors ligne — bénédictions et horaires prêts',
  es: 'Modo sin conexión — bendiciones y horarios listos',
  ru: 'Офлайн-режим — благословения и время доступны',
};

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();
  const { lang } = useLanguage();
  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="no-print fixed bottom-20 md:bottom-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-xl bg-[#111D36] text-[#FDE68A] border border-[#D9A74A]/40 shadow-lg flex items-center gap-2 text-xs font-medium whitespace-nowrap"
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>{OFFLINE_COPY[lang] ?? OFFLINE_COPY.en}</span>
    </div>
  );
}
