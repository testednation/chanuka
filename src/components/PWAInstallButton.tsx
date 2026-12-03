import { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'inline' | 'button';
}

export function PWAInstallButton({ variant = 'inline' }: PWAInstallButtonProps) {
  const { canInstall, hasNativePrompt, isInstalled, isIOS, promptInstall } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled || !canInstall) return null;

  const handleClick = async () => {
    if (hasNativePrompt) {
      await promptInstall();
    } else if (isIOS) {
      setShowIOSGuide(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={
          variant === 'button'
            ? 'inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[40px] py-2 text-xs sm:text-sm font-medium rounded-lg border border-[#1D3B6E] text-[#1D3B6E] bg-white hover:bg-[#F9F6F0] transition-colors whitespace-nowrap cursor-pointer'
            : 'inline-flex items-center gap-1.5 text-xs font-medium text-[#1D3B6E] hover:underline whitespace-nowrap cursor-pointer py-1'
        }
      >
        <Download className="w-3.5 h-3.5 shrink-0" />
        <span>Install App (Offline)</span>
      </button>

      {showIOSGuide && (
        <div
          className="no-print fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#111D36]/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ios-install-title"
          onClick={() => setShowIOSGuide(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-[#F9F6F0] border border-[#E2DBD0] p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#B86F14]">
                  OFFLINE HOME SCREEN APP
                </p>
                <h3 id="ios-install-title" className="font-serif text-lg font-semibold text-[#1C1917] mt-0.5">
                  Install Ohr Chanukah on iOS
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label="Close install guide"
                className="p-1.5 rounded-lg text-[#57534E] hover:text-[#1C1917] hover:bg-black/5 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <ol className="space-y-2.5 text-sm text-[#44403C]">
              <li className="flex items-start gap-2.5">
                <span className="font-mono text-xs font-semibold text-[#1D3B6E] mt-0.5">1.</span>
                <span>
                  Tap the <Share className="inline w-4 h-4 text-[#1D3B6E] mx-0.5" /> <strong>Share</strong> button in Safari’s toolbar.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono text-xs font-semibold text-[#1D3B6E] mt-0.5">2.</span>
                <span>
                  Scroll down and tap <strong>Add to Home Screen</strong>.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono text-xs font-semibold text-[#1D3B6E] mt-0.5">3.</span>
                <span>
                  Tap <strong>Add</strong> — blessings, candle times, dreidel &amp; songs will open instantly offline.
                </span>
              </li>
            </ol>

            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="w-full py-2.5 text-sm font-medium rounded-xl bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] cursor-pointer"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
}
