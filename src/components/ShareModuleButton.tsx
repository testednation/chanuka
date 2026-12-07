import { MouseEvent, useState } from 'react';
import { Check, Link2, Share2 } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { SHARE_COPY, ShareTarget, shareOrCopyModule } from '../utils/shareModule';

interface ShareModuleButtonProps {
  target: ShareTarget;
  title: string;
  label?: string;
  variant?: 'button' | 'subtle' | 'icon' | 'dark';
  className?: string;
}

export function ShareModuleButton({
  target,
  title,
  label,
  variant = 'button',
  className = '',
}: ShareModuleButtonProps) {
  const { lang } = useLanguage();
  const copy = SHARE_COPY[lang] ?? SHARE_COPY.en;
  const [status, setStatus] = useState<'idle' | 'copied'>('idle');

  const handleClick = async (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const resolvedTarget: ShareTarget = { ...target, lang: target.lang ?? lang };
    const result = await shareOrCopyModule(resolvedTarget, copy.shareSheetTitle(title), title);
    if (result === 'copied' || result === 'shared') {
      setStatus('copied');
      window.setTimeout(() => setStatus('idle'), 2200);
    }
  };

  const displayLabel = status === 'copied' ? copy.copied : label ?? copy.shareSection;
  const ariaLabel = status === 'copied' ? copy.copied : copy.copyLinkTo(title);

  if (variant === 'icon') {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-label={ariaLabel}
        title={ariaLabel}
        className={`min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg transition-colors cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-[#1D3B6E] ${
          status === 'copied'
            ? 'text-[#15803D] bg-[#ECFDF5]'
            : 'text-[#78716C] hover:text-[#1D3B6E] hover:bg-black/5'
        } ${className}`}
      >
        {status === 'copied' ? (
          <Check className="w-4 h-4 shrink-0" />
        ) : (
          <Share2 className="w-3.5 h-3.5 shrink-0" />
        )}
      </button>
    );
  }

  if (variant === 'subtle') {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-label={ariaLabel}
        title={ariaLabel}
        className={`inline-flex items-center gap-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer py-1 rounded-xs focus-visible:outline-2 focus-visible:outline-[#1D3B6E] ${
          status === 'copied'
            ? 'text-[#15803D]'
            : 'text-[#57534E] hover:text-[#1D3B6E] hover:underline'
        } ${className}`}
      >
        {status === 'copied' ? (
          <Check className="w-3.5 h-3.5 shrink-0" />
        ) : (
          <Link2 className="w-3.5 h-3.5 shrink-0" />
        )}
        <span>{displayLabel}</span>
      </button>
    );
  }

  if (variant === 'dark') {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-label={ariaLabel}
        title={ariaLabel}
        className={`inline-flex items-center justify-center gap-1.5 px-3 min-h-[38px] py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer touch-manipulation ${
          status === 'copied'
            ? 'bg-[#15803D]/25 border-[#86EFAC]/50 text-[#DCFCE7]'
            : 'bg-white/10 border-white/15 text-[#F9F6F0] hover:bg-white/20'
        } ${className}`}
      >
        {status === 'copied' ? (
          <Check className="w-3.5 h-3.5 shrink-0" />
        ) : (
          <Share2 className="w-3.5 h-3.5 shrink-0" />
        )}
        <span>{displayLabel}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={ariaLabel}
      title={ariaLabel}
      className={`inline-flex items-center justify-center gap-1.5 px-3 min-h-[38px] py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E] ${
        status === 'copied'
          ? 'bg-[#ECFDF5] text-[#15803D] border-[#86EFAC]'
          : 'bg-white text-[#1C1917] border-[#D6CEBE] hover:bg-[#EFEAE0]/70 hover:border-[#1D3B6E]/50'
      } ${className}`}
    >
      {status === 'copied' ? (
        <Check className="w-3.5 h-3.5 shrink-0" />
      ) : (
        <Share2 className="w-3.5 h-3.5 text-[#1D3B6E] shrink-0" />
      )}
      <span>{displayLabel}</span>
    </button>
  );
}
