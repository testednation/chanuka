import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Music2,
  ExternalLink,
  Radio,
  Disc3,
  ListMusic,
  Keyboard,
  ChevronDown,
} from 'lucide-react';
import {
  CHABAD_TRACKS,
  ChabadTrack,
  InstrumentVoicing,
  TempoMood,
  formatTime,
  getTrackDurationSeconds,
} from '../audio/chabadMusicEngine';
import { SITE_IMAGES } from '../data/chanukahData';
import { SafeImage } from './SafeImage';
import { useLanguage } from '../i18n/LanguageContext';

export type YouTubeStyleFilter = 'all' | 'yeshivish' | 'chabad' | 'upmix';

export interface YouTubeChanukahTrack {
  id: string;
  videoId: string;
  title: string;
  hebrewTitle?: string;
  artist: string;
  category: string;
  styleTag: Exclude<YouTubeStyleFilter, 'all'>;
  description: string;
  featured?: boolean;
}

export const YOUTUBE_CHANUKAH_TRACKS: YouTubeChanukahTrack[] = [
  {
    id: 'yt-chanukah-upmix',
    videoId: 'priQeh1TwH8',
    title: 'Chanukah Upmix',
    hebrewTitle: 'חֲנֻכָּה אַפְּמִיקְס',
    artist: 'Thank You Hashem · DJ Farbreng & Afiko.man',
    category: 'YouTube Chanukah Upmix',
    styleTag: 'upmix',
    description:
      'High-energy 8-minute Chanukah party upmix blending classic Chanukah favorites with uplifting Jewish dance beats.',
    featured: true,
  },
  {
    id: 'yt-shulem-shira-chanukah',
    videoId: 'dgFo0s1Zjq4',
    title: 'Chanukah Medley (Ah Gitten Chanukah)',
    hebrewTitle: 'א׳גוטן חֲנֻכָּה · שָׁלוֹם לֶמֶר וּמַקְהֵלַת שִׁירָה',
    artist: 'Shulem Lemmer, Freilach Band & Shira Choir',
    category: 'Yeshivish Chanukah',
    styleTag: 'yeshivish',
    description:
      'Grand Yeshivish & Chassidish live Chanukah medley featuring Shulem Lemmer, the Shira Choir, and Freilach Band.',
  },
  {
    id: 'yt-ybc-those-were-the-nights',
    videoId: 'TfnZ3eiXxMk',
    title: 'Those Were The Nights (of Chanukah)',
    hebrewTitle: 'יְמֵי הַחֲנֻכָּה',
    artist: 'The Yeshiva Boys Choir · Eli Gerstner',
    category: 'Yeshivish Chanukah',
    styleTag: 'yeshivish',
    description:
      'Beloved Yeshiva Boys Choir Chanukah classic celebrating the warmth, songs, and memories of the eight nights.',
  },
  {
    id: 'yt-miami-chanukah-nights',
    videoId: 'J4lFgswsuyM',
    title: 'Chanukah Nights!',
    hebrewTitle: 'לֵילוֹת חֲנֻכָּה',
    artist: 'Yerachmiel Begun & The Miami Boys Choir',
    category: 'Yeshivish Chanukah',
    styleTag: 'yeshivish',
    description:
      'Timeless Yeshivish family favorite from Yerachmiel Begun and the Miami Boys Choir.',
  },
  {
    id: 'yt-shmueli-ungar-dreidel',
    videoId: '99N7696KO8Y',
    title: 'The Dreidel Song (Di Dreidel Niggun)',
    hebrewTitle: 'דִי דְרֵיידְל נִגּוּן',
    artist: 'Shmueli Ungar',
    category: 'Yeshivish Chanukah',
    styleTag: 'yeshivish',
    description:
      'Joyous, energetic Heimish & Yeshivish Chanukah music video by Shmueli Ungar.',
  },
  {
    id: 'yt-baruch-levine-chasoif',
    videoId: 'XXGzY_JKcpc',
    title: 'Chasoif (Maoz Tzur)',
    hebrewTitle: 'חֲשׂוֹף זְרוֹעַ קָדְשֶׁךָ',
    artist: 'Baruch Levine',
    category: 'Yeshivish Chanukah',
    styleTag: 'yeshivish',
    description:
      'Heartfelt Yeshivish kumzitz classic by Baruch Levine setting the closing stanza of Maoz Tzur to a moving melody.',
  },
  {
    id: 'yt-al-hanisim-fried-razel-ribo',
    videoId: 'XWZZEIwEur0',
    title: 'Al Hanisim',
    hebrewTitle: 'עַל הַנִּסִּים',
    artist: 'Avraham Fried, Yonatan Razel & Ishay Ribo',
    category: 'Yeshivish & Chabad Classic',
    styleTag: 'yeshivish',
    description:
      'Uplifting, soulful collaboration performing Al Hanisim for the eight days of Chanukah.',
  },
  {
    id: 'yt-lipa-oy-chanukah',
    videoId: 'lhLRpJUGL54',
    title: 'Oy Chanukah!',
    hebrewTitle: 'אוֹי חֲנֻכָּה',
    artist: 'Lipa Schmeltzer',
    category: 'Yeshivish Chanukah',
    styleTag: 'yeshivish',
    description:
      'Spirited, joyful rendition of Oy Chanukah by Lipa Schmeltzer for family dancing and mesibos.',
  },
  {
    id: 'yt-lipa-believe-miracle',
    videoId: 'fjgtapxOT6g',
    title: 'Believe in a Miracle',
    hebrewTitle: 'נֵס גָּדוֹל',
    artist: 'Lipa Schmeltzer',
    category: 'Yeshivish Chanukah',
    styleTag: 'yeshivish',
    description:
      'Inspirational Chanukah music video celebrating faith and everyday miracles.',
  },
  {
    id: 'yt-tzivos-hashem-chabad',
    videoId: 'KTAmVp1YIAw',
    title: 'Upbeat Chabad Niggunim Medley',
    hebrewTitle: 'נִגּוּנֵי חַבַּ״ד שְׂמֵחִים',
    artist: 'Benny Friedman · Tzivos Hashem',
    category: 'Chabad Celebration',
    styleTag: 'chabad',
    description:
      'Joyous upbeat Chabad niggunim performed by Benny Friedman with Tzivos Hashem — ideal for lighting parties and family dancing.',
  },
  {
    id: 'yt-avraham-fried-chabad',
    videoId: 'YItOeUp2Rr4',
    title: 'Chabad Niggunim Collection',
    hebrewTitle: 'נִגּוּנֵי חַבַּ״ד',
    artist: 'Avraham Fried',
    category: 'Chabad Farbrengen',
    styleTag: 'chabad',
    description:
      'Authentic, soulful and lively Chabad-Lubavitch niggunim sung by Avraham Fried.',
  },
  {
    id: 'yt-haneiros-chabad',
    videoId: 'lZZhbEI2qfA',
    title: 'Haneiros Halalu — Chabad Lubavitch Niggun',
    hebrewTitle: 'הַנֵּרוֹת הַלָּלוּ',
    artist: 'Tali Yess · Chabad Tradition',
    category: 'Chabad Candle Lighting',
    styleTag: 'chabad',
    description:
      'Traditional Chabad-Lubavitch Haneiros Halalu melody sung right after kindling the Chanukah menorah.',
  },
  {
    id: 'yt-zois-chanukah',
    videoId: 'FKMNVj5ecdI',
    title: 'The Zois Chanukah Geulah Niggun',
    hebrewTitle: 'נִגּוּן זֹאת חֲנֻכָּה',
    artist: 'Benny Friedman',
    category: 'Chabad Chanukah Niggun',
    styleTag: 'chabad',
    description:
      'An inspiring Chassidic Chanukah melody celebrating Zot Chanukah and the light of redemption.',
  },
  {
    id: 'yt-yevanim-benny',
    videoId: 'dyjpCMrbaSQ',
    title: 'Yevanim (Traditional)',
    hebrewTitle: 'יְוָנִים נִקְבְּצוּ עָלַי',
    artist: 'Benny Friedman',
    category: 'Classic Chanukah Song',
    styleTag: 'chabad',
    description:
      'Spirited traditional rendition of Yevanim celebrating the Hasmoneans and the pure flask of olive oil.',
  },
  {
    id: 'yt-maoz-tzur-hasidic',
    videoId: 'aeWjhgbADLc',
    title: 'Maoz Tzur — 18th-Century Hasidic Melody',
    hebrewTitle: 'מָעוֹז צוּר יְשׁוּעָתִי',
    artist: 'Sacred Jewish Music',
    category: 'Hasidic Heritage',
    styleTag: 'chabad',
    description:
      'Historic 18th-century Hasidic rendition of Maoz Tzur rooted in the tradition of early Chassidic masters.',
  },
  {
    id: 'yt-haneiros-groner',
    videoId: 'EcHGfLRuxoo',
    title: 'Haneiros Halalu',
    hebrewTitle: 'הַנֵּרוֹת הַלָּלוּ',
    artist: 'Moshe Groner',
    category: 'Chabad Candle Lighting',
    styleTag: 'chabad',
    description:
      'Heartfelt vocal recording of Haneiros Halalu to accompany your nightly lighting.',
  },
  {
    id: 'yt-dj-shia-mix',
    videoId: 'po1EgAfM6GY',
    title: 'DJ Shia — Chanukah Mix',
    hebrewTitle: 'חֲנֻכָּה מִיקְס',
    artist: 'DJ Shia',
    category: 'Extended Chanukah Mix',
    styleTag: 'upmix',
    description:
      'Nonstop extended Chanukah dance mix for family celebrations and community parties.',
  },
  {
    id: 'yt-dj-srul-party',
    videoId: '4kE00AyRZG8',
    title: 'DJ Srul — Chanukah Party Mix',
    hebrewTitle: 'מִיקְס מְסִבַּת חֲנֻכָּה',
    artist: 'DJ Srul',
    category: 'Extended Chanukah Mix',
    styleTag: 'upmix',
    description:
      'Full-length celebratory Jewish holiday dance set featuring upbeat Chanukah remixes.',
  },
];

