import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { SITE_LANGUAGES, SITE_LANG_ORDER } from '../i18n/translations';
import { CardLangId } from '../i18n/cardExtraLanguages';
import { useLanguage } from '../i18n/LanguageContext';

export function CountryFlag({
  lang,
  className = 'w-5 h-3.5 rounded-[2px] shrink-0 ring-1 ring-black/10',
}: {
  lang: CardLangId;
  className?: string;
}) {
  if (lang === 'en') {
    // United States flag
    return (
      <svg viewBox="0 0 28 20" className={className} aria-hidden="true">
        <rect width="28" height="20" fill="#FFFFFF" />
        <rect y="0" width="28" height="2" fill="#B22234" />
        <rect y="3.2" width="28" height="2" fill="#B22234" />
        <rect y="6.4" width="28" height="2" fill="#B22234" />
        <rect y="9.6" width="28" height="2" fill="#B22234" />
        <rect y="12.8" width="28" height="2" fill="#B22234" />
        <rect y="16" width="28" height="2" fill="#B22234" />
        <rect y="18.5" width="28" height="1.5" fill="#B22234" />
        <rect width="12.5" height="11" fill="#3C3B6E" />
        <g fill="#FFFFFF">
          <circle cx="2.5" cy="2.5" r="0.7" />
          <circle cx="5.2" cy="2.5" r="0.7" />
          <circle cx="7.9" cy="2.5" r="0.7" />
          <circle cx="10.4" cy="2.5" r="0.7" />
          <circle cx="3.8" cy="5.3" r="0.7" />
          <circle cx="6.5" cy="5.3" r="0.7" />
          <circle cx="9.2" cy="5.3" r="0.7" />
          <circle cx="2.5" cy="8.2" r="0.7" />
          <circle cx="5.2" cy="8.2" r="0.7" />
          <circle cx="7.9" cy="8.2" r="0.7" />
          <circle cx="10.4" cy="8.2" r="0.7" />
        </g>
      </svg>
    );
  }

  if (lang === 'he') {
    // Israel flag
    return (
      <svg viewBox="0 0 28 20" className={className} aria-hidden="true">
        <rect width="28" height="20" fill="#FFFFFF" />
        <rect y="2" width="28" height="2.6" fill="#0038B8" />
        <rect y="15.4" width="28" height="2.6" fill="#0038B8" />
        <g fill="none" stroke="#0038B8" strokeWidth="1.05" strokeLinejoin="miter">
          <polygon points="14,6.4 17.2,12 10.8,12" />
          <polygon points="14,13.6 17.2,8 10.8,8" />
        </g>
      </svg>
    );
  }

  if (lang === 'yi') {
    // Yiddish heritage emblem (deep lapis & warm gold menorah/star motif)
    return (
      <svg viewBox="0 0 28 20" className={className} aria-hidden="true">
        <rect width="28" height="20" fill="#1D3B6E" />
        <rect x="1.5" y="1.5" width="25" height="17" fill="none" stroke="#D9A74A" strokeWidth="1" />
        <text
          x="14"
          y="14"
          textAnchor="middle"
          fill="#F9F6F0"
          fontSize="10.5"
          fontWeight="700"
          fontFamily="serif"
        >
          ייִ
        </text>
      </svg>
    );
  }

  if (lang === 'fr') {
    // France flag
    return (
      <svg viewBox="0 0 28 20" className={className} aria-hidden="true">
        <rect width="9.33" height="20" x="0" fill="#002395" />
        <rect width="9.34" height="20" x="9.33" fill="#FFFFFF" />
        <rect width="9.33" height="20" x="18.67" fill="#ED2939" />
      </svg>
    );
  }

  if (lang === 'es') {
    // Spain flag
    return (
      <svg viewBox="0 0 28 20" className={className} aria-hidden="true">
        <rect width="28" height="5" y="0" fill="#AA151B" />
        <rect width="28" height="10" y="5" fill="#F1BF00" />
        <rect width="28" height="5" y="15" fill="#AA151B" />
        <rect x="6.5" y="7.6" width="3.2" height="4.4" rx="0.6" fill="#AA151B" opacity="0.85" />
      </svg>
    );
  }

  if (lang === 'pt') {
    // Brazil flag (largest Lusophone Jewish community & universally recognizable for PT)
    return (
      <svg viewBox="0 0 28 20" className={className} aria-hidden="true">
        <rect width="28" height="20" fill="#009B3A" />
        <polygon points="14,2.6 25,10 14,17.4 3,10" fill="#FFDF00" />
        <circle cx="14" cy="10" r="4.1" fill="#002776" />
        <path d="M 10.3 9.2 Q 14 7.8 17.8 10.4" fill="none" stroke="#FFFFFF" strokeWidth="0.9" />
      </svg>
    );
  }

  if (lang === 'de') {
    // Germany flag
    return (
      <svg viewBox="0 0 28 20" className={className} aria-hidden="true">
        <rect width="28" height="6.67" y="0" fill="#111111" />
        <rect width="28" height="6.67" y="6.67" fill="#DD0000" />
        <rect width="28" height="6.67" y="13.33" fill="#FFCE00" />
      </svg>
    );
  }

  if (lang === 'it') {
    // Italy flag
    return (
      <svg viewBox="0 0 28 20" className={className} aria-hidden="true">
        <rect width="9.33" height="20" x="0" fill="#009246" />
        <rect width="9.34" height="20" x="9.33" fill="#FFFFFF" />
        <rect width="9.33" height="20" x="18.67" fill="#CE2B37" />
      </svg>
    );
  }

  if (lang === 'nl') {
    // Netherlands flag
    return (
      <svg viewBox="0 0 28 20" className={className} aria-hidden="true">
        <rect width="28" height="6.67" y="0" fill="#AE1C28" />
        <rect width="28" height="6.67" y="6.67" fill="#FFFFFF" />
        <rect width="28" height="6.67" y="13.33" fill="#21468B" />
      </svg>
    );
  }

  // Russia flag
  return (
    <svg viewBox="0 0 28 20" className={className} aria-hidden="true">
      <rect width="28" height="6.67" y="0" fill="#FFFFFF" />
      <rect width="28" height="6.67" y="6.67" fill="#0039A6" />
      <rect width="28" height="6.67" y="13.33" fill="#D52B1E" />
    </svg>
  );
}

