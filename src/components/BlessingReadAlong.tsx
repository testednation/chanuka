import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  GraduationCap,
} from 'lucide-react';
import { NusachId } from '../data/chanukahData';
import { useLanguage } from '../i18n/LanguageContext';
import type { SiteLangId } from '../i18n/translations';
import {
  getLocalizedBlessings,
  getLocalizedHaneirot,
} from '../i18n/liturgyTranslations';

interface BlessingReadAlongProps {
  nusach: NusachId;
}

interface TrainablePrayer {
  id: string;
  label: string;
  hebrewWords: string[];
  translitWords: string[];
  translation: string;
}

const TRAINER_COPY: Record<
  SiteLangId,
  {
    kicker: string;
    heading: string;
    subtitle: string;
    slow: string;
    normal: string;
    play: string;
    pause: string;
    restart: string;
    tapHint: string;
    wordCounter: (cur: number, total: number) => string;
  }
> = {
  en: {
    kicker: 'BLESSING READ-ALONG TRAINER',
    heading: 'Practice Word-by-Word',
    subtitle: 'Follow the illuminated word at Slow or Normal pace, or tap any word to practice it.',
    slow: 'Slow (Practice)',
    normal: 'Normal Pace',
    play: 'Start Read-Along',
    pause: 'Pause',
    restart: 'Restart',
    tapHint: 'Tip: Click or tap any word to jump directly to it.',
    wordCounter: (c, t) => `Word ${c} of ${t}`,
  },
  he: {
    kicker: 'מאמן קריאת הברכות מילה-במילה',
    heading: 'תרגול קריאה מודרך',
    subtitle: 'עקבו אחרי המילה המודגשת בקצב איטי או רגיל, או לחצו על כל מילה לתרגול.',
    slow: 'איטי (תרגול)',
    normal: 'קצב רגיל',
    play: 'התחלת תרגול',
    pause: 'השהיה',
    restart: 'מהתחלה',
    tapHint: 'טיפ: לחצו על כל מילה כדי לקפוץ אליה ישירות.',
    wordCounter: (c, t) => `מילה ${c} מתוך ${t}`,
  },
  fr: {
    kicker: 'ENTRAÎNEUR DE LECTURE MOT À MOT',
    heading: 'Pratiquer les bénédictions',
    subtitle: 'Suivez chaque mot surligné à vitesse lente ou normale, ou touchez un mot pour le répéter.',
    slow: 'Lent (Pratique)',
    normal: 'Rythme normal',
    play: 'Démarrer',
    pause: 'Pause',
    restart: 'Recommencer',
    tapHint: 'Astuce : cliquez sur n’importe quel mot pour y accéder.',
    wordCounter: (c, t) => `Mot ${c} sur ${t}`,
  },
  es: {
    kicker: 'ENTRENADOR DE LECTURA PALABRA POR PALABRA',
    heading: 'Practica las bendiciones',
    subtitle: 'Sigue la palabra resaltada a ritmo lento o normal, o toca cualquier palabra.',
    slow: 'Lento (Práctica)',
    normal: 'Ritmo normal',
    play: 'Iniciar práctica',
    pause: 'Pausa',
    restart: 'Reiniciar',
    tapHint: 'Consejo: toca cualquier palabra para saltar directamente a ella.',
    wordCounter: (c, t) => `Palabra ${c} de ${t}`,
  },
  ru: {
    kicker: 'ТРЕНАЖЁР ЧТЕНИЯ БЛАГОСЛОВЕНИЙ ПО СЛОВАМ',
    heading: 'Практика чтения',
    subtitle: 'Следите за подсвеченным словом в медленном или обычном темпе, либо нажмите на слово.',
    slow: 'Медленно',
    normal: 'Обычный темп',
    play: 'Начать чтение',
    pause: 'Пауза',
    restart: 'Сначала',
    tapHint: 'Совет: нажмите на любое слово, чтобы перейти к нему.',
    wordCounter: (c, t) => `Слово ${c} из ${t}`,
  },
};

function tokenize(text: string): string[] {
  return text
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

/** Gentle pentatonic bell tone on each word step so pacing is felt without being intrusive */
function playSoftPulse(ctxRef: { current: AudioContext | null }, stepIndex: number) {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const notes = [293.66, 329.63, 392.0, 440.0, 392.0, 349.23];
    const freq = notes[stepIndex % notes.length];
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.035, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.26);
  } catch {
    // Ignore audio context errors
  }
}

