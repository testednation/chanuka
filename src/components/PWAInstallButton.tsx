import { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useLanguage } from '../i18n/LanguageContext';
import type { SiteLangId } from '../i18n/translations';

interface PWAInstallButtonProps {
  variant?: 'inline' | 'button';
}

const COPY: Record<
  SiteLangId,
  {
    installLabel: string;
    kicker: string;
    iosTitle: string;
    step1Prefix: string;
    step1Strong: string;
    step1Suffix: string;
    step2Prefix: string;
    step2Strong: string;
    step3Prefix: string;
    step3Strong: string;
    step3Suffix: string;
    gotIt: string;
  }
> = {
  en: {
    installLabel: 'Install App (Offline)',
    kicker: 'OFFLINE HOME SCREEN APP',
    iosTitle: 'Install Ohr Chanukah on iOS',
    step1Prefix: 'Tap the ',
    step1Strong: 'Share',
    step1Suffix: ' button in Safari’s toolbar.',
    step2Prefix: 'Scroll down and tap ',
    step2Strong: 'Add to Home Screen',
    step3Prefix: 'Tap ',
    step3Strong: 'Add',
    step3Suffix: ' — blessings, candle times, dreidel & songs will open instantly offline.',
    gotIt: 'Got it',
  },
  he: {
    installLabel: 'התקנת אפליקציה (אופליין)',
    kicker: 'אפליקציה למסך הבית',
    iosTitle: 'התקנת אור חנוכה באייפון / אייפד',
    step1Prefix: 'לחצו על כפתור ',
    step1Strong: 'השיתוף',
    step1Suffix: ' בסרגל של Safari.',
    step2Prefix: 'גללו מטה ולחצו על ',
    step2Strong: 'הוספה למסך הבית',
    step3Prefix: 'לחצו ',
    step3Strong: 'הוספה',
    step3Suffix: ' — הברכות, הזמנים והמדריך יעבדו גם ללא אינטרנט.',
    gotIt: 'הבנתי',
  },
  fr: {
    installLabel: 'Installer l’app (hors ligne)',
    kicker: 'APPLICATION HORS LIGNE',
    iosTitle: 'Installer Ohr Hanoukka sur iOS',
    step1Prefix: 'Appuyez sur ',
    step1Strong: 'Partager',
    step1Suffix: ' dans la barre Safari.',
    step2Prefix: 'Faites défiler et touchez ',
    step2Strong: 'Sur l’écran d’accueil',
    step3Prefix: 'Touchez ',
    step3Strong: 'Ajouter',
    step3Suffix: ' — bénédictions et horaires accessibles même hors connexion.',
    gotIt: 'Compris',
  },
  es: {
    installLabel: 'Instalar app (sin conexión)',
    kicker: 'APP SIN CONEXIÓN',
    iosTitle: 'Instalar Ohr Jánuka en iOS',
    step1Prefix: 'Toca el botón ',
    step1Strong: 'Compartir',
    step1Suffix: ' en la barra de Safari.',
    step2Prefix: 'Desliza y toca ',
    step2Strong: 'Añadir a pantalla de inicio',
    step3Prefix: 'Toca ',
    step3Strong: 'Añadir',
    step3Suffix: ' — bendiciones y horarios estarán listos sin internet.',
    gotIt: 'Entendido',
  },
  ru: {
    installLabel: 'Установить приложение (офлайн)',
    kicker: 'ПРИЛОЖЕНИЕ НА ЭКРАН ДОМОЙ',
    iosTitle: 'Установить Ор Ханука на iOS',
    step1Prefix: 'Нажмите кнопку ',
    step1Strong: 'Поделиться',
    step1Suffix: ' на панели Safari.',
    step2Prefix: 'Прокрутите вниз и выберите ',
    step2Strong: 'На экран «Домой»',
    step3Prefix: 'Нажмите ',
    step3Strong: 'Добавить',
    step3Suffix: ' — благословения и время зажигания будут работать даже без интернета.',
    gotIt: 'Понятно',
  },
};

export function PWAInstallButton({ variant = 'inline' }: PWAInstallButtonProps) {
  const { lang } = useLanguage();
  const copy = COPY[lang] ?? COPY.en;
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
        <span>{copy.installLabel}</span>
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
                  {copy.kicker}
                </p>
                <h3 id="ios-install-title" className="font-serif text-lg font-semibold text-[#1C1917] mt-0.5">
                  {copy.iosTitle}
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
                  {copy.step1Prefix}
                  <Share className="inline w-4 h-4 text-[#1D3B6E] mx-0.5" />{' '}
                  <strong>{copy.step1Strong}</strong>
                  {copy.step1Suffix}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono text-xs font-semibold text-[#1D3B6E] mt-0.5">2.</span>
                <span>
                  {copy.step2Prefix}
                  <strong>{copy.step2Strong}</strong>.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono text-xs font-semibold text-[#1D3B6E] mt-0.5">3.</span>
                <span>
                  {copy.step3Prefix}
                  <strong>{copy.step3Strong}</strong>
                  {copy.step3Suffix}
                </span>
              </li>
            </ol>

            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="w-full py-2.5 text-sm font-medium rounded-xl bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] cursor-pointer"
            >
              {copy.gotIt}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