const CHABAD_ORG_AUDIO_COLLECTIONS = [
  {
    title: "Chabad.org · Chanukah's Greatest Hits",
    subtitle: 'Streaming audio & lyrics for Maoz Tzur, Haneirot Halalu, Sevivon & Al Hanissim',
    url: 'https://www.chabad.org/multimedia/music_cdo/aid/797113/jewish/Chanukahs-Greatest-Hits.htm',
  },
  {
    title: 'Chabad.org · Official Hanukkah Songs & Blessings',
    subtitle: 'Traditional Menorah blessings audio, Avraham Fried Hanerot Halalu & melodies',
    url: 'https://www.chabad.org/holidays/chanukah/article_cdo/aid/1054100/jewish/Hanukkah-Songs.htm',
  },
  {
    title: 'Chabad.org · Chanukah Jingles (Instrumentals)',
    subtitle: 'Family sing-along instrumental tracks arranged by Chaim Fogelman',
    url: 'https://www.chabad.org/multimedia/music_cdo/aid/901514/jewish/Chanukah-Jingles.htm',
  },
  {
    title: 'Chabad.org · Chanukah Videos & Songs Hub',
    subtitle: 'Full Chabad.org Chanukah multimedia, stories, and niggunim archive',
    url: 'https://www.chabad.org/holidays/chanukah/article_cdo/aid/103838/jewish/Videos-and-Songs.htm',
  },
];

const SOUNDCLOUD_CHANUKA_SET = {
  title: 'Chanuka Music Tracks',
  artist: 'Chony Milecki (JewishDance)',
  pageUrl: 'https://soundcloud.com/jewishdance/sets/chanuka',
  embedUrl:
    'https://w.soundcloud.com/player/?url=https%3A%2F%2Fapi.soundcloud.com%2Fplaylists%2F64583156&color=%231d3b6e&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=false',
};

interface ChabadMusicPlayerProps {
  currentTrack: ChabadTrack;
  isPlaying: boolean;
  progress: number;
  elapsedSec: number;
  totalSec: number;
  energy: number;
  sectionLabel?: string;
  voicing: InstrumentVoicing;
  tempoMood: TempoMood;
  volume: number;
  onSelectTrack: (track: ChabadTrack, autoPlay?: boolean) => void;
  onTogglePlay: () => void;
  onPauseSynth: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSeek: (fraction: number) => void;
  onChangeVoicing: (v: InstrumentVoicing) => void;
  onChangeTempo: (t: TempoMood) => void;
  onChangeVolume: (vol: number) => void;
  isActiveSection?: boolean;
  shortcutsDisabled?: boolean;
}

