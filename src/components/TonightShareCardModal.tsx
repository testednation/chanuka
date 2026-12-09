import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, Download, Share2, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { SiteLangId } from '../i18n/translations';
import {
  ZMANIM_CITIES,
  computeChanukahScheduleForCity,
  loadSavedZmanimCity,
} from '../utils/zmanim';
import { buildModuleShareUrl } from '../utils/shareModule';

interface TonightShareCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  night: number;
}

const COPY: Record<
  SiteLangId,
  {
    modalTitle: string;
    subtitle: string;
    nightHeading: (n: number) => string;
    candlesSummary: (n: number) => string;
    lightingAt: string;
    directionLine: string;
    greeting: string;
    downloadPng: string;
    shareNow: string;
    copyText: string;
    copied: string;
    whatsapp: string;
  }
> = {
  en: {
    modalTitle: 'Tonight’s Lighting Share Card',
    subtitle: 'Send a visual candle-lighting reminder with a direct link to the blessings.',
    nightHeading: (n) => `Night ${n} of Chanukah`,
    candlesSummary: (n) => `${n} candle${n === 1 ? '' : 's'} + Shamash`,
    lightingAt: 'Candle Lighting',
    directionLine: 'Place Right → Left  ·  Light Left → Right',
    greeting: 'Chag Chanukah Sameach',
    downloadPng: 'Download PNG',
    shareNow: 'Share Card',
    copyText: 'Copy Message & Link',
    copied: 'Copied!',
    whatsapp: 'WhatsApp',
  },
  he: {
    modalTitle: 'כרטיס שיתוף להדלקת הערב',
    subtitle: 'שלחו תזכורת מעוצבת עם זמני ההדלקה וקישור ישיר לברכות.',
    nightHeading: (n) => `לילה ${n} של חנוכה`,
    candlesSummary: (n) => `${n} נרות + שמש`,
    lightingAt: 'זמן הדלקה',
    directionLine: 'מסדרים מימין לשמאל · מדליקים משמאל לימין',
    greeting: 'חג חנוכה שמח',
    downloadPng: 'הורדת תמונה',
    shareNow: 'שיתוף כרטיס',
    copyText: 'העתקת הודעה וקישור',
    copied: 'הועתק!',
    whatsapp: 'WhatsApp',
  },
  fr: {
    modalTitle: 'Carte d’allumage de ce soir',
    subtitle: 'Partagez un rappel visuel avec l’horaire local et le lien des bénédictions.',
    nightHeading: (n) => `Nuit ${n} de Hanoukka`,
    candlesSummary: (n) => `${n} bougie${n === 1 ? '' : 's'} + Chamach`,
    lightingAt: 'Allumage',
    directionLine: 'Placer Droite → Gauche  ·  Allumer Gauche → Droite',
    greeting: 'Hag Hanoukka Saméah',
    downloadPng: 'Télécharger PNG',
    shareNow: 'Partager',
    copyText: 'Copier le message',
    copied: 'Copié !',
    whatsapp: 'WhatsApp',
  },
  es: {
    modalTitle: 'Tarjeta de encendido de esta noche',
    subtitle: 'Envía un recordatorio visual con el horario local y enlace a las bendiciones.',
    nightHeading: (n) => `Noche ${n} de Jánuka`,
    candlesSummary: (n) => `${n} vela${n === 1 ? '' : 's'} + Shamash`,
    lightingAt: 'Encendido',
    directionLine: 'Colocar Derecha → Izquierda  ·  Encender Izquierda → Derecha',
    greeting: 'Jag Jánuka Sameaj',
    downloadPng: 'Descargar PNG',
    shareNow: 'Compartir',
    copyText: 'Copiar mensaje',
    copied: '¡Copiado!',
    whatsapp: 'WhatsApp',
  },
  ru: {
    modalTitle: 'Открытка-напоминание на этот вечер',
    subtitle: 'Отправьте наглядную карточку со временем зажигания и ссылкой на благословения.',
    nightHeading: (n) => `Ночь ${n} Хануки`,
    candlesSummary: (n) => `${n} свеч. + Шамаш`,
    lightingAt: 'Зажигание свечей',
    directionLine: 'Ставить справа → налево · Зажигать слева → направо',
    greeting: 'Ханука Самеах!',
    downloadPng: 'Скачать PNG',
    shareNow: 'Поделиться',
    copyText: 'Копировать текст и ссылку',
    copied: 'Скопировано!',
    whatsapp: 'WhatsApp',
  },
};