export function LanguageSwitcher() {
  const { lang, langMeta, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Change site language (Current: ${langMeta.englishName})`}
        className="inline-flex items-center gap-1.5 px-2.5 min-h-[40px] md:min-h-[36px] py-1.5 rounded-lg border border-[#D6CEBE] bg-white hover:bg-[#EFEAE0] text-xs font-semibold text-[#1C1917] transition-colors whitespace-nowrap shrink-0 cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E]"
      >
        <CountryFlag lang={lang} />
        <span>{langMeta.shortCode}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#57534E] transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Select site language"
          className="absolute end-0 mt-2 w-48 rounded-xl bg-white border border-[#D6CEBE] shadow-lg py-1.5 z-50"
        >
          {SITE_LANG_ORDER.map((id) => {
            const item = SITE_LANGUAGES[id];
            const active = lang === id;
            return (
              <button
                key={id}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                onClick={() => {
                  setLang(id);
                  setOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 min-h-[42px] text-start text-xs transition-colors cursor-pointer touch-manipulation ${
                  active
                    ? 'bg-[#F9F6F0] text-[#1D3B6E] font-semibold'
                    : 'text-[#1C1917] hover:bg-[#F9F6F0]/70'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <CountryFlag lang={id} />
                  <span className="truncate">
                    <span className="block leading-tight">{item.nativeName}</span>
                    {item.nativeName !== item.englishName && (
                      <span className="block text-[10px] font-normal text-[#57534E]">
                        {item.englishName}
                      </span>
                    )}
                  </span>
                </span>
                {active && <Check className="w-3.5 h-3.5 text-[#1D3B6E] shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