const VISUALIZER_WEIGHTS = [0.42, 0.72, 0.56, 0.94, 0.68, 0.85, 0.5, 0.78, 0.62, 0.9, 0.48, 0.66];

const KBD_CLASS =
  'inline-flex items-center justify-center px-1.5 py-0.5 text-[11px] font-mono font-medium leading-none rounded border border-[#D6CEBE] bg-[#F9F6F0] text-[#1C1917] shadow-[0_1px_0_#D6CEBE]';

function isEditableElement(el: HTMLElement | null): boolean {
  if (!el) return false;
  const tag = el.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  if (el.isContentEditable) return true;
  return Boolean(el.closest('[contenteditable="true"]'));
}

function isNativeSpaceControl(el: HTMLElement | null): boolean {
  if (!el) return false;
  return Boolean(
    el.closest(
      'button, a[href], summary, [role="button"], [role="tab"], [role="checkbox"], [role="switch"], [role="menuitem"], [role="option"]'
    )
  );
}

export function ChabadMusicPlayer({
  currentTrack,
  isPlaying,
  progress,
  elapsedSec,
  totalSec,
  energy,
  sectionLabel,
  voicing,
  tempoMood,
  volume,
  onSelectTrack,
  onTogglePlay,
  onPauseSynth,
  onPrev,
  onNext,
  onSeek,
  onChangeVoicing,
  onChangeTempo,
  onChangeVolume,
  isActiveSection = false,
  shortcutsDisabled = false,
}: ChabadMusicPlayerProps) {
  const { t } = useLanguage();
  const [musicSource, setMusicSource] = useState<'youtube' | 'soundcloud' | 'instrumental'>('youtube');
  const [ytStyleFilter, setYtStyleFilter] = useState<YouTubeStyleFilter>('all');
  const [selectedYtTrack, setSelectedYtTrack] = useState<YouTubeChanukahTrack>(
    YOUTUBE_CHANUKAH_TRACKS[0]
  );
  const [ytIsPlaying, setYtIsPlaying] = useState<boolean>(false);
  const [ytIsMuted, setYtIsMuted] = useState<boolean>(false);
  const [shortcutFeedback, setShortcutFeedback] = useState<string>('');
  const [showExternalArchive, setShowExternalArchive] = useState<boolean>(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const ytIframeRef = useRef<HTMLIFrameElement | null>(null);
  const lastNonZeroVolumeRef = useRef<number>(volume > 0 ? volume : 0.72);
  const feedbackTimerRef = useRef<number | null>(null);

  if (volume > 0) {
    lastNonZeroVolumeRef.current = volume;
  }

  const announceShortcut = useCallback((message: string) => {
    setShortcutFeedback(message);
    if (feedbackTimerRef.current !== null) {
      window.clearTimeout(feedbackTimerRef.current);
    }
    feedbackTimerRef.current = window.setTimeout(() => {
      setShortcutFeedback('');
      feedbackTimerRef.current = null;
    }, 1800);
  }, []);

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current !== null) {
        window.clearTimeout(feedbackTimerRef.current);
      }
    };
  }, []);

  const filteredYtTracks =
    ytStyleFilter === 'all'
      ? YOUTUBE_CHANUKAH_TRACKS
      : YOUTUBE_CHANUKAH_TRACKS.filter((tr) => tr.styleTag === ytStyleFilter);

  const sendYoutubeCommand = useCallback((func: 'playVideo' | 'pauseVideo' | 'mute' | 'unMute') => {
    const win = ytIframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(JSON.stringify({ event: 'command', func, args: '' }), 'https://www.youtube-nocookie.com');
  }, []);

  // Listen for YouTube embed state updates so Space/Mute stay synced with user clicks inside the iframe
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (
        event.origin !== 'https://www.youtube-nocookie.com' &&
        event.origin !== 'https://www.youtube.com'
      ) {
        return;
      }
      if (typeof event.data !== 'string') return;
      try {
        const data = JSON.parse(event.data) as {
          event?: string;
          info?: { playerState?: number; muted?: boolean };
        };
        if (data.event === 'infoDelivery' && data.info) {
          if (typeof data.info.playerState === 'number') {
            setYtIsPlaying(data.info.playerState === 1 || data.info.playerState === 3);
          }
          if (typeof data.info.muted === 'boolean') {
            setYtIsMuted(data.info.muted);
          }
        }
      } catch {
        // Ignore non-JSON postMessages
      }
    };

    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  const handleToggleYtPlay = useCallback(() => {
    if (isPlaying) onPauseSynth();
    if (ytIsPlaying) {
      sendYoutubeCommand('pauseVideo');
      setYtIsPlaying(false);
      announceShortcut(`Paused · ${selectedYtTrack.title}`);
    } else {
      sendYoutubeCommand('playVideo');
      setYtIsPlaying(true);
      announceShortcut(`Playing · ${selectedYtTrack.title}`);
    }
  }, [announceShortcut, isPlaying, onPauseSynth, selectedYtTrack.title, sendYoutubeCommand, ytIsPlaying]);

  const handleToggleYtMute = useCallback(() => {
    if (ytIsMuted) {
      sendYoutubeCommand('unMute');
      setYtIsMuted(false);
      announceShortcut('Unmuted');
    } else {
      sendYoutubeCommand('mute');
      setYtIsMuted(true);
      announceShortcut('Muted');
    }
  }, [announceShortcut, sendYoutubeCommand, ytIsMuted]);

  const handleToggleSynthMute = useCallback(() => {
    if (volume > 0) {
      lastNonZeroVolumeRef.current = volume;
      onChangeVolume(0);
      announceShortcut('Muted');
    } else {
      const restored = lastNonZeroVolumeRef.current || 0.72;
      onChangeVolume(restored);
      announceShortcut(`Volume ${Math.round(restored * 100)}%`);
    }
  }, [announceShortcut, onChangeVolume, volume]);

  // If synth playback gets triggered externally (e.g. from Interactive Menorah "Play Maoz Tzur"),
  // let the user switch freely or see active status clearly.
  const handleSelectYt = useCallback(
    (track: YouTubeChanukahTrack) => {
      if (isPlaying) onPauseSynth();
      setSelectedYtTrack(track);
      setYtIsPlaying(false);
      setYtIsMuted(false);
      setMusicSource('youtube');
    },
    [isPlaying, onPauseSynth]
  );

  const handleSelectYtOffset = useCallback(
    (delta: number) => {
      const list = filteredYtTracks.length > 0 ? filteredYtTracks : YOUTUBE_CHANUKAH_TRACKS;
      const idx = list.findIndex((tr) => tr.id === selectedYtTrack.id);
      const safeIdx = idx === -1 ? 0 : idx;
      const nextIdx = (safeIdx + delta + list.length) % list.length;
      const nextTrack = list[nextIdx];
      handleSelectYt(nextTrack);
      return nextTrack;
    },
    [filteredYtTracks, handleSelectYt, selectedYtTrack.id]
  );

  // Accessible keyboard shortcuts for the music player
  useEffect(() => {
    if (shortcutsDisabled) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;

      const target = e.target as HTMLElement | null;
      if (isEditableElement(target)) return;

      const isFocusedInsidePlayer = Boolean(
        (sectionRef.current && target && sectionRef.current.contains(target)) ||
          target?.closest('[data-music-minibar="true"]')
      );

      // Only handle shortcuts when user is viewing or focused in the music player, or synth is actively playing
      if (!isFocusedInsidePlayer && !isActiveSection && !isPlaying) return;

      const controlSynth = isPlaying || musicSource === 'instrumental';
      const controlYoutube = !controlSynth && musicSource === 'youtube';
      if (!controlSynth && !controlYoutube) return;

      const key = e.key;
      const isSpace = e.code === 'Space' || key === ' ';

      // Play / Pause: Space (when not on a native interactive button/link) or K
      if (isSpace || key === 'k' || key === 'K') {
        if (isSpace && isNativeSpaceControl(target)) return;
        e.preventDefault();
        if (controlSynth) {
          onTogglePlay();
          announceShortcut(`${isPlaying ? 'Paused' : 'Playing'} · ${currentTrack.title}`);
        } else if (controlYoutube) {
          handleToggleYtPlay();
        }
        return;
      }

      // Seek ±10s (Instrumental): Shift + Left/Right or J / L
      if (
        controlSynth &&
        totalSec > 0 &&
        ((e.shiftKey && (key === 'ArrowLeft' || key === 'ArrowRight')) ||
          key === 'j' ||
          key === 'J' ||
          key === 'l' ||
          key === 'L')
      ) {
        e.preventDefault();
        const deltaSec = key === 'ArrowLeft' || key === 'j' || key === 'J' ? -10 : 10;
        const nextSec = Math.max(0, Math.min(totalSec, elapsedSec + deltaSec));
        onSeek(nextSec / totalSec);
        announceShortcut(`${deltaSec > 0 ? '+10s' : '-10s'} · ${formatTime(nextSec)}`);
        return;
      }

      // Skip Previous / Next Track: Left / Right Arrows
      if (!e.shiftKey && (key === 'ArrowLeft' || key === 'ArrowRight')) {
        if (target?.closest('[role="slider"]')) return;
        e.preventDefault();
        const isNext = key === 'ArrowRight';
        if (controlSynth) {
          const idx = CHABAD_TRACKS.findIndex((tr) => tr.id === currentTrack.id);
          const targetTrack =
            CHABAD_TRACKS[(idx + (isNext ? 1 : -1) + CHABAD_TRACKS.length) % CHABAD_TRACKS.length];
          if (isNext) {
            onNext();
          } else {
            onPrev();
          }
          announceShortcut(`${isNext ? 'Next' : 'Previous'} · ${targetTrack.title}`);
        } else if (controlYoutube) {
          const nextYt = handleSelectYtOffset(isNext ? 1 : -1);
          announceShortcut(`${isNext ? 'Next' : 'Previous'} · ${nextYt.title}`);
        }
        return;
      }

      // Mute / Unmute: M
      if (!e.shiftKey && (key === 'm' || key === 'M')) {
        e.preventDefault();
        if (controlSynth) {
          handleToggleSynthMute();
        } else if (controlYoutube) {
          handleToggleYtMute();
        }
        return;
      }

      // Volume Up / Down (only when focus is inside the player so page vertical scrolling is never hijacked)
      if (
        controlSynth &&
        isFocusedInsidePlayer &&
        !e.shiftKey &&
        (key === 'ArrowUp' || key === 'ArrowDown')
      ) {
        if (target?.closest('[role="slider"]')) return;
        e.preventDefault();
        const delta = key === 'ArrowUp' ? 0.1 : -0.1;
        const nextVol = Math.round(Math.max(0, Math.min(1, volume + delta)) * 100) / 100;
        onChangeVolume(nextVol);
        announceShortcut(`Volume ${Math.round(nextVol * 100)}%`);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    announceShortcut,
    currentTrack.id,
    currentTrack.title,
    elapsedSec,
    handleSelectYtOffset,
    handleToggleSynthMute,
    handleToggleYtMute,
    handleToggleYtPlay,
    isActiveSection,
    isPlaying,
    musicSource,
    onChangeVolume,
    onNext,
    onPrev,
    onSeek,
    onTogglePlay,
    shortcutsDisabled,
    totalSec,
    volume,
  ]);

  const ytOriginParam =
    typeof window !== 'undefined' && window.location.origin
      ? `&origin=${encodeURIComponent(window.location.origin)}`
      : '';

  return (
    <section
      ref={sectionRef}
      id="chabad-music"
      className="py-12 sm:py-16 lg:py-24 scroll-mt-4 md:scroll-mt-16 border-t border-[#E2DBD0] bg-[#EFEAE0]/50"
      aria-labelledby="music-heading"
    >
      {/* Screen-reader live region announcing keyboard playback actions */}
      <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {shortcutFeedback}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Source Mode Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <p className="text-[11px] sm:text-xs font-medium tracking-widest uppercase text-[#57534E] mb-2.5 sm:mb-3">
              {t.music.kicker}
            </p>
            <h2
              id="music-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-serif font-medium text-[#1C1917] tracking-tight"
            >
              {t.music.heading}
            </h2>
            <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-[#57534E] leading-relaxed">
              {t.music.description}
            </p>
          </div>

          {/* Segmented Source Switcher */}
          <div
            className="grid grid-cols-3 sm:inline-flex items-center p-1 bg-white rounded-xl border border-[#E2DBD0] w-full sm:w-auto gap-1"
            role="tablist"
            aria-label="Choose music source"
          >
            <button
              type="button"
              role="tab"
              aria-selected={musicSource === 'youtube'}
              onClick={() => {
                if (isPlaying) onPauseSynth();
                setMusicSource('youtube');
              }}
              className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-3.5 min-h-[44px] sm:min-h-0 py-2.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer touch-manipulation ${
                musicSource === 'youtube'
                  ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              <Radio className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="sm:hidden">{t.music.tabYoutubeMobile}</span>
              <span className="hidden sm:inline">{t.music.tabYoutube}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={musicSource === 'soundcloud'}
              onClick={() => {
                if (isPlaying) onPauseSynth();
                setMusicSource('soundcloud');
              }}
              className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-3.5 min-h-[44px] sm:min-h-0 py-2.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer touch-manipulation ${
                musicSource === 'soundcloud'
                  ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              <ListMusic className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="sm:hidden">{t.music.tabSoundcloudMobile}</span>
              <span className="hidden sm:inline">{t.music.tabSoundcloud}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={musicSource === 'instrumental'}
              onClick={() => setMusicSource('instrumental')}
              className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-3.5 min-h-[44px] sm:min-h-0 py-2.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer touch-manipulation ${
                musicSource === 'instrumental'
                  ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              <Disc3 className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="sm:hidden">{t.music.tabInstrumentalMobile}</span>
              <span className="hidden sm:inline">{t.music.tabInstrumental}</span>
            </button>
          </div>
        </div>

        {/* ============================================================ */}
        {/* MODE 1: YOUTUBE CHANUKAH UPMIX & CHABAD RECORDINGS           */}
        {/* ============================================================ */}
        {musicSource === 'youtube' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Embedded YouTube Player + Details (7 cols) */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E2DBD0] overflow-hidden flex flex-col">
              {/* 16:9 Responsive YouTube Embed */}
              <div className="relative w-full aspect-video bg-[#0F1A2E]">
                <iframe
                  ref={ytIframeRef}
                  key={selectedYtTrack.videoId}
                  src={`https://www.youtube-nocookie.com/embed/${selectedYtTrack.videoId}?rel=0&modestbranding=1&enablejsapi=1${ytOriginParam}`}
                  title={`${selectedYtTrack.title} — ${selectedYtTrack.artist}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  onLoad={() => {
                    ytIframeRef.current?.contentWindow?.postMessage(
                      JSON.stringify({ event: 'listening', id: 1 }),
                      'https://www.youtube-nocookie.com'
                    );
                  }}
                  className="absolute inset-0 w-full h-full border-0"
                />
              </div>

              {/* Track Info & Quick Navigation */}
              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E] mb-2">
                    <span>
                      {selectedYtTrack.category} · {selectedYtTrack.artist}
                    </span>
                    <a
                      href={`https://www.youtube.com/watch?v=${selectedYtTrack.videoId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#1D3B6E] font-medium hover:underline whitespace-nowrap"
                    >
                      {t.music.openYoutube}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="text-2xl font-serif font-medium text-[#1C1917]">
                      {selectedYtTrack.title}
                    </h3>
                    {selectedYtTrack.hebrewTitle && (
                      <span className="font-hebrew text-lg text-[#B86F14]">
                        {selectedYtTrack.hebrewTitle}
                      </span>
                    )}
                  </div>

                  <p className="mt-2.5 text-sm text-[#44403C] leading-relaxed">
                    {selectedYtTrack.description}
                  </p>
                </div>

                {/* Previous / Play-Pause / Next Track Controls */}
                <div className="pt-4 border-t border-[#EFEAE0] space-y-3">
                  <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3">
                    <div className="grid grid-cols-3 sm:flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          const prev = handleSelectYtOffset(-1);
                          announceShortcut(`Previous · ${prev.title}`);
                        }}
                        aria-label={`${t.music.previous} (Left Arrow)`}
                        aria-keyshortcuts="ArrowLeft"
                        className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[44px] sm:min-h-0 py-2 text-xs font-medium rounded-xl sm:rounded-lg border border-[#D6CEBE] text-[#1C1917] hover:bg-[#F9F6F0] transition-colors cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E]"
                      >
                        <SkipBack className="w-3.5 h-3.5 shrink-0" />
                        <span>{t.music.previous}</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleToggleYtPlay}
                        aria-label={`${ytIsPlaying ? 'Pause' : 'Play'} ${selectedYtTrack.title} (Space)`}
                        aria-keyshortcuts="Space k"
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[44px] sm:min-h-0 py-2 text-xs font-medium rounded-xl sm:rounded-lg bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] transition-colors cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E]"
                      >
                        {ytIsPlaying ? (
                          <Pause className="w-3.5 h-3.5 shrink-0" />
                        ) : (
                          <Play className="w-3.5 h-3.5 shrink-0" />
                        )}
                        <span>{ytIsPlaying ? 'Pause' : 'Play'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const next = handleSelectYtOffset(1);
                          announceShortcut(`Next · ${next.title}`);
                        }}
                        aria-label={`${t.music.nextTrack} (Right Arrow)`}
                        aria-keyshortcuts="ArrowRight"
                        className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[44px] sm:min-h-0 py-2 text-xs font-medium rounded-xl sm:rounded-lg border border-[#D6CEBE] text-[#1C1917] hover:bg-[#F9F6F0] transition-colors cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E]"
                      >
                        <span>{t.music.nextTrack}</span>
                        <SkipForward className="w-3.5 h-3.5 shrink-0" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setMusicSource('instrumental')}
                      className="text-xs font-medium text-[#57534E] hover:text-[#1D3B6E] transition-colors cursor-pointer py-1 text-left sm:text-right focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E] rounded-xs"
                    >
                      {t.music.switchOffline}
                    </button>
                  </div>

                  {/* Subtle Keyboard Shortcuts Legend (Desktop) */}
                  <div
                    aria-label={t.music.shortcutsLabel}
                    className="hidden sm:flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 pt-2.5 border-t border-[#F4EFE6] text-[11px] text-[#57534E]"
                  >
                    <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1">
                      <span className="inline-flex items-center gap-1 font-medium text-[#1C1917]">
                        <Keyboard className="w-3.5 h-3.5 text-[#B86F14]" aria-hidden="true" />
                        {t.music.shortcutsLabel}:
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <kbd className={KBD_CLASS}>{t.music.spaceKey}</kbd>
                        <span>{t.music.shortcutPlayPause}</span>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span dir="ltr" className="inline-flex items-center gap-0.5">
                          <kbd className={KBD_CLASS}>←</kbd>
                          <kbd className={KBD_CLASS}>→</kbd>
                        </span>
                        <span>{t.music.shortcutSkip}</span>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <kbd className={KBD_CLASS}>M</kbd>
                        <span>{t.music.shortcutMute}</span>
                      </span>
                    </div>
                    {shortcutFeedback && (
                      <span className="text-[11px] font-medium text-[#1D3B6E] truncate max-w-[200px]">
                        {shortcutFeedback}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Verified YouTube Chabad, Yeshivish & Chanukah Upmix Playlist (5 cols) */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E2DBD0] flex flex-col overflow-hidden">
              <div className="px-4 sm:px-5 py-4 border-b border-[#E2DBD0] space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-serif font-medium text-[#1C1917]">
                      {t.music.playlistTitle}
                    </h3>
                    <p className="text-xs text-[#57534E] mt-0.5">
                      {filteredYtTracks.length} curated YouTube recordings &amp; party mixes
                    </p>
                  </div>
                  <Music2 className="w-5 h-5 text-[#B86F14]" strokeWidth={1.6} />
                </div>

                {/* Style Filter Tabs */}
                <div
                  className="grid grid-cols-4 gap-1 p-1 bg-[#F9F6F0] rounded-lg border border-[#E2DBD0]"
                  role="group"
                  aria-label="Filter YouTube songs by style"
                >
                  {(
                    [
                      { id: 'all', label: t.music.filterAll },
                      { id: 'yeshivish', label: t.music.filterYeshivish },
                      { id: 'chabad', label: t.music.filterChabad },
                      { id: 'upmix', label: t.music.filterUpmix },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setYtStyleFilter(tab.id);
                        const nextList =
                          tab.id === 'all'
                            ? YOUTUBE_CHANUKAH_TRACKS
                            : YOUTUBE_CHANUKAH_TRACKS.filter((t) => t.styleTag === tab.id);
                        if (nextList.length > 0 && !nextList.some((t) => t.id === selectedYtTrack.id)) {
                          handleSelectYt(nextList[0]);
                        }
                      }}
                      className={`min-h-[40px] sm:min-h-0 py-1.5 px-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer touch-manipulation ${
                        ytStyleFilter === tab.id
                          ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <ul className="divide-y divide-[#EFEAE0] flex-1 max-h-[380px] lg:max-h-[500px] overflow-y-auto">
                {filteredYtTracks.map((track, idx) => {
                  const active = track.id === selectedYtTrack.id;
                  const num = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;
                  return (
                    <li key={track.id}>
                      <button
                        type="button"
                        onClick={() => handleSelectYt(track)}
                        aria-current={active ? 'true' : undefined}
                        className={`w-full text-left px-4 sm:px-5 min-h-[60px] py-3 flex items-center justify-between gap-3 transition-colors cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1D3B6E] ${
                          active ? 'bg-[#F9F6F0]' : 'hover:bg-[#F9F6F0]/60'
                        }`}
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <span
                            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-medium tabular-nums ${
                              active
                                ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                                : 'bg-[#EFEAE0] text-[#57534E]'
                            }`}
                          >
                            {active ? <Play className="w-3.5 h-3.5" /> : num}
                          </span>
                          <div className="min-w-0">
                            <p
                              className={`text-sm font-medium truncate ${
                                active ? 'text-[#1D3B6E]' : 'text-[#1C1917]'
                              }`}
                            >
                              {track.title}
                            </p>
                            <p className="text-xs text-[#57534E] truncate mt-0.5">
                              {track.artist} · {track.category}
                            </p>
                          </div>
                        </div>

                        {active && (
                          <span className="text-xs font-medium text-[#B86F14] shrink-0">
                            Selected
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* MODE 2: SOUNDCLOUD CHANUKA PLAYLIST (CHONY MILECKI)          */}
        {/* ============================================================ */}
        {musicSource === 'soundcloud' && (
          <div className="bg-white rounded-2xl border border-[#E2DBD0] overflow-hidden">
            <div className="px-6 py-5 border-b border-[#E2DBD0] flex flex-wrap items-center justify-between gap-4 bg-[#F9F6F0]/60">
              <div>
                <p className="text-xs text-[#57534E] mb-1">
                  SoundCloud Playlist · {SOUNDCLOUD_CHANUKA_SET.artist}
                </p>
                <h3 className="text-2xl font-serif font-medium text-[#1C1917]">
                  {SOUNDCLOUD_CHANUKA_SET.title}
                </h3>
              </div>
              <a
                href={SOUNDCLOUD_CHANUKA_SET.pageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] transition-colors whitespace-nowrap"
              >
                Open Playlist on SoundCloud
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="p-3 sm:p-6">
              <iframe
                title={`${SOUNDCLOUD_CHANUKA_SET.title} by ${SOUNDCLOUD_CHANUKA_SET.artist}`}
                width="100%"
                scrolling="no"
                frameBorder="no"
                allow="autoplay; encrypted-media"
                src={SOUNDCLOUD_CHANUKA_SET.embedUrl}
                className="w-full h-[380px] sm:h-[480px] rounded-xl border border-[#EFEAE0]"
              />
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* MODE 3: 5+ MINUTE BUILT-IN CHABAD INSTRUMENTAL SUITES        */}
        {/* ============================================================ */}
        {musicSource === 'instrumental' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Active Player & Instrument Console (6 cols) */}
            <div className="lg:col-span-6 bg-white rounded-2xl border border-[#E2DBD0] overflow-hidden flex flex-col">
              {/* Editorial Visual Header */}
              <div className="relative h-56 sm:h-64 overflow-hidden bg-[#1A1714]">
                <SafeImage
                  src={SITE_IMAGES.chabadMusic}
                  alt="Handcrafted wooden violin, clarinet, and aged niggun sheet music lit by candlelight"
                  fallbackTitle="Chabad Niggunim & Melodies"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/90 via-[#111827]/40 to-transparent" />
                <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4 text-[#F9F6F0]">
                  <div className="min-w-0">
                    <p className="text-xs text-[#E2E8F0] mb-1">
                      {currentTrack.category} · {currentTrack.origin}
                    </p>
                    <h3 className="text-2xl sm:text-3xl font-serif font-medium truncate">
                      {currentTrack.title}
                    </h3>
                    <p className="font-hebrew text-lg text-[#FDE68A] mt-0.5">
                      {currentTrack.hebrewTitle}
                    </p>
                  </div>

                  {/* Subtle Acoustic Level Visualizer */}
                  <div
                    className="hidden sm:flex items-end gap-1 h-10 shrink-0"
                    aria-hidden="true"
                  >
                    {VISUALIZER_WEIGHTS.map((weight, i) => {
                      const heightPct = isPlaying
                        ? Math.max(18, Math.min(100, Math.round(weight * energy * 100)))
                        : 18;
                      return (
                        <span
                          key={i}
                          className="w-1 rounded-full bg-[#E89B2D] transition-all duration-150"
                          style={{ height: `${heightPct}%`, opacity: isPlaying ? 0.92 : 0.35 }}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Playback & Acoustic Controls */}
              <div className="p-6 flex-1 flex flex-col justify-between gap-6">
                {/* Scrubber Timeline */}
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#57534E] tabular-nums mb-2">
                    <span>{formatTime(elapsedSec)}</span>
                    {sectionLabel && (
                      <span className="text-[#1D3B6E] font-medium truncate">
                        {sectionLabel}
                      </span>
                    )}
                    <span>{formatTime(totalSec)}</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={1000}
                    value={Math.round(progress * 1000)}
                    onChange={(e) => onSeek(Number(e.target.value) / 1000)}
                    aria-label="Seek melody timeline"
                    aria-keyshortcuts="Shift+ArrowLeft Shift+ArrowRight j l"
                    className="w-full h-1.5 bg-[#EFEAE0] rounded-lg appearance-none cursor-pointer accent-[#1D3B6E]"
                  />
                </div>

                {/* Primary Transport Controls + Volume */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={onPrev}
                      aria-label="Previous melody (Left Arrow)"
                      aria-keyshortcuts="ArrowLeft"
                      className="w-11 h-11 sm:w-10 sm:h-10 rounded-full border border-[#E2DBD0] flex items-center justify-center text-[#1C1917] hover:bg-[#F9F6F0] transition-colors cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-[#1D3B6E]"
                    >
                      <SkipBack className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={onTogglePlay}
                      aria-label={isPlaying ? 'Pause melody (Space)' : 'Play melody (Space)'}
                      aria-keyshortcuts="Space k"
                      className="inline-flex items-center gap-2 px-5 h-12 sm:h-11 rounded-full bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] text-sm font-medium transition-colors whitespace-nowrap cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E]"
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="w-4 h-4" />
                          Pause
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4" />
                          Play Melody
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={onNext}
                      aria-label="Next melody (Right Arrow)"
                      aria-keyshortcuts="ArrowRight"
                      className="w-11 h-11 sm:w-10 sm:h-10 rounded-full border border-[#E2DBD0] flex items-center justify-center text-[#1C1917] hover:bg-[#F9F6F0] transition-colors cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-[#1D3B6E]"
                    >
                      <SkipForward className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Volume Control */}
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleToggleSynthMute}
                      aria-label={volume === 0 ? 'Unmute audio (M)' : 'Mute audio (M)'}
                      aria-keyshortcuts="m"
                      className="min-w-[40px] min-h-[40px] flex items-center justify-center p-2 text-[#57534E] hover:text-[#1C1917] cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-[#1D3B6E] rounded-lg"
                    >
                      {volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={Math.round(volume * 100)}
                      onChange={(e) => onChangeVolume(Number(e.target.value) / 100)}
                      aria-label="Volume"
                      aria-keyshortcuts="ArrowUp ArrowDown"
                      className="w-24 h-2 sm:h-1.5 bg-[#EFEAE0] rounded-lg appearance-none cursor-pointer accent-[#1D3B6E]"
                    />
                  </div>
                </div>

                {/* Subtle Keyboard Shortcuts Legend (Desktop) */}
                <div
                  aria-label={t.music.shortcutsLabel}
                  className="hidden sm:flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 px-3 py-2 rounded-lg bg-[#F9F6F0]/80 border border-[#EFEAE0] text-[11px] text-[#57534E]"
                >
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="inline-flex items-center gap-1 font-medium text-[#1C1917]">
                      <Keyboard className="w-3.5 h-3.5 text-[#B86F14]" aria-hidden="true" />
                      {t.music.shortcutsLabel}:
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <kbd className={KBD_CLASS}>{t.music.spaceKey}</kbd>
                      <span>{t.music.shortcutPlayPause}</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span dir="ltr" className="inline-flex items-center gap-0.5">
                        <kbd className={KBD_CLASS}>←</kbd>
                        <kbd className={KBD_CLASS}>→</kbd>
                      </span>
                      <span>{t.music.shortcutSkip}</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span dir="ltr" className="inline-flex items-center gap-0.5">
                        <kbd className={KBD_CLASS}>J</kbd>
                        <kbd className={KBD_CLASS}>L</kbd>
                      </span>
                      <span>{t.music.shortcutSeek}</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <kbd className={KBD_CLASS}>M</kbd>
                      <span>{t.music.shortcutMute}</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span dir="ltr" className="inline-flex items-center gap-0.5">
                        <kbd className={KBD_CLASS}>↑</kbd>
                        <kbd className={KBD_CLASS}>↓</kbd>
                      </span>
                      <span>{t.music.shortcutVolume}</span>
                    </span>
                  </div>
                  {shortcutFeedback && (
                    <span className="text-[11px] font-medium text-[#1D3B6E] truncate max-w-[180px]">
                      {shortcutFeedback}
                    </span>
                  )}
                </div>

                {/* Instrument Voicing & Tempo Selectors */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#EFEAE0]">
                  <div>
                    <label className="block text-xs font-medium text-[#57534E] mb-2">
                      Instrument Voicing
                    </label>
                    <div className="flex items-center p-1 bg-[#F9F6F0] rounded-lg border border-[#E2DBD0] gap-1">
                      {(
                        [
                          { id: 'clarinet', label: 'Clarinet' },
                          { id: 'piano', label: 'Piano' },
                          { id: 'accordion', label: 'Accordion' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => onChangeVoicing(opt.id)}
                          className={`flex-1 py-1.5 px-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                            voicing === opt.id
                              ? 'bg-white text-[#1D3B6E] shadow-xs border border-[#E2DBD0]/80'
                              : 'text-[#57534E] hover:text-[#1C1917]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#57534E] mb-2">
                      Tempo Mood
                    </label>
                    <div className="flex items-center p-1 bg-[#F9F6F0] rounded-lg border border-[#E2DBD0] gap-1">
                      {(
                        [
                          { id: 'reflective', label: 'Reflective' },
                          { id: 'traditional', label: 'Classic' },
                          { id: 'lively', label: 'Lively' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => onChangeTempo(opt.id)}
                          className={`flex-1 py-1.5 px-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                            tempoMood === opt.id
                              ? 'bg-white text-[#1D3B6E] shadow-xs border border-[#E2DBD0]/80'
                              : 'text-[#57534E] hover:text-[#1C1917]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Active Track Story & Lyrics */}
                <div className="pt-4 border-t border-[#EFEAE0] space-y-2.5">
                  <p className="text-xs font-medium text-[#57534E]">About This Niggun</p>
                  <p className="text-sm text-[#44403C] leading-relaxed">
                    {currentTrack.story}
                  </p>
                  {currentTrack.lyricsHebrew && (
                    <div className="pt-2 space-y-1">
                      <p className="font-hebrew text-base text-[#1C1917] leading-relaxed">
                        {currentTrack.lyricsHebrew}
                      </p>
                      {currentTrack.lyricsTranslit && (
                        <p className="text-xs text-[#57534E] italic">
                          {currentTrack.lyricsTranslit}
                        </p>
                      )}
                      {currentTrack.lyricsEnglish && (
                        <p className="text-xs text-[#44403C]">
                          “{currentTrack.lyricsEnglish}”
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Curated 10-Track 5+ Min Instrumental Repertoire (6 cols) */}
            <div className="lg:col-span-6 bg-white rounded-2xl border border-[#E2DBD0] flex flex-col">
              <div className="px-6 py-5 border-b border-[#E2DBD0] flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-serif font-medium text-[#1C1917]">
                    Instrumental Niggunim Repertoire
                  </h3>
                  <p className="text-xs text-[#57534E] mt-0.5">
                    {CHABAD_TRACKS.length} extended Chabad & Chanukah suites · 5+ min each
                  </p>
                </div>
                <Music2 className="w-5 h-5 text-[#B86F14]" strokeWidth={1.6} />
              </div>

              <ul className="divide-y divide-[#EFEAE0] flex-1 max-h-[640px] overflow-y-auto">
                {CHABAD_TRACKS.map((track, idx) => {
                  const isSelected = track.id === currentTrack.id;
                  const dur = formatTime(getTrackDurationSeconds(track, tempoMood));
                  const numLabel = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;
                  return (
                    <li key={track.id}>
                      <button
                        type="button"
                        onClick={() => {
                          if (isSelected) {
                            onTogglePlay();
                          } else {
                            onSelectTrack(track, true);
                          }
                        }}
                        aria-current={isSelected ? 'true' : undefined}
                        className={`w-full text-left px-6 py-3.5 flex items-center justify-between gap-4 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1D3B6E] ${
                          isSelected ? 'bg-[#F9F6F0]' : 'hover:bg-[#F9F6F0]/60'
                        }`}
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <span
                            className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-xs font-medium tabular-nums transition-colors ${
                              isSelected
                                ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                                : 'bg-[#EFEAE0] text-[#57534E]'
                            }`}
                          >
                            {isSelected && isPlaying ? (
                              <Pause className="w-3.5 h-3.5" />
                            ) : isSelected ? (
                              <Play className="w-3.5 h-3.5" />
                            ) : (
                              numLabel
                            )}
                          </span>

                          <div className="min-w-0">
                            <div className="flex items-baseline gap-2.5 flex-wrap">
                              <span
                                className={`text-sm sm:text-base font-medium truncate ${
                                  isSelected ? 'text-[#1D3B6E]' : 'text-[#1C1917]'
                                }`}
                              >
                                {track.title}
                              </span>
                              <span className="font-hebrew text-sm text-[#57534E]">
                                {track.hebrewTitle}
                              </span>
                            </div>
                            <p className="text-xs text-[#57534E] mt-0.5 truncate">
                              {track.category} · {track.origin}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 shrink-0 text-xs text-[#57534E] tabular-nums">
                          {isSelected && isPlaying && (
                            <span className="text-[#B86F14] font-medium hidden sm:inline">
                              Playing
                            </span>
                          )}
                          <span>{dur}</span>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        )}

        {/* Official Chabad.org Chanukah Audio & Music Archive Strip (Collapsible for simplicity) */}
        <div className="mt-8 pt-6 border-t border-[#E2DBD0]">
          <button
            type="button"
            onClick={() => setShowExternalArchive((prev) => !prev)}
            aria-expanded={showExternalArchive}
            className="w-full flex items-center justify-between gap-4 text-left py-1 group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D3B6E] rounded-lg"
          >
            <div>
              <h3 className="text-base font-serif font-medium text-[#1C1917] group-hover:text-[#1D3B6E] transition-colors">
                Official Chabad.org Chanukah Audio Archives
              </h3>
              <p className="text-xs text-[#57534E] mt-0.5">
                {CHABAD_ORG_AUDIO_COLLECTIONS.length} curated external collections on Chabad.org
              </p>
            </div>
            <ChevronDown
              className={`w-4 h-4 text-[#57534E] shrink-0 transition-transform duration-200 ${
                showExternalArchive ? 'rotate-180' : ''
              }`}
            />
          </button>

          {showExternalArchive && (
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {CHABAD_ORG_AUDIO_COLLECTIONS.map((col) => (
                <a
                  key={col.url}
                  href={col.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-4 rounded-xl bg-white border border-[#E2DBD0] hover:border-[#1D3B6E] transition-colors flex flex-col justify-between gap-3"
                >
                  <div>
                    <p className="text-sm font-medium text-[#1C1917] group-hover:text-[#1D3B6E] transition-colors leading-snug">
                      {col.title}
                    </p>
                    <p className="text-xs text-[#57534E] mt-1.5 leading-relaxed">
                      {col.subtitle}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1D3B6E]">
                    Listen on Chabad.org
                    <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