export function BlessingReadAlong({ nusach }: BlessingReadAlongProps) {
  const { lang } = useLanguage();
  const copy = TRAINER_COPY[lang] ?? TRAINER_COPY.en;

  const prayers = useMemo<TrainablePrayer[]>(() => {
    const blessings = getLocalizedBlessings(nusach, lang);
    const haneirot = getLocalizedHaneirot(nusach, lang);
    return [
      ...blessings.map((b, idx) => ({
        id: b.id,
        label: `0${idx + 1}. ${b.title}`,
        hebrewWords: tokenize(b.hebrew),
        translitWords: tokenize(b.transliteration),
        translation: b.translation,
      })),
      {
        id: 'haneirot',
        label: haneirot.title,
        hebrewWords: tokenize(haneirot.hebrew),
        translitWords: tokenize(haneirot.transliteration),
        translation: haneirot.translation,
      },
    ];
  }, [nusach, lang]);

  const [selectedId, setSelectedId] = useState<string>(prayers[0]?.id ?? 'lehadlik');
  const [wordIndex, setWordIndex] = useState<number>(0);
  const [playing, setPlaying] = useState<boolean>(false);
  const [speed, setSpeed] = useState<'slow' | 'normal'>('slow');
  const [audioCue, setAudioCue] = useState<boolean>(true);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const activePrayer = prayers.find((p) => p.id === selectedId) ?? prayers[0];
  const totalWords = activePrayer.hebrewWords.length;

  // Reset position when switching prayer or nusach
  useEffect(() => {
    setPlaying(false);
    setWordIndex(0);
  }, [selectedId, nusach]);

  // Speak single word via SpeechSynthesis if a Hebrew voice exists (best-effort enhancement)
  const speakHebrewWord = useCallback(
    (word: string) => {
      if (!audioCue || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      try {
        const voices = window.speechSynthesis.getVoices();
        const heVoice = voices.find((v) => v.lang.toLowerCase().startsWith('he'));
        if (!heVoice) return;
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(word);
        utter.voice = heVoice;
        utter.lang = 'he-IL';
        utter.rate = speed === 'slow' ? 0.78 : 1.0;
        window.speechSynthesis.speak(utter);
      } catch {
        // Ignore TTS failures gracefully
      }
    },
    [audioCue, speed]
  );

  // Trigger audio pulse & optional Hebrew TTS when wordIndex advances while playing
  useEffect(() => {
    if (!playing) return;
    if (audioCue) {
      playSoftPulse(audioCtxRef, wordIndex);
      speakHebrewWord(activePrayer.hebrewWords[wordIndex] ?? '');
    }
  }, [playing, wordIndex, audioCue, activePrayer.hebrewWords, speakHebrewWord]);

  // Deterministic cadence timer
  useEffect(() => {
    if (!playing) return;
    const msPerWord = speed === 'slow' ? 920 : 540;
    const timer = window.setTimeout(() => {
      if (wordIndex + 1 >= totalWords) {
        setPlaying(false);
      } else {
        setWordIndex((prev) => prev + 1);
      }
    }, msPerWord);
    return () => window.clearTimeout(timer);
  }, [playing, wordIndex, totalWords, speed]);

  // Compute proportional transliteration index so Hebrew & transliteration highlight in lockstep
  const activeTranslitIdx = useMemo(() => {
    if (activePrayer.translitWords.length === 0 || totalWords <= 1) return 0;
    const ratio = wordIndex / Math.max(1, totalWords - 1);
    return Math.min(
      activePrayer.translitWords.length - 1,
      Math.round(ratio * (activePrayer.translitWords.length - 1))
    );
  }, [activePrayer.translitWords.length, totalWords, wordIndex]);

  const handleTogglePlay = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (wordIndex >= totalWords - 1) {
      setWordIndex(0);
    }
    setPlaying(true);
  };

  const handleSelectWord = (idx: number) => {
    setWordIndex(idx);
    if (audioCue) {
      playSoftPulse(audioCtxRef, idx);
      speakHebrewWord(activePrayer.hebrewWords[idx] ?? '');
    }
  };

  return (
    <div className="mb-8 bg-white rounded-2xl border border-[#E2DBD0] overflow-hidden">
      <div className="px-4 sm:px-6 py-4 bg-[#F9F6F0]/75 border-b border-[#E2DBD0] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-medium tracking-widest uppercase text-[#57534E]">
            {copy.kicker}
          </p>
          <h4 className="text-base sm:text-lg font-serif font-medium text-[#1C1917] mt-0.5 flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-[#B86F14] shrink-0" />
            <span>{copy.heading}</span>
          </h4>
          <p className="text-xs text-[#57534E] mt-0.5">{copy.subtitle}</p>
        </div>

        {/* Prayer Picker */}
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar p-1 bg-[#EFEAE0] rounded-lg border border-[#E2DBD0]">
          {prayers.map((p) => {
            const active = p.id === activePrayer.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedId(p.id)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md whitespace-nowrap cursor-pointer transition-colors ${
                  active
                    ? 'bg-white text-[#1D3B6E] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Controls Bar */}
      <div className="px-4 sm:px-6 py-3 bg-[#FBF9F4] border-b border-[#EFEAE0] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleTogglePlay}
            className="inline-flex items-center gap-1.5 px-3.5 min-h-[38px] py-1.5 text-xs font-medium rounded-lg bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] transition-colors cursor-pointer"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{playing ? copy.pause : copy.play}</span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectWord(Math.max(0, wordIndex - 1))}
            disabled={wordIndex === 0}
            aria-label="Previous word"
            className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg border border-[#E2DBD0] bg-white text-[#44403C] hover:text-[#1C1917] disabled:opacity-40 cursor-pointer"
          >
            <SkipBack className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => handleSelectWord(Math.min(totalWords - 1, wordIndex + 1))}
            disabled={wordIndex >= totalWords - 1}
            aria-label="Next word"
            className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg border border-[#E2DBD0] bg-white text-[#44403C] hover:text-[#1C1917] disabled:opacity-40 cursor-pointer"
          >
            <SkipForward className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setWordIndex(0);
            }}
            aria-label={copy.restart}
            className="inline-flex items-center gap-1 px-2.5 min-h-[36px] text-xs font-medium rounded-lg border border-[#E2DBD0] bg-white text-[#57534E] hover:text-[#1C1917] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{copy.restart}</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex p-0.5 bg-[#EFEAE0] rounded-lg border border-[#E2DBD0] text-xs">
            <button
              type="button"
              onClick={() => setSpeed('slow')}
              className={`px-2.5 py-1 rounded-md font-medium cursor-pointer transition-colors ${
                speed === 'slow' ? 'bg-white text-[#1D3B6E] shadow-xs' : 'text-[#57534E]'
              }`}
            >
              {copy.slow}
            </button>
            <button
              type="button"
              onClick={() => setSpeed('normal')}
              className={`px-2.5 py-1 rounded-md font-medium cursor-pointer transition-colors ${
                speed === 'normal' ? 'bg-white text-[#1D3B6E] shadow-xs' : 'text-[#57534E]'
              }`}
            >
              {copy.normal}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setAudioCue((v) => !v)}
            aria-label={audioCue ? 'Mute pacing chime' : 'Enable pacing chime'}
            className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg border border-[#E2DBD0] bg-white text-[#57534E] hover:text-[#1C1917] cursor-pointer"
          >
            {audioCue ? <Volume2 className="w-4 h-4 text-[#1D3B6E]" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Synchronized Word-by-Word Stage */}
      <div className="p-5 sm:p-6 space-y-5">
        {/* Progress bar & counter */}
        <div className="flex items-center justify-between gap-4 text-xs text-[#57534E]">
          <span>{copy.tapHint}</span>
          <span className="font-mono tabular-nums font-medium text-[#1D3B6E] shrink-0">
            {copy.wordCounter(wordIndex + 1, totalWords)}
          </span>
        </div>

        {/* Interactive Hebrew Tokens */}
        <div
          dir="rtl"
          className="font-hebrew text-2xl sm:text-3xl leading-[2.1] flex flex-wrap gap-x-2 gap-y-1.5"
        >
          {activePrayer.hebrewWords.map((word, idx) => {
            const isCurrent = idx === wordIndex;
            const isPast = idx < wordIndex;
            return (
              <button
                key={`${activePrayer.id}-he-${idx}`}
                type="button"
                onClick={() => handleSelectWord(idx)}
                className={`px-2 py-0.5 rounded-lg transition-all cursor-pointer ${
                  isCurrent
                    ? 'bg-[#1D3B6E] text-[#FDE68A] scale-[1.04] shadow-xs'
                    : isPast
                    ? 'text-[#1C1917]/55 hover:bg-[#EFEAE0]'
                    : 'text-[#1C1917] hover:bg-[#EFEAE0]'
                }`}
              >
                {word}
              </button>
            );
          })}
        </div>

        {/* Synchronized Transliteration Tokens */}
        {activePrayer.translitWords.length > 0 && (
          <div
            dir="ltr"
            className="pt-3 border-t border-[#EFEAE0] text-sm sm:text-base italic leading-relaxed flex flex-wrap gap-x-1.5 gap-y-1"
          >
            {activePrayer.translitWords.map((word, idx) => {
              const isCurrent = idx === activeTranslitIdx;
              return (
                <span
                  key={`${activePrayer.id}-tr-${idx}`}
                  className={`px-1.5 py-0.5 rounded transition-colors ${
                    isCurrent
                      ? 'bg-[#FEF3C7] text-[#9A5A0E] font-semibold not-italic'
                      : 'text-[#57534E]'
                  }`}
                >
                  {word}
                </span>
              );
            })}
          </div>
        )}

        {activePrayer.translation && (
          <p className="text-xs sm:text-sm text-[#44403C] leading-relaxed pt-1">
            {activePrayer.translation}
          </p>
        )}
      </div>
    </div>
  );
}