export function TonightShareCardModal({ isOpen, onClose, night }: TonightShareCardModalProps) {
  const { lang } = useLanguage();
  const copy = COPY[lang] ?? COPY.en;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [copied, setCopied] = useState(false);

  const city = useMemo(() => loadSavedZmanimCity() ?? ZMANIM_CITIES[0], [isOpen]);
  const nightInfo = useMemo(() => {
    const schedule = computeChanukahScheduleForCity(city, lang);
    return schedule[night - 1] ?? schedule[0];
  }, [city, lang, night]);

  const shareUrl = useMemo(
    () => buildModuleShareUrl({ chapter: 'siddur', night, lang }),
    [night, lang]
  );

  const shareMessage = `${copy.nightHeading(night)} (${copy.candlesSummary(night)})\n${copy.lightingAt} (${city.name}): ${nightInfo.recommendedFormatted}\n${copy.directionLine}\n${copy.greeting}!\n${shareUrl}`;

  useEffect(() => {
    if (!isOpen) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 1080;
    const H = 1080;
    canvas.width = W;
    canvas.height = H;

    // Deep royal lapis twilight backdrop
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#0E1B36');
    bg.addColorStop(1, '#182E58');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle double gold border frame
    ctx.strokeStyle = 'rgba(232, 155, 45, 0.45)';
    ctx.lineWidth = 3;
    ctx.strokeRect(42, 42, W - 84, H - 84);
    ctx.strokeStyle = 'rgba(232, 155, 45, 0.2)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(56, 56, W - 112, H - 112);

    // Top kicker
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FDE68A';
    ctx.font = '600 28px Georgia, serif';
    ctx.fillText('חֲנֻכָּה שָׂמֵחַ  ·  OHR CHANUKAH', W / 2, 128);

    // Night Headline
    ctx.fillStyle = '#F9F6F0';
    ctx.font = 'bold 68px Georgia, serif';
    ctx.fillText(copy.nightHeading(night), W / 2, 224);

    // Lighting time & City
    ctx.fillStyle = '#E89B2D';
    ctx.font = '600 42px Georgia, serif';
    ctx.fillText(`${copy.lightingAt}: ${nightInfo.recommendedFormatted}`, W / 2, 294);

    ctx.fillStyle = '#CBD5E1';
    ctx.font = '400 28px sans-serif';
    ctx.fillText(`${city.name}  ·  ${nightInfo.isoDate}`, W / 2, 344);

    // Straight-branched Rambam Menorah visual diagram
    const centerX = W / 2;
    const baseY = 740;
    const cupY = 540;
    const shamashCupY = 486;

    // Warm radial glow behind lit candles
    const glow = ctx.createRadialGradient(centerX, cupY - 40, 20, centerX, cupY - 20, 340);
    glow.addColorStop(0, 'rgba(245, 158, 11, 0.26)');
    glow.addColorStop(1, 'rgba(245, 158, 11, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(100, 360, W - 200, 420);

    // Straight brass diagonal branches (Rambam)
    ctx.strokeStyle = '#D99B38';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';

    const candleOffsets = [-300, -225, -150, -75, 75, 150, 225, 300]; // positions 8..5, 4..1
    const candleNumbers = [8, 7, 6, 5, 4, 3, 2, 1];

    // Center stem + stepped base
    ctx.beginPath();
    ctx.moveTo(centerX, shamashCupY + 12);
    ctx.lineTo(centerX, baseY);
    ctx.stroke();

    ctx.fillStyle = '#D99B38';
    ctx.fillRect(centerX - 110, baseY - 12, 220, 18);
    ctx.fillRect(centerX - 75, baseY - 28, 150, 18);

    candleOffsets.forEach((dx) => {
      const targetX = centerX + dx;
      const stemJoinY = baseY - 60 - Math.max(0, 180 - Math.abs(dx) * 0.55);
      ctx.beginPath();
      ctx.moveTo(centerX, stemJoinY);
      ctx.lineTo(targetX, cupY + 14);
      ctx.stroke();
    });

    const drawCandleAndFlame = (x: number, y: number, lit: boolean, isShamash: boolean) => {
      // Cup
      ctx.fillStyle = '#E8B14A';
      ctx.fillRect(x - 14, y, 28, 14);
      if (!lit) return;

      // Candle wax body
      const candleH = isShamash ? 80 : 66;
      ctx.fillStyle = isShamash ? '#FDE68A' : '#F9F6F0';
      ctx.fillRect(x - 9, y - candleH, 18, candleH);

      // Outer flame
      ctx.beginPath();
      ctx.moveTo(x, y - candleH - 48);
      ctx.quadraticCurveTo(x + 17, y - candleH - 16, x, y - candleH - 2);
      ctx.quadraticCurveTo(x - 17, y - candleH - 16, x, y - candleH - 48);
      ctx.fillStyle = '#F59E0B';
      ctx.fill();

      // Inner bright core
      ctx.beginPath();
      ctx.moveTo(x, y - candleH - 30);
      ctx.quadraticCurveTo(x + 8, y - candleH - 12, x, y - candleH - 4);
      ctx.quadraticCurveTo(x - 8, y - candleH - 12, x, y - candleH - 30);
      ctx.fillStyle = '#FEF3C7';
      ctx.fill();
    };

    // Draw Shamash
    drawCandleAndFlame(centerX, shamashCupY, true, true);

    // Draw 8 branches
    candleOffsets.forEach((dx, idx) => {
      const num = candleNumbers[idx];
      drawCandleAndFlame(centerX + dx, cupY, num <= night, false);
    });

    // Direction guide + footer greeting
    ctx.fillStyle = '#FDE68A';
    ctx.font = '600 30px sans-serif';
    ctx.fillText(copy.candlesSummary(night), W / 2, 822);

    ctx.fillStyle = '#CBD5E1';
    ctx.font = '400 25px sans-serif';
    ctx.fillText(copy.directionLine, W / 2, 874);

    ctx.fillStyle = '#F9F6F0';
    ctx.font = 'italic 34px Georgia, serif';
    ctx.fillText(copy.greeting, W / 2, 956);
  }, [isOpen, night, city, nightInfo, copy]);

  if (!isOpen) return null;

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `chanukah-night-${night}-card.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleNativeShare = async () => {
    const canvas = canvasRef.current;
    try {
      if (canvas && navigator.share) {
        const blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob((b) => resolve(b), 'image/png')
        );
        if (blob) {
          const file = new File([blob], `chanukah-night-${night}.png`, { type: 'image/png' });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({
              title: copy.nightHeading(night),
              text: shareMessage,
              files: [file],
            });
            return;
          }
        }
        await navigator.share({
          title: copy.nightHeading(night),
          text: shareMessage,
          url: shareUrl,
        });
        return;
      }
    } catch {
      // User cancelled or file share unsupported; fall back to copy
    }
    await handleCopy();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-[#111D36]/65 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={copy.modalTitle}
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg max-h-[92vh] rounded-t-3xl sm:rounded-2xl bg-[#F9F6F0] border border-[#E2DBD0] shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 bg-white border-b border-[#E2DBD0] flex items-center justify-between gap-3">
          <div>
            <h3 className="font-serif text-lg font-medium text-[#1C1917]">{copy.modalTitle}</h3>
            <p className="text-xs text-[#57534E] mt-0.5">{copy.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-[#57534E] hover:text-[#1C1917] hover:bg-black/5 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-4">
          <div className="rounded-xl overflow-hidden border border-[#E2DBD0] bg-[#0E1B36] shadow-xs">
            <canvas
              ref={canvasRef}
              className="w-full h-auto block"
              aria-label={copy.nightHeading(night)}
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleNativeShare}
              className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-xl bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] text-xs sm:text-sm font-medium cursor-pointer"
            >
              <Share2 className="w-4 h-4 shrink-0" />
              <span>{copy.shareNow}</span>
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-xl bg-white border border-[#D6CEBE] text-[#1C1917] hover:border-[#1D3B6E] text-xs sm:text-sm font-medium cursor-pointer"
            >
              <Download className="w-4 h-4 shrink-0 text-[#B86F14]" />
              <span>{copy.downloadPng}</span>
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-xl bg-white border border-[#D6CEBE] text-[#1C1917] hover:border-[#1D3B6E] text-xs sm:text-sm font-medium cursor-pointer"
            >
              {copied ? (
                <Check className="w-4 h-4 shrink-0 text-[#B86F14]" />
              ) : (
                <Copy className="w-4 h-4 shrink-0 text-[#57534E]" />
              )}
              <span>{copied ? copy.copied : copy.copyText}</span>
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-xl bg-white border border-[#D6CEBE] text-[#1C1917] hover:border-[#1D3B6E] text-xs sm:text-sm font-medium"
            >
              <Share2 className="w-4 h-4 shrink-0 text-[#1D3B6E]" />
              <span>{copy.whatsapp}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
