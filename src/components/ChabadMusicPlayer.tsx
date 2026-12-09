import { useCallback, useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Music2,
  Radio,
  ListMusic,
  Keyboard,
  Flame,
  Download,
  Upload,
  X,
  Volume2,
  VolumeX,
  Square,
  Search,
  FileAudio,
  HardDriveDownload,
  ExternalLink,
  Video,
  Headphones,
  Repeat,
  Repeat1,
  Heart,
  Timer,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { SiteLangId } from '../i18n/translations';
import { ShareModuleButton } from './ShareModuleButton';
import {
  BEGINNER_ESSENTIAL_TRACK_IDS,
  COLLIVE_DANCE_TRACKS,
  YOUTUBE_CHANUKAH_TRACKS,
  SOUNDCLOUD_CHANUKA_SET,
  HOSTED_DIRECT_DOWNLOADS,
  type MusicSourceTab,
  type DanceWidgetMode,
  type YouTubeStyleFilter,
  type StageWidgetMode,
  type DanceChanukahTrack,
  type YouTubeChanukahTrack,
  type DirectDownloadItem,
} from '../data/chanukahMusicCatalog';
import type { ExperienceMode } from '../data/siteNavigation';
import {
  CHANUKAH_WAV_JINGLES,
  getChanukahWavObjectUrl,
  triggerChanukahWavDownload,
  type ChanukahWavTrack,
} from '../utils/chanukahWavStudio';

export {
  COLLIVE_DANCE_TRACKS,
  YOUTUBE_CHANUKAH_TRACKS,
  type MusicSourceTab,
  type DanceWidgetMode,
  type YouTubeStyleFilter,
  type DanceChanukahTrack,
  type YouTubeChanukahTrack,
};

export interface MiniPlayerState {
  hasStarted: boolean;
  isPlaying: boolean;
  trackTitle: string;
  trackArtist: string;
  sleepRemainingSec: number | null;
}

export interface MiniPlayerController {
  togglePlay: () => void;
  next: () => void;
  prev: () => void;
  stop: () => void;
}

interface ChabadMusicPlayerProps {
  isActiveSection?: boolean;
  shortcutsDisabled?: boolean;
  requestedSub?: string | null;
  requestedTrackId?: string | null;
  experienceMode?: ExperienceMode;
  onSwitchToAdvanced?: () => void;
  onMiniPlayerStateChange?: (state: MiniPlayerState) => void;
  miniPlayerControllerRef?: MutableRefObject<MiniPlayerController | null>;
}

interface LocalAudioFile {
  name: string;
  url: string;
}

type PlaybackFlowMode = 'continuous' | 'loop-track' | 'off';

const STORAGE_PLAYBACK_FLOW = 'ohr-chanukah-playback-flow';
const STORAGE_FAVORITE_TRACKS = 'ohr-chanukah-favorite-tracks';

function readStoredPlaybackFlow(): PlaybackFlowMode {
  try {
    const val = localStorage.getItem(STORAGE_PLAYBACK_FLOW);
    if (val === 'continuous' || val === 'loop-track' || val === 'off') {
      return val;
    }
  } catch {
    // Ignore storage access restrictions
  }
  return 'continuous';
}

function readStoredFavorites(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_FAVORITE_TRACKS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((id): id is string => typeof id === 'string');
    }
  } catch {
    // Ignore storage access restrictions
  }
  return [];
}

const MUSIC_UI_COPY: Record<
  SiteLangId,
  {
    audioDeckLabel: string;
    playingAudio: string;
    readyToPlay: string;
    play: string;
    pause: string;
    continuous: string;
    loop: string;
    video: string;
    musicPlayer: string;
    favorites: string;
    eveningMix: string;
    playEveningMix: string;
    allSongs: string;
    noFavoritesYet: string;
    starTip: string;
    sleepTimer: string;
    timerOff: string;
    nowPlaying: string;
    addFavorite: string;
    removeFavorite: string;
    beginnerSubtitle: string;
  }
> = {
  en: {
    audioDeckLabel: 'Audio Music Player',
    playingAudio: 'Playing audio',
    readyToPlay: 'Ready to play',
    play: 'Play',
    pause: 'Pause',
    continuous: 'Continuous',
    loop: 'Loop',
    video: 'Video',
    musicPlayer: 'Music Player',
    favorites: 'Evening Mix',
    eveningMix: 'Tonight’s Mix',
    playEveningMix: 'Play Evening Mix',
    allSongs: 'All Songs',
    noFavoritesYet: 'No favorite songs saved yet.',
    starTip: 'Tap the heart on any song to build your family lighting mix.',
    sleepTimer: 'Timer',
    timerOff: 'Off',
    nowPlaying: 'Now',
    addFavorite: 'Save to Evening Mix',
    removeFavorite: 'Remove from Evening Mix',
    beginnerSubtitle: 'Listen to essential Chanukah favorites right here — with continuous playback, Evening Mix favorites, and sleep timer.',
  },
  he: {
    audioDeckLabel: 'נגן מוזיקה',
    playingAudio: 'מתנגן עכשיו',
    readyToPlay: 'מוכן לניגון',
    play: 'נגן',
    pause: 'השהה',
    continuous: 'רציף',
    loop: 'חזרה',
    video: 'וידאו',
    musicPlayer: 'נגן מוזיקה',
    favorites: 'מועדפים',
    eveningMix: 'מיקס להדלקה',
    playEveningMix: 'נגן מיקס להדלקה',
    allSongs: 'כל השירים',
    noFavoritesYet: 'עדיין לא נשמרו שירים מועדפים.',
    starTip: 'לחצו על הלב ליד כל שיר כדי להוסיף למיקס הערב.',
    sleepTimer: 'טיימר',
    timerOff: 'כבוי',
    nowPlaying: 'עכשיו',
    addFavorite: 'הוספה למועדפים',
    removeFavorite: 'הסרה ממועדפים',
    beginnerSubtitle: 'האזינו לניגוני חנוכה אהובים — עם ניגון רציף, רשימת מועדפים וטיימר כיבוי.',
  },
  fr: {
    audioDeckLabel: 'Lecteur audio',
    playingAudio: 'Lecture en cours',
    readyToPlay: 'Prêt à lire',
    play: 'Lire',
    pause: 'Pause',
    continuous: 'En continu',
    loop: 'Boucle',
    video: 'Vidéo',
    musicPlayer: 'Lecteur audio',
    favorites: 'Favoris',
    eveningMix: 'Mix du soir',
    playEveningMix: 'Lancer le mix du soir',
    allSongs: 'Tous les titres',
    noFavoritesYet: 'Aucun favori enregistré.',
    starTip: 'Appuyez sur le cœur d’un titre pour créer votre playlist d’allumage.',
    sleepTimer: 'Minuteur',
    timerOff: 'Arrêt',
    nowPlaying: 'En cours',
    addFavorite: 'Ajouter aux favoris',
    removeFavorite: 'Retirer des favoris',
    beginnerSubtitle: 'Écoutez les incontournables de Hanoukka — avec lecture continue, favoris et minuteur.',
  },
  es: {
    audioDeckLabel: 'Reproductor de audio',
    playingAudio: 'Reproduciendo',
    readyToPlay: 'Listo para reproducir',
    play: 'Reproducir',
    pause: 'Pausa',
    continuous: 'Continuo',
    loop: 'Repetir',
    video: 'Video',
    musicPlayer: 'Reproductor',
    favorites: 'Favoritos',
    eveningMix: 'Mix de la noche',
    playEveningMix: 'Reproducir Mix',
    allSongs: 'Todas',
    noFavoritesYet: 'Aún no hay canciones favoritas.',
    starTip: 'Toca el corazón en cualquier canción para armar tu lista familiar.',
    sleepTimer: 'Temporizador',
    timerOff: 'No',
    nowPlaying: 'Ahora',
    addFavorite: 'Guardar en favoritos',
    removeFavorite: 'Quitar de favoritos',
    beginnerSubtitle: 'Escucha los clásicos de Jánuka — con reproducción continua, favoritos y temporizador.',
  },
  ru: {
    audioDeckLabel: 'Аудиоплеер',
    playingAudio: 'Играет музыка',
    readyToPlay: 'Готов к воспроизведению',
    play: 'Слушать',
    pause: 'Пауза',
    continuous: 'Подряд',
    loop: 'Повтор',
    video: 'Видео',
    musicPlayer: 'Плеер',
    favorites: 'Избранное',
    eveningMix: 'Вечерний микс',
    playEveningMix: 'Включить вечерний микс',
    allSongs: 'Все песни',
    noFavoritesYet: 'В избранном пока нет песен.',
    starTip: 'Нажмите на сердечко рядом с песней, чтобы собрать семейный плейлист.',
    sleepTimer: 'Таймер',
    timerOff: 'Выкл',
    nowPlaying: 'Сейчас',
    addFavorite: 'В избранное',
    removeFavorite: 'Убрать из избранного',
    beginnerSubtitle: 'Слушайте любимые ханукальные мелодии — с непрерывным воспроизведением, избранным и таймером сна.',
  },
};

const KBD_CLASS =
  'inline-flex items-center justify-center px-1.5 py-0.5 text-[11px] font-mono font-medium leading-none rounded border border-[#D6CEBE] bg-[#F9F6F0] text-[#1C1917] shadow-[0_1px_0_#D6CEBE]';

const WAVEFORM_BARS = [28, 52, 74, 42, 88, 60, 96, 48, 72, 36, 84, 58, 66, 40, 78, 50];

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

function formatAudioSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

function getAvailableWidgetModes(
  track: DanceChanukahTrack,
  hasLocal: boolean
): DanceWidgetMode[] {
  const modes: DanceWidgetMode[] = [];
  if (hasLocal) modes.push('local');
  modes.push('full');
  if (track.localMp3Url) modes.push('hosted');
  if (track.spotifyEmbedUrl) modes.push('spotify');
  if (track.appleEmbedUrl) modes.push('apple');
  return modes;
}

const WIDGET_MODE_LABELS: Record<DanceWidgetMode, string> = {
  local: 'My MP3',
  hosted: 'Built-In MP3',
  full: 'Music Player',
  spotify: 'Spotify',
  apple: 'Apple',
};

function getAvailableStageModes(track: YouTubeChanukahTrack): StageWidgetMode[] {
  const modes: StageWidgetMode[] = ['audio', 'video'];
  if (track.localMp3Url) modes.push('mp3');
  if (track.spotifyEmbedUrl) modes.push('spotify');
  if (track.appleEmbedUrl) modes.push('apple');
  if (track.wavJingleId) modes.push('wav');
  if (track.directMediaUrl) modes.push('media');
  return modes;
}

const STAGE_MODE_LABELS: Record<StageWidgetMode, string> = {
  mp3: 'Built-In MP3',
  audio: 'Music Player',
  video: 'Video',
  spotify: 'Spotify',
  apple: 'Apple Music',
  wav: 'Offline Jingle',
  media: 'Direct Player',
};

function getInitialStageMode(_track: YouTubeChanukahTrack): StageWidgetMode {
  return 'audio';
}

function triggerM3uPlaylistDownload(): void {
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const lines: string[] = ['#EXTM3U', '#PLAYLIST:Chanukah Complete Music & Concert Archive'];

  for (const dl of HOSTED_DIRECT_DOWNLOADS) {
    const resolvedUrl = dl.audioUrl.startsWith('http') ? dl.audioUrl : `${origin}${dl.audioUrl}`;
    lines.push(`#EXTINF:-1,${dl.artist} - ${dl.title}`);
    lines.push(resolvedUrl);
  }

  for (const tr of YOUTUBE_CHANUKAH_TRACKS) {
    lines.push(`#EXTINF:-1,${tr.artist} - ${tr.title}`);
    lines.push(`https://music.youtube.com/watch?v=${tr.videoId}`);
  }

  const blob = new Blob([lines.join('\n')], { type: 'audio/x-mpegurl;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Chanukah-Music-Catalog.m3u';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

/* ============================================================================
 * Compact Native Audio Bar (reused inside Stage MP3/WAV mode & Downloads Deck)
 * ========================================================================== */
interface NativeAudioBarProps {
  src: string;
  title: string;
  subtitle: string;
  durationHint?: string;
  isActive: boolean;
  onActivate: () => void;
  downloadHref?: string;
  downloadFilename?: string;
  onDownloadClick?: () => void;
  downloadLabel?: string;
  onClearLocal?: () => void;
  onFallbackStream?: () => void;
  fallbackLabel?: string;
  loop?: boolean;
  autoPlay?: boolean;
  onEnded?: () => void;
}

function NativeAudioBar({
  src,
  title,
  subtitle,
  durationHint,
  isActive,
  onActivate,
  downloadHref,
  downloadFilename,
  onDownloadClick,
  downloadLabel = 'Download',
  onClearLocal,
  onFallbackStream,
  fallbackLabel = 'Use Music Player',
  loop = false,
  autoPlay = false,
  onEnded,
}: NativeAudioBarProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const onActivateRef = useRef(onActivate);
  onActivateRef.current = onActivate;
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [streamError, setStreamError] = useState(false);

  const needsAnonymousCors =
    src.startsWith('https://drive.usercontent.google.com') ||
    src.startsWith('https://drive.google.com');

  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setStreamError(false);
  }, [src]);

  useEffect(() => {
    if (!autoPlay) return;
    const audio = audioRef.current;
    if (!audio) return;
    onActivateRef.current();
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setIsPlaying(false);
      });
    }
  }, [src, autoPlay]);

  useEffect(() => {
    if (!isActive && audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  }, [isActive]);

  const handleToggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      onActivate();
      if (streamError || audio.error) {
        setStreamError(false);
        audio.load();
      }
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          setIsPlaying(false);
          setStreamError(true);
        });
      }
    } else {
      audio.pause();
    }
  };

  return (
    <div className="rounded-xl border border-[#E2DBD0] bg-[#F9F6F0] p-3.5 sm:p-4 space-y-3">
      <audio
        key={src}
        ref={audioRef}
        src={src}
        crossOrigin={needsAnonymousCors ? 'anonymous' : undefined}
        loop={loop}
        preload="metadata"
        onPlay={() => {
          setStreamError(false);
          setIsPlaying(true);
        }}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => {
          setStreamError(false);
          setDuration(e.currentTarget.duration);
        }}
        onError={() => {
          setIsPlaying(false);
          setStreamError(true);
        }}
        onEnded={() => {
          setIsPlaying(false);
          if (!loop && onEnded) {
            onEnded();
          }
        }}
        className="hidden"
      />

      <div className="flex items-center justify-between gap-2">
        <div className="flex items-end gap-1 h-4" aria-hidden="true">
          {WAVEFORM_BARS.slice(0, 10).map((pct, i) => (
            <span
              key={i}
              className={`w-1 rounded-full transition-all duration-300 ${
                isPlaying ? 'bg-[#B86F14]' : 'bg-[#C8BFA8]'
              }`}
              style={{
                height: `${isPlaying ? Math.max(30, pct) : Math.max(22, Math.round(pct * 0.55))}%`,
              }}
            />
          ))}
        </div>
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-[11px] font-medium text-[#1D3B6E] truncate">
            {isPlaying ? 'Playing in-site' : subtitle}
          </span>
          {onClearLocal && (
            <button
              type="button"
              onClick={onClearLocal}
              aria-label="Remove uploaded audio"
              className="p-0.5 text-[#57534E] hover:text-[#1C1917] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={handleToggle}
          aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
          className="w-11 h-11 rounded-full bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] flex items-center justify-center shrink-0 cursor-pointer transition-colors touch-manipulation"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ms-0.5" />}
        </button>

        <div className="flex-1 min-w-0">
          <input
            type="range"
            min={0}
            max={Math.max(1, Math.floor(duration))}
            value={Math.floor(currentTime)}
            onChange={(e) => {
              const next = Number(e.target.value);
              if (audioRef.current) {
                audioRef.current.currentTime = next;
              }
              setCurrentTime(next);
            }}
            aria-label={`Seek ${title}`}
            className="w-full h-1.5 bg-[#E2DBD0] rounded-lg appearance-none cursor-pointer accent-[#1D3B6E]"
          />
          <div className="flex justify-between text-[11px] text-[#57534E] tabular-nums mt-1">
            <span>{formatAudioSeconds(currentTime)}</span>
            <span>{duration > 0 ? formatAudioSeconds(duration) : durationHint ?? '0:00'}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            if (audioRef.current) {
              audioRef.current.muted = !isMuted;
            }
            setIsMuted((prev) => !prev);
          }}
          aria-label={isMuted ? 'Unmute' : 'Mute'}
          className="p-2 text-[#57534E] hover:text-[#1C1917] cursor-pointer"
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>

        {downloadHref && (
          <a
            href={downloadHref}
            download={downloadFilename ?? 'chanukah-track.mp3'}
            target={downloadHref.startsWith('http') ? '_blank' : undefined}
            rel={downloadHref.startsWith('http') ? 'noopener noreferrer' : undefined}
            className="inline-flex items-center gap-1.5 px-3 min-h-[38px] text-xs font-medium rounded-lg border border-[#1D3B6E]/25 bg-white text-[#1D3B6E] hover:bg-[#1D3B6E] hover:text-[#F9F6F0] transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{downloadLabel}</span>
          </a>
        )}

        {!downloadHref && onDownloadClick && (
          <button
            type="button"
            onClick={onDownloadClick}
            className="inline-flex items-center gap-1.5 px-3 min-h-[38px] text-xs font-medium rounded-lg border border-[#1D3B6E]/25 bg-white text-[#1D3B6E] hover:bg-[#1D3B6E] hover:text-[#F9F6F0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{downloadLabel}</span>
          </button>
        )}
      </div>

      {streamError && (
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E2DBD0] text-xs text-[#57534E]">
          <span>
            Direct stream couldn’t start in this browser—download the MP3 or play via the Music
            Player.
          </span>
          {onFallbackStream && (
            <button
              type="button"
              onClick={onFallbackStream}
              className="inline-flex items-center gap-1 font-medium text-[#1D3B6E] hover:underline cursor-pointer whitespace-nowrap"
            >
              <Headphones className="w-3.5 h-3.5" />
              <span>{fallbackLabel}</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * Dance Track Multi-Mode Widget Card (2x2 Grid)
 * ========================================================================== */
interface DanceTrackWidgetCardProps {
  track: DanceChanukahTrack;
  isActiveWidget: boolean;
  onActivateWidget: (trackId: string) => void;
  onStopWidget: (trackId: string) => void;
  localFile: LocalAudioFile | null;
  onUploadLocal: (trackId: string, file: File | null) => void;
  onClearLocal: (trackId: string) => void;
  ytOriginParam: string;
}

function DanceTrackWidgetCard({
  track,
  isActiveWidget,
  onActivateWidget,
  onStopWidget,
  localFile,
  onUploadLocal,
  onClearLocal,
  ytOriginParam,
}: DanceTrackWidgetCardProps) {
  const [mode, setMode] = useState<DanceWidgetMode>(() =>
    localFile ? 'local' : track.defaultMode
  );
  const [showVideo, setShowVideo] = useState(false);
  const [ytPlaying, setYtPlaying] = useState(false);
  const [ytMuted, setYtMuted] = useState(false);
  const [ytCurrentTime, setYtCurrentTime] = useState(0);
  const [ytDuration, setYtDuration] = useState(0);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const danceYtRef = useRef<HTMLIFrameElement | null>(null);

  const availableModes = getAvailableWidgetModes(track, Boolean(localFile));
  const effectiveMode: DanceWidgetMode = availableModes.includes(mode)
    ? mode
    : localFile
      ? 'local'
      : track.defaultMode;
  const isNativeAudioMode = effectiveMode === 'hosted' || effectiveMode === 'local';

  useEffect(() => {
    if (localFile) {
      setMode('local');
    }
  }, [localFile]);

  useEffect(() => {
    if (!isActiveWidget || effectiveMode !== 'full') {
      setShowVideo(false);
      setYtPlaying(false);
      setYtMuted(false);
      setYtCurrentTime(0);
      setYtDuration(0);
    }
  }, [effectiveMode, isActiveWidget]);

  useEffect(() => {
    if (!isActiveWidget || effectiveMode !== 'full') return;
    const onMessage = (event: MessageEvent) => {
      if (
        event.origin !== 'https://www.youtube-nocookie.com' &&
        event.origin !== 'https://www.youtube.com'
      ) {
        return;
      }
      if (event.source !== danceYtRef.current?.contentWindow) return;
      if (typeof event.data !== 'string') return;
      try {
        const data = JSON.parse(event.data) as {
          event?: string;
          info?: {
            playerState?: number;
            muted?: boolean;
            currentTime?: number;
            duration?: number;
          };
        };
        if ((data.event === 'infoDelivery' || data.event === 'initialDelivery') && data.info) {
          if (typeof data.info.playerState === 'number') {
            setYtPlaying(data.info.playerState === 1 || data.info.playerState === 3);
          }
          if (typeof data.info.muted === 'boolean') {
            setYtMuted(data.info.muted);
          }
          if (typeof data.info.currentTime === 'number' && Number.isFinite(data.info.currentTime)) {
            setYtCurrentTime(data.info.currentTime);
          }
          if (typeof data.info.duration === 'number' && data.info.duration > 0) {
            setYtDuration(data.info.duration);
          }
        }
      } catch {
        // Ignore non-JSON postMessages
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [effectiveMode, isActiveWidget]);

  const sendDanceYtCommand = useCallback(
    (func: 'playVideo' | 'pauseVideo' | 'mute' | 'unMute' | 'seekTo', args: unknown = '') => {
      const win = danceYtRef.current?.contentWindow;
      if (!win) return;
      win.postMessage(
        JSON.stringify({ event: 'command', func, args }),
        'https://www.youtube-nocookie.com'
      );
    },
    []
  );

  const nativeAudioSrc =
    effectiveMode === 'local' && localFile ? localFile.url : track.localMp3Url;
  const ytMusicUrl = `https://music.youtube.com/watch?v=${track.youtubeId}`;

  return (
    <article
      className={`bg-white rounded-2xl border transition-shadow overflow-hidden flex flex-col ${
        isActiveWidget
          ? 'border-[#1D3B6E] shadow-md'
          : 'border-[#E2DBD0] hover:border-[#C8BFA8]'
      }`}
    >
      <div className="p-4 sm:p-5 bg-[#111D36] text-[#F9F6F0] flex items-center gap-3.5 sm:gap-4">
        {track.coverArtUrl ? (
          <img
            src={track.coverArtUrl}
            alt={`${track.title} cover`}
            className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-xl object-cover border border-white/15 shrink-0 bg-[#1B2B4E]"
          />
        ) : (
          <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-xl bg-[#1D3B6E] border border-white/15 shrink-0 flex flex-col items-center justify-center text-[#FDE68A]">
            <Music2 className="w-6 h-6" strokeWidth={1.6} />
            <span className="text-[10px] font-medium mt-0.5 tracking-wider">{track.number}</span>
          </div>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2 text-[11px] text-[#CBD5E1]">
            <span className="font-medium tracking-wider uppercase">
              Widget {track.number} · Dance Mix
            </span>
            {track.localMp3Url && (
              <span className="text-[#FDE68A] font-medium">Hosted Locally</span>
            )}
          </div>
          <h3 className="text-base sm:text-lg font-serif font-medium text-white leading-snug truncate mt-0.5">
            {track.title}
          </h3>
          <p className="text-xs text-[#CBD5E1] truncate mt-0.5">{track.artist}</p>
          <p className="font-hebrew text-xs text-[#FDE68A] mt-0.5 truncate">{track.hebrewTitle}</p>
        </div>
      </div>

      <div className="px-4 py-2.5 border-b border-[#EFEAE0] bg-[#F9F6F0]/75 flex flex-wrap items-center justify-between gap-2">
        <div
          className="flex flex-wrap items-center gap-1"
          role="group"
          aria-label={`Widget player mode for ${track.title}`}
        >
          {availableModes.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMode(m);
                if (m === 'spotify' || m === 'apple') {
                  onActivateWidget(track.id);
                }
              }}
              className={`px-2 py-1 text-[11px] font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                effectiveMode === m
                  ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                  : 'bg-white text-[#57534E] border border-[#E2DBD0] hover:text-[#1C1917]'
              }`}
            >
              {WIDGET_MODE_LABELS[m]}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*"
            onChange={(e) => {
              onUploadLocal(track.id, e.target.files?.[0] ?? null);
              e.target.value = '';
            }}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            title="Load your own MP3 into this widget"
            className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded-md border border-[#D6CEBE] bg-white text-[#57534E] hover:text-[#1C1917] hover:bg-[#EFEAE0]/60 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Upload className="w-3 h-3 text-[#1D3B6E]" />
            <span>MP3</span>
          </button>
          {track.localMp3Url && (
            <a
              href={track.localMp3Url}
              download={track.localMp3Filename ?? 'chanukah-dance-track.mp3'}
              title="Download MP3"
              className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded-md border border-[#D6CEBE] bg-white text-[#1D3B6E] hover:bg-[#EFEAE0]/60 transition-colors whitespace-nowrap"
            >
              <Download className="w-3 h-3" />
              <span>Save</span>
            </a>
          )}
        </div>
      </div>

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5">
        {isNativeAudioMode && nativeAudioSrc && (
          <NativeAudioBar
            src={nativeAudioSrc}
            title={track.title}
            subtitle={
              effectiveMode === 'local' && localFile ? localFile.name : 'Ready to play in-site'
            }
            durationHint={track.durationHint}
            isActive={isActiveWidget}
            onActivate={() => onActivateWidget(track.id)}
            onClearLocal={effectiveMode === 'local' ? () => onClearLocal(track.id) : undefined}
          />
        )}

        {effectiveMode === 'full' && (
          <>
            {!isActiveWidget ? (
              <div className="rounded-xl border border-[#E2DBD0] bg-[#F9F6F0] p-4 flex items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => {
                    setYtPlaying(true);
                    onActivateWidget(track.id);
                  }}
                  aria-label={`Play ${track.title} audio`}
                  className="w-12 h-12 rounded-full bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] flex items-center justify-center shrink-0 cursor-pointer transition-colors shadow-xs touch-manipulation"
                >
                  <Play className="w-5 h-5 ms-0.5 fill-current" />
                </button>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-medium text-[#1C1917] truncate">
                      Play Audio Track
                    </p>
                    <a
                      href={ytMusicUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#1D3B6E] hover:underline whitespace-nowrap shrink-0"
                    >
                      <span>YouTube Music</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <p className="text-xs text-[#57534E] mt-0.5">
                    Audio-only player inside this widget (optional video toggle)
                  </p>
                  <div className="flex items-end gap-1 h-3.5 mt-2" aria-hidden="true">
                    {WAVEFORM_BARS.map((pct, i) => (
                      <span
                        key={i}
                        className="w-1 rounded-full bg-[#C8BFA8]"
                        style={{ height: `${Math.max(24, Math.round(pct * 0.6))}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-2.5">
                <div
                  className={
                    showVideo
                      ? 'relative w-full aspect-video rounded-xl overflow-hidden bg-[#0F1A2E] border border-[#E2DBD0]'
                      : 'relative rounded-xl overflow-hidden border border-[#E2DBD0] bg-[#F9F6F0] p-3.5 space-y-3'
                  }
                >
                  {/* Persistent YouTube Audio Engine (expands seamlessly when Video is toggled) */}
                  <iframe
                    ref={danceYtRef}
                    key={`${track.id}-full-active`}
                    src={`https://www.youtube-nocookie.com/embed/${track.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1&enablejsapi=1${ytOriginParam}`}
                    title={`${track.title} — ${track.artist}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                    aria-hidden={!showVideo}
                    tabIndex={showVideo ? 0 : -1}
                    onLoad={() => {
                      const win = danceYtRef.current?.contentWindow;
                      if (!win) return;
                      win.postMessage(
                        JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }),
                        'https://www.youtube-nocookie.com'
                      );
                      win.postMessage(
                        JSON.stringify({
                          event: 'command',
                          func: 'addEventListener',
                          args: ['onStateChange'],
                        }),
                        'https://www.youtube-nocookie.com'
                      );
                    }}
                    className={
                      showVideo
                        ? 'absolute inset-0 w-full h-full border-0'
                        : 'absolute bottom-0 right-0 w-[200px] h-[200px] opacity-[0.001] pointer-events-none border-0'
                    }
                  />

                  {!showVideo && (
                    <div className="relative z-10 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-end gap-1 h-4" aria-hidden="true">
                          {WAVEFORM_BARS.slice(0, 10).map((pct, i) => (
                            <span
                              key={i}
                              className={`w-1 rounded-full transition-all duration-300 ${
                                ytPlaying ? 'bg-[#B86F14]' : 'bg-[#C8BFA8]'
                              }`}
                              style={{
                                height: `${ytPlaying ? Math.max(30, pct) : Math.max(22, Math.round(pct * 0.55))}%`,
                              }}
                            />
                          ))}
                        </div>
                        <span className="text-[11px] font-medium text-[#1D3B6E]">
                          {ytPlaying ? 'Playing audio' : 'Paused'}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            if (ytPlaying) {
                              sendDanceYtCommand('pauseVideo');
                              setYtPlaying(false);
                            } else {
                              sendDanceYtCommand('playVideo');
                              setYtPlaying(true);
                            }
                          }}
                          aria-label={ytPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
                          className="w-11 h-11 rounded-full bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] flex items-center justify-center shrink-0 cursor-pointer transition-colors touch-manipulation"
                        >
                          {ytPlaying ? (
                            <Pause className="w-4 h-4" />
                          ) : (
                            <Play className="w-4 h-4 ms-0.5" />
                          )}
                        </button>

                        <div className="flex-1 min-w-0">
                          <input
                            type="range"
                            min={0}
                            max={Math.max(1, Math.floor(ytDuration))}
                            value={Math.min(Math.floor(ytCurrentTime), Math.max(1, Math.floor(ytDuration)))}
                            disabled={ytDuration <= 0}
                            onChange={(e) => {
                              const next = Number(e.target.value);
                              setYtCurrentTime(next);
                              sendDanceYtCommand('seekTo', [next, true]);
                            }}
                            aria-label={`Seek ${track.title}`}
                            className="w-full h-1.5 bg-[#E2DBD0] rounded-lg appearance-none cursor-pointer accent-[#1D3B6E] disabled:opacity-50"
                          />
                          <div className="flex justify-between text-[11px] text-[#57534E] tabular-nums mt-1">
                            <span>{formatAudioSeconds(ytCurrentTime)}</span>
                            <span>
                              {ytDuration > 0
                                ? formatAudioSeconds(ytDuration)
                                : track.durationHint ?? '--:--'}
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            if (ytMuted) {
                              sendDanceYtCommand('unMute');
                              setYtMuted(false);
                            } else {
                              sendDanceYtCommand('mute');
                              setYtMuted(true);
                            }
                          }}
                          aria-label={ytMuted ? 'Unmute' : 'Mute'}
                          className="p-2 text-[#57534E] hover:text-[#1C1917] cursor-pointer"
                        >
                          {ytMuted ? (
                            <VolumeX className="w-4 h-4" />
                          ) : (
                            <Volume2 className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#57534E]">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setShowVideo((prev) => !prev)}
                      className="inline-flex items-center gap-1 font-medium text-[#1D3B6E] hover:underline cursor-pointer"
                    >
                      {showVideo ? (
                        <>
                          <Headphones className="w-3 h-3" />
                          <span>Audio View</span>
                        </>
                      ) : (
                        <>
                          <Video className="w-3 h-3" />
                          <span>Show Video</span>
                        </>
                      )}
                    </button>
                    <a
                      href={ytMusicUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#57534E] hover:text-[#1D3B6E]"
                    >
                      <span>YouTube Music</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => onStopWidget(track.id)}
                    className="inline-flex items-center gap-1 text-[#57534E] hover:text-[#1C1917] cursor-pointer font-medium"
                  >
                    <Square className="w-3 h-3 fill-current" />
                    Stop
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {effectiveMode === 'spotify' && track.spotifyEmbedUrl && (
          <div className="rounded-xl overflow-hidden bg-[#121212]">
            <iframe
              key={`${track.id}-spotify`}
              src={track.spotifyEmbedUrl}
              title={`Spotify widget: ${track.title}`}
              width="100%"
              height="152"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="w-full h-[152px] border-0 block"
            />
          </div>
        )}

        {effectiveMode === 'apple' && track.appleEmbedUrl && (
          <div className="rounded-xl overflow-hidden border border-[#E2DBD0] bg-[#F9F6F0]">
            <iframe
              key={`${track.id}-apple`}
              src={track.appleEmbedUrl}
              title={`Apple Music widget: ${track.title}`}
              allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write"
              frameBorder="0"
              height="175"
              sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"
              className="w-full h-[175px] border-0 block"
            />
          </div>
        )}

        <p className="text-xs text-[#57534E] leading-relaxed">{track.description}</p>
      </div>
    </article>
  );
}

/* ============================================================================
 * Direct Download & Offline WAV Studio Card
 * ========================================================================== */
function HostedDownloadCard({
  item,
  isActive,
  onActivate,
}: {
  item: DirectDownloadItem;
  isActive: boolean;
  onActivate: () => void;
}) {
  return (
    <article className="bg-white rounded-2xl border border-[#E2DBD0] p-5 flex flex-col justify-between gap-4">
      <div>
        <p className="text-[11px] font-medium tracking-wider uppercase text-[#57534E]">
          {item.sourceLabel} · {item.formatLabel} · {item.sizeHint}
        </p>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mt-1">
          <h4 className="text-lg font-serif font-medium text-[#1C1917]">{item.title}</h4>
          <span className="font-hebrew text-sm text-[#B86F14]">{item.hebrewTitle}</span>
        </div>
        <p className="text-xs text-[#57534E] mt-0.5">{item.artist}</p>
        <p className="text-xs text-[#44403C] leading-relaxed mt-2">{item.description}</p>
      </div>

      {item.isVideo ? (
        <div className="space-y-2.5">
          <video
            controls
            preload="metadata"
            src={item.audioUrl}
            onPlay={onActivate}
            className="w-full rounded-xl bg-[#0F1A2E] max-h-[210px] border border-[#E2DBD0]"
          />
          <div className="flex justify-end">
            <a
              href={item.audioUrl}
              download={item.filename}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 min-h-[40px] text-xs font-medium rounded-lg bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download MP4</span>
            </a>
          </div>
        </div>
      ) : (
        <NativeAudioBar
          src={item.audioUrl}
          title={item.title}
          subtitle={
            item.audioUrl.startsWith('http')
              ? 'Direct MP3 · Stream & Save'
              : 'Built-in local MP3 · Instant download'
          }
          isActive={isActive}
          onActivate={onActivate}
          downloadHref={item.audioUrl}
          downloadFilename={item.filename}
          downloadLabel="Download MP3"
        />
      )}
    </article>
  );
}

function WavJingleCard({
  track,
  isActive,
  onActivate,
}: {
  track: ChanukahWavTrack;
  isActive: boolean;
  onActivate: () => void;
}) {
  const [wavUrl, setWavUrl] = useState<string>('');

  const ensureWavUrl = useCallback(() => {
    if (wavUrl) return wavUrl;
    const generated = getChanukahWavObjectUrl(track.id);
    setWavUrl(generated);
    return generated;
  }, [track.id, wavUrl]);

  useEffect(() => {
    // Generate lightweight client-side WAV URL on mount so playback is 1-tap
    const generated = getChanukahWavObjectUrl(track.id);
    setWavUrl(generated);
  }, [track.id]);

  return (
    <article className="bg-white rounded-2xl border border-[#E2DBD0] p-4 sm:p-5 flex flex-col justify-between gap-3.5">
      <div>
        <p className="text-[11px] font-medium tracking-wider uppercase text-[#57534E]">
          {track.sourceCollection} · 16-bit WAV
        </p>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mt-1">
          <h4 className="text-base sm:text-lg font-serif font-medium text-[#1C1917]">
            {track.title}
          </h4>
          <span className="font-hebrew text-sm text-[#B86F14]">{track.hebrewTitle}</span>
        </div>
        <p className="text-xs text-[#44403C] leading-relaxed mt-1.5">{track.description}</p>
      </div>

      {wavUrl && (
        <NativeAudioBar
          src={wavUrl}
          title={track.title}
          subtitle="Offline jingle · Ready"
          isActive={isActive}
          onActivate={() => {
            ensureWavUrl();
            onActivate();
          }}
          onDownloadClick={() => triggerChanukahWavDownload(track.id)}
          downloadLabel="Save WAV"
        />
      )}
    </article>
  );
}

/* ============================================================================
 * Main ChabadMusicPlayer Section
 * ========================================================================== */
export function ChabadMusicPlayer({
  isActiveSection = false,
  shortcutsDisabled = false,
  requestedSub,
  requestedTrackId,
  experienceMode = 'advanced',
  onSwitchToAdvanced,
  onMiniPlayerStateChange,
  miniPlayerControllerRef,
}: ChabadMusicPlayerProps) {
  const { t, lang } = useLanguage();
  const ui = MUSIC_UI_COPY[lang] ?? MUSIC_UI_COPY.en;
  const isBeginner = experienceMode === 'beginner';

  const beginnerTracks = useMemo(
    () =>
      BEGINNER_ESSENTIAL_TRACK_IDS.map((id) =>
        YOUTUBE_CHANUKAH_TRACKS.find((tr) => tr.id === id)
      ).filter((tr): tr is YouTubeChanukahTrack => Boolean(tr)),
    []
  );

  const [musicSource, setMusicSource] = useState<MusicSourceTab>(() => {
    if (
      requestedSub === 'youtube' ||
      requestedSub === 'soundcloud' ||
      requestedSub === 'dance' ||
      requestedSub === 'downloads'
    ) {
      return requestedSub;
    }
    return 'youtube';
  });

  // Active audio/widget coordination
  const [activeAudioId, setActiveAudioId] = useState<string | null>(null);
  const [localFilesByTrack, setLocalFilesByTrack] = useState<Record<string, LocalAudioFile>>({});
  const localUrlsRef = useRef<string[]>([]);

  // Main Widget Stage state
  const [ytStyleFilter, setYtStyleFilter] = useState<YouTubeStyleFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => readStoredFavorites());
  const [showFavoritesOnly, setShowFavoritesOnly] = useState<boolean>(false);
  const [sleepRemainingSec, setSleepRemainingSec] = useState<number | null>(null);
  const [hasStartedPlayback, setHasStartedPlayback] = useState<boolean>(false);
  const [selectedYtTrack, setSelectedYtTrack] = useState<YouTubeChanukahTrack>(
    () => beginnerTracks[0] ?? YOUTUBE_CHANUKAH_TRACKS[0]
  );
  const [stageMode, setStageMode] = useState<StageWidgetMode>(() =>
    getInitialStageMode(beginnerTracks[0] ?? YOUTUBE_CHANUKAH_TRACKS[0])
  );
  const [ytIsPlaying, setYtIsPlaying] = useState<boolean>(false);
  const [ytIsMuted, setYtIsMuted] = useState<boolean>(false);
  const [ytCurrentTime, setYtCurrentTime] = useState<number>(0);
  const [ytDuration, setYtDuration] = useState<number>(0);
  const [ytReady, setYtReady] = useState<boolean>(false);
  const [autoPlayOnSelect, setAutoPlayOnSelect] = useState<boolean>(false);
  const [playbackFlow, setPlaybackFlow] = useState<PlaybackFlowMode>(() =>
    readStoredPlaybackFlow()
  );
  const [failedArtVideoId, setFailedArtVideoId] = useState<string | null>(null);
  const [shortcutFeedback, setShortcutFeedback] = useState<string>('');
  const [stageWavUrl, setStageWavUrl] = useState<string>('');

  const sectionRef = useRef<HTMLElement | null>(null);
  const ytIframeRef = useRef<HTMLIFrameElement | null>(null);
  const pendingPlayRef = useRef<boolean>(false);
  const lastYtPlayerStateRef = useRef<number | null>(null);
  const playbackFlowRef = useRef<PlaybackFlowMode>(playbackFlow);
  playbackFlowRef.current = playbackFlow;
  const handleSelectYtOffsetRef = useRef<(delta: number, autoPlay?: boolean) => YouTubeChanukahTrack>(
    () => YOUTUBE_CHANUKAH_TRACKS[0]
  );
  const feedbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PLAYBACK_FLOW, playbackFlow);
    } catch {
      // Ignore storage access restrictions
    }
  }, [playbackFlow]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FAVORITE_TRACKS, JSON.stringify(favoriteIds));
    } catch {
      // Ignore storage access restrictions
    }
  }, [favoriteIds]);

  const toggleFavoriteTrack = useCallback((trackId: string) => {
    setFavoriteIds((prev) =>
      prev.includes(trackId) ? prev.filter((id) => id !== trackId) : [...prev, trackId]
    );
  }, []);

  useEffect(() => {
    if (
      requestedSub === 'dance' ||
      requestedSub === 'youtube' ||
      requestedSub === 'soundcloud' ||
      requestedSub === 'downloads'
    ) {
      setMusicSource(requestedSub);
    }
  }, [requestedSub]);

  // Keep stage WAV objectURL ready whenever a track with a wavJingleId is selected
  useEffect(() => {
    if (selectedYtTrack.wavJingleId) {
      setStageWavUrl(getChanukahWavObjectUrl(selectedYtTrack.wavJingleId));
    } else {
      setStageWavUrl('');
    }
  }, [selectedYtTrack]);

  // Sync externally requested track (e.g., from Interactive Menorah or TOC)
  useEffect(() => {
    if (!requestedTrackId) return;
    const danceMatch = COLLIVE_DANCE_TRACKS.find((tr) => tr.id === requestedTrackId);
    if (danceMatch) {
      setActiveAudioId(danceMatch.id);
      setMusicSource('dance');
      return;
    }

    const mappedYtId =
      requestedTrackId === 'haneirot-halalu'
        ? 'yt-haneiros-chabad'
        : requestedTrackId === 'maoz-tzur'
          ? 'yt-maoz-tzur-hasidic'
          : requestedTrackId;
    const ytMatch = YOUTUBE_CHANUKAH_TRACKS.find((tr) => tr.id === mappedYtId);
    if (ytMatch) {
      setYtStyleFilter('all');
      setSearchQuery('');
      setSelectedYtTrack(ytMatch);
      setStageMode(getInitialStageMode(ytMatch));
      setYtIsPlaying(false);
      setYtCurrentTime(0);
      setYtDuration(0);
      setYtReady(false);
      pendingPlayRef.current = false;
      setMusicSource('youtube');
    }
  }, [requestedTrackId]);

  useEffect(() => {
    return () => {
      for (const url of localUrlsRef.current) {
        URL.revokeObjectURL(url);
      }
      if (feedbackTimerRef.current !== null) {
        window.clearTimeout(feedbackTimerRef.current);
      }
    };
  }, []);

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

  const handleUploadLocalForTrack = useCallback((trackId: string, file: File | null) => {
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    localUrlsRef.current.push(objectUrl);
    setLocalFilesByTrack((prev) => ({
      ...prev,
      [trackId]: { name: file.name, url: objectUrl },
    }));
  }, []);

  const handleClearLocalForTrack = useCallback((trackId: string) => {
    setLocalFilesByTrack((prev) => {
      const next = { ...prev };
      delete next[trackId];
      return next;
    });
  }, []);

  const filteredYtTracks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return YOUTUBE_CHANUKAH_TRACKS.filter((tr) => {
      const matchesFilter = ytStyleFilter === 'all' || tr.styleTag === ytStyleFilter;
      if (!matchesFilter) return false;
      if (!q) return true;
      return (
        tr.title.toLowerCase().includes(q) ||
        tr.artist.toLowerCase().includes(q) ||
        tr.category.toLowerCase().includes(q) ||
        (tr.sourceLabel ?? '').toLowerCase().includes(q) ||
        (tr.hebrewTitle ?? '').includes(q) ||
        tr.description.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, ytStyleFilter]);

  const filterCounts = useMemo(() => {
    const counts: Record<YouTubeStyleFilter, number> = {
      all: YOUTUBE_CHANUKAH_TRACKS.length,
      chabadinfo: 0,
      chabadorg: 0,
      concerts: 0,
      yeshivish: 0,
      chabad: 0,
      upmix: 0,
    };
    for (const tr of YOUTUBE_CHANUKAH_TRACKS) {
      counts[tr.styleTag] += 1;
    }
    return counts;
  }, []);

  const sendYoutubeCommand = useCallback(
    (func: 'playVideo' | 'pauseVideo' | 'mute' | 'unMute' | 'seekTo', args: unknown = '') => {
      const win = ytIframeRef.current?.contentWindow;
      if (!win) return;
      win.postMessage(
        JSON.stringify({ event: 'command', func, args }),
        'https://www.youtube-nocookie.com'
      );
    },
    []
  );

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (
        event.origin !== 'https://www.youtube-nocookie.com' &&
        event.origin !== 'https://www.youtube.com'
      ) {
        return;
      }
      if (event.source !== ytIframeRef.current?.contentWindow) return;
      if (typeof event.data !== 'string') return;
      try {
        const data = JSON.parse(event.data) as {
          event?: string;
          info?: {
            playerState?: number;
            muted?: boolean;
            currentTime?: number;
            duration?: number;
          };
        };
        if (data.event === 'onReady') {
          setYtReady(true);
          if (pendingPlayRef.current) {
            pendingPlayRef.current = false;
            sendYoutubeCommand('playVideo');
          }
          return;
        }
        if ((data.event === 'infoDelivery' || data.event === 'initialDelivery') && data.info) {
          setYtReady(true);
          if (pendingPlayRef.current && data.info.playerState !== 1 && data.info.playerState !== 3) {
            pendingPlayRef.current = false;
            sendYoutubeCommand('playVideo');
          }
          if (typeof data.info.playerState === 'number') {
            const state = data.info.playerState;
            const prevState = lastYtPlayerStateRef.current;
            lastYtPlayerStateRef.current = state;

            if (state === 0 && prevState !== 0) {
              if (playbackFlowRef.current === 'loop-track') {
                sendYoutubeCommand('seekTo', [0, true]);
                sendYoutubeCommand('playVideo');
                setYtCurrentTime(0);
                setYtIsPlaying(true);
              } else if (playbackFlowRef.current === 'continuous') {
                setYtIsPlaying(false);
                handleSelectYtOffsetRef.current(1, true);
              } else {
                setYtIsPlaying(false);
              }
            } else {
              setYtIsPlaying(state === 1 || state === 3);
            }
          }
          if (typeof data.info.muted === 'boolean') {
            setYtIsMuted(data.info.muted);
          }
          if (typeof data.info.currentTime === 'number' && Number.isFinite(data.info.currentTime)) {
            setYtCurrentTime(data.info.currentTime);
          }
          if (typeof data.info.duration === 'number' && data.info.duration > 0) {
            setYtDuration(data.info.duration);
          }
        }
      } catch {
        // Ignore non-JSON postMessages
      }
    };

    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [sendYoutubeCommand]);

  const availableStageModes = getAvailableStageModes(selectedYtTrack);
  const effectiveStageMode: StageWidgetMode = availableStageModes.includes(stageMode)
    ? stageMode
    : availableStageModes[0] ?? 'audio';
  const isYoutubeStageMode = effectiveStageMode === 'audio' || effectiveStageMode === 'video';

  const handleToggleYtPlay = useCallback(() => {
    if (!isYoutubeStageMode) return;
    if (ytIsPlaying) {
      pendingPlayRef.current = false;
      sendYoutubeCommand('pauseVideo');
      setYtIsPlaying(false);
      announceShortcut(`Paused · ${selectedYtTrack.title}`);
    } else {
      if (!ytReady) {
        pendingPlayRef.current = true;
      }
      sendYoutubeCommand('playVideo');
      setYtIsPlaying(true);
      announceShortcut(`Playing · ${selectedYtTrack.title}`);
    }
  }, [
    announceShortcut,
    isYoutubeStageMode,
    selectedYtTrack.title,
    sendYoutubeCommand,
    ytIsPlaying,
    ytReady,
  ]);

  const handleToggleYtMute = useCallback(() => {
    if (!isYoutubeStageMode) return;
    if (ytIsMuted) {
      sendYoutubeCommand('unMute');
      setYtIsMuted(false);
      announceShortcut('Unmuted');
    } else {
      sendYoutubeCommand('mute');
      setYtIsMuted(true);
      announceShortcut('Muted');
    }
  }, [announceShortcut, isYoutubeStageMode, sendYoutubeCommand, ytIsMuted]);

  const handleSelectYt = useCallback((track: YouTubeChanukahTrack, autoPlay = false) => {
    setSelectedYtTrack(track);
    setStageMode(getInitialStageMode(track));
    setActiveAudioId(null);
    setAutoPlayOnSelect(autoPlay);
    setYtIsPlaying(false);
    setYtIsMuted(false);
    setYtCurrentTime(0);
    setYtDuration(0);
    setYtReady(false);
    lastYtPlayerStateRef.current = null;
    pendingPlayRef.current = autoPlay;
    setMusicSource('youtube');
  }, []);

  const baseTracks = isBeginner ? beginnerTracks : filteredYtTracks;
  const favoriteTracks = useMemo(
    () => YOUTUBE_CHANUKAH_TRACKS.filter((tr) => favoriteIds.includes(tr.id)),
    [favoriteIds]
  );
  const displayedTracks = showFavoritesOnly ? favoriteTracks : baseTracks;
  const effectiveMusicSource: MusicSourceTab = isBeginner ? 'youtube' : musicSource;

  const handleSelectYtOffset = useCallback(
    (delta: number, autoPlay?: boolean) => {
      const list = displayedTracks.length > 0 ? displayedTracks : YOUTUBE_CHANUKAH_TRACKS;
      const idx = list.findIndex((tr) => tr.id === selectedYtTrack.id);
      const safeIdx = idx === -1 ? 0 : idx;
      const nextIdx = (safeIdx + delta + list.length) % list.length;
      const nextTrack = list[nextIdx];
      const shouldAutoPlay =
        typeof autoPlay === 'boolean'
          ? autoPlay
          : ytIsPlaying ||
            activeAudioId === `stage-${selectedYtTrack.id}` ||
            activeAudioId === `stage-wav-${selectedYtTrack.id}`;
      handleSelectYt(nextTrack, shouldAutoPlay);
      return nextTrack;
    },
    [activeAudioId, displayedTracks, handleSelectYt, selectedYtTrack.id, ytIsPlaying]
  );

  handleSelectYtOffsetRef.current = handleSelectYtOffset;

  const handleNativeTrackEnded = useCallback(() => {
    if (playbackFlowRef.current === 'continuous') {
      handleSelectYtOffset(1, true);
    }
  }, [handleSelectYtOffset]);

  const handlePlayEveningMix = useCallback(() => {
    if (favoriteTracks.length === 0) return;
    setShowFavoritesOnly(true);
    setPlaybackFlow('continuous');
    setHasStartedPlayback(true);
    handleSelectYt(favoriteTracks[0], true);
  }, [favoriteTracks, handleSelectYt]);

  // Mark playback as started once user hits play or auto-plays
  useEffect(() => {
    if (ytIsPlaying || activeAudioId) {
      setHasStartedPlayback(true);
    }
  }, [ytIsPlaying, activeAudioId]);

  // Sleep / Lighting Timer countdown (auto-pauses cleanly at 0:00)
  useEffect(() => {
    if (sleepRemainingSec === null) return;
    if (sleepRemainingSec <= 0) {
      pendingPlayRef.current = false;
      sendYoutubeCommand('pauseVideo');
      setYtIsPlaying(false);
      setActiveAudioId(null);
      setSleepRemainingSec(null);
      announceShortcut('Sleep timer ended · Playback paused');
      return;
    }
    const id = window.setInterval(() => {
      setSleepRemainingSec((prev) => (prev !== null ? Math.max(0, prev - 1) : null));
    }, 1000);
    return () => window.clearInterval(id);
  }, [sleepRemainingSec, sendYoutubeCommand, announceShortcut]);

  // Report live mini-player state & expose imperative controls to App shell
  useEffect(() => {
    onMiniPlayerStateChange?.({
      hasStarted: hasStartedPlayback,
      isPlaying: ytIsPlaying || Boolean(activeAudioId),
      trackTitle: selectedYtTrack.title,
      trackArtist: selectedYtTrack.artist,
      sleepRemainingSec,
    });
  }, [
    onMiniPlayerStateChange,
    hasStartedPlayback,
    ytIsPlaying,
    activeAudioId,
    selectedYtTrack.title,
    selectedYtTrack.artist,
    sleepRemainingSec,
  ]);

  useEffect(() => {
    if (!miniPlayerControllerRef) return;
    miniPlayerControllerRef.current = {
      togglePlay: () => {
        if (isYoutubeStageMode) {
          handleToggleYtPlay();
        } else {
          setAutoPlayOnSelect(true);
          pendingPlayRef.current = true;
          setStageMode('audio');
        }
      },
      next: () => {
        handleSelectYtOffset(1, true);
      },
      prev: () => {
        handleSelectYtOffset(-1, true);
      },
      stop: () => {
        pendingPlayRef.current = false;
        sendYoutubeCommand('pauseVideo');
        setYtIsPlaying(false);
        setActiveAudioId(null);
        setHasStartedPlayback(false);
        setSleepRemainingSec(null);
      },
    };
  }, [
    miniPlayerControllerRef,
    isYoutubeStageMode,
    handleToggleYtPlay,
    handleSelectYtOffset,
    sendYoutubeCommand,
  ]);

  // Keyboard shortcuts when main widget tab is active
  useEffect(() => {
    if (shortcutsDisabled || effectiveMusicSource !== 'youtube') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;

      const target = e.target as HTMLElement | null;
      if (isEditableElement(target)) return;

      const isFocusedInsidePlayer = Boolean(
        sectionRef.current && target && sectionRef.current.contains(target)
      );
      if (!isFocusedInsidePlayer && !isActiveSection) return;

      const key = e.key;
      const isSpace = e.code === 'Space' || key === ' ';

      if (isSpace || key === 'k' || key === 'K') {
        if (isSpace && isNativeSpaceControl(target)) return;
        if (!isYoutubeStageMode) return;
        e.preventDefault();
        handleToggleYtPlay();
        return;
      }

      if (!e.shiftKey && (key === 'ArrowLeft' || key === 'ArrowRight')) {
        if (target?.closest('[role="slider"]')) return;
        e.preventDefault();
        const isNext = key === 'ArrowRight';
        const nextYt = handleSelectYtOffset(isNext ? 1 : -1);
        announceShortcut(`${isNext ? 'Next' : 'Previous'} · ${nextYt.title}`);
        return;
      }

      if (!e.shiftKey && (key === 'm' || key === 'M')) {
        if (!isYoutubeStageMode) return;
        e.preventDefault();
        handleToggleYtMute();
        return;
      }

      if (!e.shiftKey && (key === 'l' || key === 'L')) {
        e.preventDefault();
        setPlaybackFlow((curr) => {
          const next: PlaybackFlowMode =
            curr === 'continuous' ? 'loop-track' : curr === 'loop-track' ? 'off' : 'continuous';
          announceShortcut(
            next === 'continuous'
              ? 'Continuous playback ON'
              : next === 'loop-track'
                ? 'Loop current song ON'
                : 'Auto-advance OFF'
          );
          return next;
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    announceShortcut,
    effectiveMusicSource,
    handleSelectYtOffset,
    handleToggleYtMute,
    handleToggleYtPlay,
    isActiveSection,
    isYoutubeStageMode,
    shortcutsDisabled,
  ]);

  const ytOriginParam =
    typeof window !== 'undefined' && window.location.origin
      ? `&origin=${encodeURIComponent(window.location.origin)}`
      : '';

  const activeWavMeta = selectedYtTrack.wavJingleId
    ? CHANUKAH_WAV_JINGLES.find((j) => j.id === selectedYtTrack.wavJingleId)
    : undefined;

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
              {isBeginner
                ? 'Listen to 10 essential Chanukah favorites right here—including downloadable Davidov Brothers & Yoni Z MP3s and classic melodies.'
                : `Stream ${YOUTUBE_CHANUKAH_TRACKS.length + COLLIVE_DANCE_TRACKS.length} curated Chanukah singles, concerts, Chabad.org classics, Chabadinfo releases, and COLlive highlights directly inside embedded widgets—with built-in MP3 and WAV direct downloads.`}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 w-full lg:w-auto">
            {!isBeginner && (
              /* Segmented Source Switcher */
              <div
                className="grid grid-cols-2 sm:inline-flex items-center p-1 bg-white rounded-xl border border-[#E2DBD0] w-full sm:w-auto gap-1"
                role="tablist"
                aria-label="Choose music widget view"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={musicSource === 'youtube'}
                  onClick={() => {
                    setActiveAudioId(null);
                    setMusicSource('youtube');
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 min-h-[44px] sm:min-h-0 py-2.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer touch-manipulation ${
                    musicSource === 'youtube'
                      ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  <Radio className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  <span>Music Widgets</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={musicSource === 'dance'}
                  onClick={() => {
                    setActiveAudioId(null);
                    setMusicSource('dance');
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 min-h-[44px] sm:min-h-0 py-2.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer touch-manipulation ${
                    musicSource === 'dance'
                      ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  <span className="sm:hidden">{t.music.tabDanceMobile}</span>
                  <span className="hidden sm:inline">{t.music.tabDance}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={musicSource === 'downloads'}
                  onClick={() => {
                    setActiveAudioId(null);
                    setMusicSource('downloads');
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 min-h-[44px] sm:min-h-0 py-2.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer touch-manipulation ${
                    musicSource === 'downloads'
                      ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  <span>Direct Downloads</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={musicSource === 'soundcloud'}
                  onClick={() => {
                    setActiveAudioId(null);
                    setMusicSource('soundcloud');
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 min-h-[44px] sm:min-h-0 py-2.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer touch-manipulation ${
                    musicSource === 'soundcloud'
                      ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  <ListMusic className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  <span className="sm:hidden">{t.music.tabSoundcloudMobile}</span>
                  <span className="hidden sm:inline">{t.music.tabSoundcloud}</span>
                </button>
              </div>
            )}

            <div className="flex justify-start sm:justify-end">
              <ShareModuleButton
                target={{
                  chapter: 'music',
                  sub: effectiveMusicSource,
                  track: effectiveMusicSource === 'youtube' ? selectedYtTrack.id : undefined,
                  anchor: 'chabad-music',
                }}
                title={
                  effectiveMusicSource === 'youtube'
                    ? `${t.music.heading} · ${selectedYtTrack.title}`
                    : `${t.music.heading} · ${
                        effectiveMusicSource === 'dance'
                          ? t.music.tabDance
                          : effectiveMusicSource === 'downloads'
                            ? 'Direct Downloads'
                            : t.music.tabSoundcloud
                      }`
                }
                variant={isBeginner ? 'button' : 'subtle'}
              />
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* MODE 1: UNIFIED IN-SITE MUSIC WIDGET STAGE + CATALOG         */}
        {/* ============================================================ */}
        {effectiveMusicSource === 'youtube' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Multi-Mode Embedded Widget Stage (7 cols) */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E2DBD0] overflow-hidden flex flex-col">
              {/* Top Mode Switcher Strip (shown when track supports multiple widgets) */}
              {availableStageModes.length > 1 && (
                <div className="px-4 sm:px-5 py-2.5 border-b border-[#EFEAE0] bg-[#F9F6F0] flex flex-wrap items-center justify-between gap-2">
                  <div
                    className="flex flex-wrap items-center gap-1.5"
                    role="group"
                    aria-label={`Player widget modes for ${selectedYtTrack.title}`}
                  >
                    {availableStageModes.map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => {
                          const switchingBetweenYtAudioAndVideo =
                            (effectiveStageMode === 'audio' && m === 'video') ||
                            (effectiveStageMode === 'video' && m === 'audio');
                          setStageMode(m);
                          if (!switchingBetweenYtAudioAndVideo) {
                            setYtIsPlaying(false);
                            setYtCurrentTime(0);
                            setYtDuration(0);
                            setYtReady(false);
                            pendingPlayRef.current = false;
                          }
                        }}
                        className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                          effectiveStageMode === m
                            ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                            : 'bg-white text-[#57534E] border border-[#E2DBD0] hover:text-[#1C1917]'
                        }`}
                      >
                        {m === 'audio'
                          ? ui.musicPlayer
                          : m === 'video'
                            ? ui.video
                            : STAGE_MODE_LABELS[m]}
                      </button>
                    ))}
                  </div>
                  <span className="text-[11px] text-[#57534E]">
                    {selectedYtTrack.sourceLabel ?? selectedYtTrack.category}
                  </span>
                </div>
              )}

              {/* Widget Canvas Area */}
              {isYoutubeStageMode && (
                <div
                  className={
                    effectiveStageMode === 'video'
                      ? 'relative w-full aspect-video bg-[#0F1A2E]'
                      : 'relative overflow-hidden bg-[#111D36] text-[#F9F6F0] p-5 sm:p-6'
                  }
                >
                  {/* Persistent YouTube Audio/Video Engine — stays mounted across Audio & Video switch */}
                  <iframe
                    ref={ytIframeRef}
                    key={selectedYtTrack.videoId}
                    src={`https://www.youtube-nocookie.com/embed/${selectedYtTrack.videoId}?${autoPlayOnSelect ? 'autoplay=1&' : ''}rel=0&modestbranding=1&playsinline=1&enablejsapi=1${ytOriginParam}`}
                    title={`${selectedYtTrack.title} — ${selectedYtTrack.artist}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                    aria-hidden={effectiveStageMode === 'audio'}
                    tabIndex={effectiveStageMode === 'audio' ? -1 : 0}
                    onLoad={() => {
                      const win = ytIframeRef.current?.contentWindow;
                      if (!win) return;
                      win.postMessage(
                        JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }),
                        'https://www.youtube-nocookie.com'
                      );
                      win.postMessage(
                        JSON.stringify({
                          event: 'command',
                          func: 'addEventListener',
                          args: ['onStateChange'],
                        }),
                        'https://www.youtube-nocookie.com'
                      );
                    }}
                    className={
                      effectiveStageMode === 'video'
                        ? 'absolute inset-0 w-full h-full border-0'
                        : 'absolute bottom-0 right-0 w-[200px] h-[200px] opacity-[0.001] pointer-events-none border-0'
                    }
                  />

                  {/* Audio-Only Music Player Deck (YouTube Music Style) */}
                  {effectiveStageMode === 'audio' && (
                    <div className="relative z-10 space-y-5">
                      <div className="flex items-center gap-4 sm:gap-5">
                        {failedArtVideoId !== selectedYtTrack.videoId ? (
                          <img
                            src={`https://i.ytimg.com/vi/${selectedYtTrack.videoId}/hqdefault.jpg`}
                            alt={`${selectedYtTrack.title} cover art`}
                            onError={() => setFailedArtVideoId(selectedYtTrack.videoId)}
                            className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl object-cover border border-white/15 shrink-0 bg-[#1B2B4E] shadow-sm"
                          />
                        ) : (
                          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-[#1D3B6E] border border-white/15 flex items-center justify-center text-[#FDE68A] shrink-0">
                            <Music2 className="w-8 h-8" strokeWidth={1.6} />
                          </div>
                        )}

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-[#FDE68A] font-medium">
                              <Headphones className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{ui.audioDeckLabel}</span>
                            </span>
                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() => toggleFavoriteTrack(selectedYtTrack.id)}
                                aria-pressed={favoriteIds.includes(selectedYtTrack.id)}
                                aria-label={
                                  favoriteIds.includes(selectedYtTrack.id)
                                    ? ui.removeFavorite
                                    : ui.addFavorite
                                }
                                className={`inline-flex items-center gap-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                                  favoriteIds.includes(selectedYtTrack.id)
                                    ? 'text-[#F59E0B]'
                                    : 'text-[#CBD5E1] hover:text-white'
                                }`}
                              >
                                <Heart
                                  className={`w-3.5 h-3.5 ${
                                    favoriteIds.includes(selectedYtTrack.id) ? 'fill-current' : ''
                                  }`}
                                />
                                <span>{ui.favorites}</span>
                              </button>
                              <a
                                href={`https://music.youtube.com/watch?v=${selectedYtTrack.videoId}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-medium text-[#CBD5E1] hover:text-white transition-colors whitespace-nowrap"
                              >
                                <span>YouTube Music</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            </div>
                          </div>

                          <p className="text-lg sm:text-xl font-serif font-medium text-white truncate mt-1">
                            {selectedYtTrack.title}
                          </p>
                          <p className="text-xs sm:text-sm text-[#CBD5E1] truncate mt-0.5">
                            {selectedYtTrack.artist}
                          </p>
                          {selectedYtTrack.hebrewTitle && (
                            <p className="font-hebrew text-xs text-[#FDE68A]/90 truncate mt-0.5">
                              {selectedYtTrack.hebrewTitle}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* In-Deck Playback Bar */}
                      <div className="rounded-xl border border-white/12 bg-[#162647] p-3.5 sm:p-4 space-y-3">
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-end gap-1 h-4" aria-hidden="true">
                            {WAVEFORM_BARS.map((pct, i) => (
                              <span
                                key={i}
                                className={`w-1 rounded-full transition-all duration-300 ${
                                  ytIsPlaying ? 'bg-[#FDE68A]' : 'bg-white/25'
                                }`}
                                style={{
                                  height: `${ytIsPlaying ? Math.max(30, pct) : Math.max(22, Math.round(pct * 0.5))}%`,
                                }}
                              />
                            ))}
                          </div>
                          <span className="text-[11px] font-medium text-[#CBD5E1] tabular-nums">
                            {ytIsPlaying ? ui.playingAudio : ui.readyToPlay}
                            {sleepRemainingSec !== null &&
                              ` · ${ui.sleepTimer} ${formatAudioSeconds(sleepRemainingSec)}`}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={handleToggleYtPlay}
                            aria-label={
                              ytIsPlaying
                                ? `${ui.pause} ${selectedYtTrack.title}`
                                : `${ui.play} ${selectedYtTrack.title}`
                            }
                            className="w-12 h-12 rounded-full bg-[#D98218] text-[#111827] hover:bg-[#E89B2D] flex items-center justify-center shrink-0 cursor-pointer transition-colors shadow-xs touch-manipulation"
                          >
                            {ytIsPlaying ? (
                              <Pause className="w-5 h-5" />
                            ) : (
                              <Play className="w-5 h-5 ms-0.5 fill-current" />
                            )}
                          </button>

                          <div className="flex-1 min-w-0">
                            <input
                              type="range"
                              min={0}
                              max={Math.max(1, Math.floor(ytDuration))}
                              value={Math.min(
                                Math.floor(ytCurrentTime),
                                Math.max(1, Math.floor(ytDuration))
                              )}
                              disabled={ytDuration <= 0}
                              onChange={(e) => {
                                const nextSec = Number(e.target.value);
                                setYtCurrentTime(nextSec);
                                sendYoutubeCommand('seekTo', [nextSec, true]);
                              }}
                              aria-label={`Seek ${selectedYtTrack.title}`}
                              className="w-full h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#FDE68A] disabled:opacity-45"
                            />
                            <div className="flex justify-between text-[11px] text-[#CBD5E1] tabular-nums mt-1">
                              <span>{formatAudioSeconds(ytCurrentTime)}</span>
                              <span>
                                {ytDuration > 0 ? formatAudioSeconds(ytDuration) : '--:--'}
                              </span>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={handleToggleYtMute}
                            aria-label={ytIsMuted ? 'Unmute audio' : 'Mute audio'}
                            className="p-2.5 text-[#CBD5E1] hover:text-white cursor-pointer touch-manipulation"
                          >
                            {ytIsMuted ? (
                              <VolumeX className="w-4 h-4" />
                            ) : (
                              <Volume2 className="w-4 h-4" />
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => setStageMode('video')}
                            className="hidden sm:inline-flex items-center gap-1.5 px-3 min-h-[38px] text-xs font-medium rounded-lg border border-white/20 bg-white/10 text-white hover:bg-white/20 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <Video className="w-3.5 h-3.5" />
                            <span>{ui.video}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {effectiveStageMode === 'mp3' && selectedYtTrack.localMp3Url && (
                <div className="p-5 sm:p-6 bg-[#111D36] text-[#F9F6F0] space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-[#1D3B6E] border border-white/15 flex items-center justify-center text-[#FDE68A] shrink-0">
                      <FileAudio className="w-7 h-7" strokeWidth={1.6} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-widest text-[#FDE68A] font-medium">
                        {selectedYtTrack.localMp3Url.startsWith('http')
                          ? 'Direct MP3 Audio Widget · Download Ready'
                          : 'Built-In Local MP3 Widget · Offline Ready'}
                      </p>
                      <p className="text-lg font-serif font-medium text-white truncate mt-0.5">
                        {selectedYtTrack.title}
                      </p>
                      <p className="text-xs text-[#CBD5E1] truncate">{selectedYtTrack.artist}</p>
                    </div>
                  </div>
                  <NativeAudioBar
                    src={selectedYtTrack.localMp3Url}
                    title={selectedYtTrack.title}
                    subtitle={
                      selectedYtTrack.localMp3Url.startsWith('http')
                        ? 'Direct MP3 · Plays right here'
                        : 'Built-in MP3 · Plays directly in-site'
                    }
                    isActive={activeAudioId === `stage-${selectedYtTrack.id}`}
                    onActivate={() => setActiveAudioId(`stage-${selectedYtTrack.id}`)}
                    downloadHref={selectedYtTrack.localMp3Url}
                    downloadFilename={selectedYtTrack.localMp3Filename}
                    downloadLabel="Download MP3"
                    onFallbackStream={() => {
                      setAutoPlayOnSelect(true);
                      pendingPlayRef.current = true;
                      setStageMode('audio');
                    }}
                    fallbackLabel="Switch to Music Player"
                    loop={playbackFlow === 'loop-track'}
                    autoPlay={autoPlayOnSelect}
                    onEnded={handleNativeTrackEnded}
                  />
                </div>
              )}

              {effectiveStageMode === 'spotify' && selectedYtTrack.spotifyEmbedUrl && (
                <div className="p-5 sm:p-6 bg-[#111D36]">
                  <iframe
                    key={`${selectedYtTrack.id}-spotify-stage`}
                    src={selectedYtTrack.spotifyEmbedUrl}
                    title={`Spotify widget: ${selectedYtTrack.title}`}
                    width="100%"
                    height="232"
                    frameBorder="0"
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    loading="lazy"
                    className="w-full h-[232px] rounded-xl border-0 block"
                  />
                </div>
              )}

              {effectiveStageMode === 'apple' && selectedYtTrack.appleEmbedUrl && (
                <div className="p-4 sm:p-5 bg-[#F9F6F0] border-b border-[#EFEAE0]">
                  <iframe
                    key={`${selectedYtTrack.id}-apple-stage`}
                    src={selectedYtTrack.appleEmbedUrl}
                    title={`Apple Music widget: ${selectedYtTrack.title}`}
                    allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write"
                    frameBorder="0"
                    height="360"
                    sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"
                    className="w-full h-[360px] rounded-xl border border-[#E2DBD0] block bg-white"
                  />
                </div>
              )}

              {effectiveStageMode === 'wav' && selectedYtTrack.wavJingleId && stageWavUrl && (
                <div className="p-5 sm:p-6 bg-[#111D36] text-[#F9F6F0] space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-[#1D3B6E] border border-white/15 flex items-center justify-center text-[#FDE68A] shrink-0">
                      <Music2 className="w-7 h-7" strokeWidth={1.6} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-widest text-[#FDE68A] font-medium">
                        Built-In Instrumental Jingle · 16-bit WAV
                      </p>
                      <p className="text-lg font-serif font-medium text-white truncate mt-0.5">
                        {activeWavMeta?.title ?? selectedYtTrack.title}
                      </p>
                      <p className="text-xs text-[#CBD5E1] truncate">
                        {activeWavMeta?.sourceCollection ?? selectedYtTrack.artist}
                      </p>
                    </div>
                  </div>
                  <NativeAudioBar
                    src={stageWavUrl}
                    title={activeWavMeta?.title ?? selectedYtTrack.title}
                    subtitle="Synthesized offline WAV jingle"
                    isActive={activeAudioId === `stage-wav-${selectedYtTrack.id}`}
                    onActivate={() => setActiveAudioId(`stage-wav-${selectedYtTrack.id}`)}
                    onDownloadClick={() =>
                      selectedYtTrack.wavJingleId &&
                      triggerChanukahWavDownload(selectedYtTrack.wavJingleId)
                    }
                    downloadLabel="Download WAV"
                    loop={playbackFlow === 'loop-track'}
                    autoPlay={autoPlayOnSelect}
                    onEnded={handleNativeTrackEnded}
                  />
                </div>
              )}

              {effectiveStageMode === 'media' && selectedYtTrack.directMediaUrl && (
                <div className="bg-[#0F1A2E] p-4 sm:p-5">
                  <video
                    key={selectedYtTrack.directMediaUrl}
                    controls
                    autoPlay={autoPlayOnSelect}
                    loop={playbackFlow === 'loop-track'}
                    onEnded={handleNativeTrackEnded}
                    preload="metadata"
                    src={selectedYtTrack.directMediaUrl}
                    className="w-full rounded-xl max-h-[380px] bg-black"
                  />
                </div>
              )}

              {/* Track Info & In-Widget Playback + Direct Download Controls */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <p className="text-xs text-[#57534E] mb-2">
                    {selectedYtTrack.sourceLabel
                      ? `${selectedYtTrack.sourceLabel} · ${selectedYtTrack.artist}`
                      : `${selectedYtTrack.category} · ${selectedYtTrack.artist}`}
                  </p>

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

                {/* Previous / Play-Pause / Next Track + Direct Download Controls */}
                <div className="pt-4 border-t border-[#EFEAE0] space-y-3">
                  <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          const prev = handleSelectYtOffset(-1);
                          announceShortcut(`Previous · ${prev.title}`);
                        }}
                        aria-label={`${t.music.previous} (Left Arrow)`}
                        aria-keyshortcuts="ArrowLeft"
                        className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[44px] sm:min-h-[38px] py-2 text-xs font-medium rounded-xl sm:rounded-lg border border-[#D6CEBE] text-[#1C1917] hover:bg-[#F9F6F0] transition-colors cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E]"
                      >
                        <SkipBack className="w-3.5 h-3.5 shrink-0" />
                        <span>{t.music.previous}</span>
                      </button>

                      {isYoutubeStageMode && (
                        <button
                          type="button"
                          onClick={handleToggleYtPlay}
                          aria-label={`${ytIsPlaying ? 'Pause' : 'Play'} ${selectedYtTrack.title} (Space)`}
                          aria-keyshortcuts="Space k"
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[44px] sm:min-h-[38px] py-2 text-xs font-medium rounded-xl sm:rounded-lg bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] transition-colors cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E]"
                        >
                          {ytIsPlaying ? (
                            <Pause className="w-3.5 h-3.5 shrink-0" />
                          ) : (
                            <Play className="w-3.5 h-3.5 shrink-0" />
                          )}
                          <span>{ytIsPlaying ? ui.pause : ui.play}</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          const next = handleSelectYtOffset(1);
                          announceShortcut(`Next · ${next.title}`);
                        }}
                        aria-label={`${t.music.nextTrack} (Right Arrow)`}
                        aria-keyshortcuts="ArrowRight"
                        className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[44px] sm:min-h-[38px] py-2 text-xs font-medium rounded-xl sm:rounded-lg border border-[#D6CEBE] text-[#1C1917] hover:bg-[#F9F6F0] transition-colors cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E]"
                      >
                        <span>{t.music.nextTrack}</span>
                        <SkipForward className="w-3.5 h-3.5 shrink-0" />
                      </button>

                      {/* Continuous Playback / Loop Current Song Controls */}
                      <div
                        className="inline-flex items-center gap-1.5"
                        role="group"
                        aria-label="Continuous playback and loop mode"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setPlaybackFlow((curr) => {
                              const next = curr === 'continuous' ? 'off' : 'continuous';
                              announceShortcut(
                                next === 'continuous'
                                  ? 'Continuous playlist playback ON'
                                  : 'Continuous playback OFF'
                              );
                              return next;
                            });
                          }}
                          aria-pressed={playbackFlow === 'continuous'}
                          title="Automatically play the next song in the playlist"
                          className={`inline-flex items-center justify-center gap-1.5 px-3 min-h-[44px] sm:min-h-[38px] py-2 text-xs font-medium rounded-xl sm:rounded-lg transition-colors whitespace-nowrap cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E] ${
                            playbackFlow === 'continuous'
                              ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                              : 'border border-[#D6CEBE] text-[#57534E] hover:text-[#1C1917] hover:bg-[#F9F6F0]'
                          }`}
                        >
                          <Repeat className="w-3.5 h-3.5 shrink-0" />
                          <span>{ui.continuous}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setPlaybackFlow((curr) => {
                              const next = curr === 'loop-track' ? 'off' : 'loop-track';
                              announceShortcut(
                                next === 'loop-track' ? 'Looping current song' : 'Loop OFF'
                              );
                              return next;
                            });
                          }}
                          aria-pressed={playbackFlow === 'loop-track'}
                          title="Repeat the current song continuously"
                          className={`inline-flex items-center justify-center gap-1.5 px-3 min-h-[44px] sm:min-h-[38px] py-2 text-xs font-medium rounded-xl sm:rounded-lg transition-colors whitespace-nowrap cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E] ${
                            playbackFlow === 'loop-track'
                              ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                              : 'border border-[#D6CEBE] text-[#57534E] hover:text-[#1C1917] hover:bg-[#F9F6F0]'
                          }`}
                        >
                          <Repeat1 className="w-3.5 h-3.5 shrink-0" />
                          <span>{ui.loop}</span>
                        </button>
                      </div>

                      {/* Sleep / Lighting Timer (Off · 15m · 30m · 60m) */}
                      <div
                        className="inline-flex items-center gap-1 rounded-xl sm:rounded-lg border border-[#D6CEBE] bg-[#F9F6F0] px-2 min-h-[44px] sm:min-h-[38px]"
                        role="group"
                        aria-label={ui.sleepTimer}
                      >
                        <Timer className="w-3.5 h-3.5 text-[#B86F14] shrink-0" aria-hidden="true" />
                        <span className="text-[11px] font-medium text-[#57534E] me-0.5 tabular-nums">
                          {sleepRemainingSec !== null
                            ? formatAudioSeconds(sleepRemainingSec)
                            : ui.sleepTimer}
                        </span>
                        {([0, 15, 30, 60] as const).map((mins) => {
                          const isSelected =
                            (mins === 0 && sleepRemainingSec === null) ||
                            (mins > 0 &&
                              sleepRemainingSec !== null &&
                              Math.ceil(sleepRemainingSec / 60) <= mins &&
                              Math.ceil(sleepRemainingSec / 60) >
                                (mins === 15 ? 0 : mins === 30 ? 15 : 30));
                          return (
                            <button
                              key={mins}
                              type="button"
                              onClick={() => {
                                setSleepRemainingSec(mins === 0 ? null : mins * 60);
                                announceShortcut(
                                  mins === 0
                                    ? 'Sleep timer off'
                                    : `Sleep timer set for ${mins} minutes`
                                );
                              }}
                              className={`px-1.5 py-1 text-[11px] font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                                isSelected
                                  ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                                  : 'text-[#57534E] hover:text-[#1C1917]'
                              }`}
                            >
                              {mins === 0 ? ui.timerOff : `${mins}m`}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Contextual Direct Download Action */}
                    <div className="flex flex-wrap items-center gap-2">
                      {selectedYtTrack.localMp3Url && (
                        <a
                          href={selectedYtTrack.localMp3Url}
                          download={selectedYtTrack.localMp3Filename ?? 'chanukah-song.mp3'}
                          target={selectedYtTrack.localMp3Url.startsWith('http') ? '_blank' : undefined}
                          rel={
                            selectedYtTrack.localMp3Url.startsWith('http')
                              ? 'noopener noreferrer'
                              : undefined
                          }
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[44px] sm:min-h-[38px] py-2 text-xs font-medium rounded-xl sm:rounded-lg bg-[#B86F14] text-white hover:bg-[#9C5C0E] transition-colors whitespace-nowrap"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Download MP3</span>
                        </a>
                      )}

                      {!selectedYtTrack.localMp3Url && selectedYtTrack.directMediaUrl && (
                        <a
                          href={selectedYtTrack.directMediaUrl}
                          download={selectedYtTrack.directMediaFilename ?? 'chanukah-track.mp4'}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[44px] sm:min-h-[38px] py-2 text-xs font-medium rounded-xl sm:rounded-lg bg-[#B86F14] text-white hover:bg-[#9C5C0E] transition-colors whitespace-nowrap"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Download MP4</span>
                        </a>
                      )}

                      {!selectedYtTrack.localMp3Url &&
                        !selectedYtTrack.directMediaUrl &&
                        selectedYtTrack.wavJingleId && (
                          <button
                            type="button"
                            onClick={() =>
                              selectedYtTrack.wavJingleId &&
                              triggerChanukahWavDownload(selectedYtTrack.wavJingleId)
                            }
                            className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[44px] sm:min-h-[38px] py-2 text-xs font-medium rounded-xl sm:rounded-lg bg-[#B86F14] text-white hover:bg-[#9C5C0E] transition-colors whitespace-nowrap cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Download WAV Jingle</span>
                          </button>
                        )}

                      {!isBeginner && (
                        <button
                          type="button"
                          onClick={() => setMusicSource('downloads')}
                          className="text-xs font-medium text-[#57534E] hover:text-[#1D3B6E] transition-colors cursor-pointer py-1 px-1"
                        >
                          All Direct Downloads
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Subtle Keyboard Shortcuts Legend (Desktop · Advanced Mode) */}
                  {!isBeginner && (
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
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Curated Widget Catalog (5 cols) */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E2DBD0] flex flex-col overflow-hidden">
              <div className="px-4 sm:px-5 py-4 border-b border-[#E2DBD0] space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-serif font-medium text-[#1C1917]">
                      {isBeginner ? 'Essential Chanukah Playlist' : t.music.playlistTitle}
                    </h3>
                    <p className="text-xs text-[#57534E] mt-0.5">
                      {isBeginner
                        ? `${displayedTracks.length} handpicked favorites · Click any song to play`
                        : `${displayedTracks.length} playable widgets · Click any track to load`}
                    </p>
                  </div>
                  <Music2 className="w-5 h-5 text-[#B86F14] shrink-0" strokeWidth={1.6} />
                </div>

                {/* All Songs vs Evening Mix Favorites Switcher (Works in Beginner & Advanced) */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div
                    className="inline-flex items-center p-1 bg-[#F9F6F0] rounded-lg border border-[#E2DBD0] gap-1"
                    role="group"
                    aria-label={ui.eveningMix}
                  >
                    <button
                      type="button"
                      onClick={() => setShowFavoritesOnly(false)}
                      className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        !showFavoritesOnly
                          ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {ui.allSongs} ({baseTracks.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowFavoritesOnly(true)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        showFavoritesOnly
                          ? 'bg-[#B86F14] text-white'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      <Heart className="w-3 h-3 fill-current" />
                      <span>
                        {ui.eveningMix} ({favoriteTracks.length})
                      </span>
                    </button>
                  </div>

                  {favoriteTracks.length > 0 && (
                    <button
                      type="button"
                      onClick={handlePlayEveningMix}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>{ui.playEveningMix}</span>
                    </button>
                  )}
                </div>

                {!isBeginner && !showFavoritesOnly && (
                  <>
                    {/* Quick Search Input */}
                    <div className="relative">
                      <Search
                        className="w-4 h-4 text-[#57534E] absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search song, artist, Chabadinfo, COLlive…"
                        aria-label="Search Chanukah songs and concerts"
                        className="w-full ps-9 pe-8 py-2 text-xs sm:text-sm bg-[#F9F6F0] border border-[#E2DBD0] rounded-lg text-[#1C1917] placeholder:text-[#78716C] focus:outline-none focus:border-[#1D3B6E]"
                      />
                      {searchQuery && (
                        <button
                          type="button"
                          onClick={() => setSearchQuery('')}
                          aria-label="Clear search"
                          className="absolute end-2.5 top-1/2 -translate-y-1/2 text-[#57534E] hover:text-[#1C1917] cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {/* Collection Filter Tabs */}
                    <div
                      className="flex flex-wrap gap-1 p-1 bg-[#F9F6F0] rounded-lg border border-[#E2DBD0]"
                      role="group"
                      aria-label="Filter songs by collection"
                    >
                      {(
                        [
                          { id: 'all', label: `All (${filterCounts.all})` },
                          { id: 'chabadinfo', label: `Chabadinfo (${filterCounts.chabadinfo})` },
                          { id: 'chabadorg', label: `Chabad.org (${filterCounts.chabadorg})` },
                          { id: 'concerts', label: `COLlive & Anash (${filterCounts.concerts})` },
                          { id: 'yeshivish', label: `Yeshivish (${filterCounts.yeshivish})` },
                          { id: 'chabad', label: `Chabad (${filterCounts.chabad})` },
                          { id: 'upmix', label: `Upmix (${filterCounts.upmix})` },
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
                                : YOUTUBE_CHANUKAH_TRACKS.filter((tr) => tr.styleTag === tab.id);
                            if (
                              nextList.length > 0 &&
                              !nextList.some((tr) => tr.id === selectedYtTrack.id)
                            ) {
                              handleSelectYt(nextList[0]);
                            }
                          }}
                          className={`py-1.5 px-2.5 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer touch-manipulation ${
                            ytStyleFilter === tab.id
                              ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                              : 'text-[#57534E] hover:text-[#1C1917]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {displayedTracks.length === 0 ? (
                <div className="p-8 text-center text-sm text-[#57534E] space-y-2">
                  {showFavoritesOnly ? (
                    <>
                      <p className="font-medium text-[#1C1917]">{ui.noFavoritesYet}</p>
                      <p className="text-xs text-[#57534E]">{ui.starTip}</p>
                      <button
                        type="button"
                        onClick={() => setShowFavoritesOnly(false)}
                        className="inline-block mt-1 text-xs font-medium text-[#1D3B6E] underline cursor-pointer"
                      >
                        {ui.allSongs}
                      </button>
                    </>
                  ) : (
                    <>
                      <p>No tracks match “{searchQuery}”.</p>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery('');
                          setYtStyleFilter('all');
                        }}
                        className="block mx-auto mt-2 text-xs font-medium text-[#1D3B6E] underline cursor-pointer"
                      >
                        Reset filters
                      </button>
                    </>
                  )}
                </div>
              ) : (
                <ul className="divide-y divide-[#EFEAE0] flex-1 max-h-[420px] lg:max-h-[540px] overflow-y-auto">
                  {displayedTracks.map((track, idx) => {
                    const active = track.id === selectedYtTrack.id;
                    const isFav = favoriteIds.includes(track.id);
                    const num = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;
                    const dlTag = track.localMp3Url
                      ? 'MP3'
                      : track.directMediaUrl
                        ? 'MP4'
                        : track.wavJingleId
                          ? 'WAV'
                          : null;
                    return (
                      <li
                        key={track.id}
                        className={`flex items-center transition-colors ${
                          active ? 'bg-[#F9F6F0]' : 'hover:bg-[#F9F6F0]/60'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => handleSelectYt(track, true)}
                          aria-current={active ? 'true' : undefined}
                          className="flex-1 min-w-0 text-start px-4 sm:px-5 min-h-[60px] py-3 flex items-center justify-between gap-3 cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1D3B6E]"
                        >
                          <div className="flex items-center gap-3 min-w-0">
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
                                {track.artist} · {track.sourceLabel ?? track.category}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {dlTag && (
                              <span
                                title={`Direct ${dlTag} download available`}
                                className="inline-flex items-center gap-0.5 text-[11px] font-medium text-[#1D3B6E]"
                              >
                                <Download className="w-3 h-3" />
                                {dlTag}
                              </span>
                            )}
                            {active && (
                              <span className="text-xs font-medium text-[#B86F14]">
                                {ui.nowPlaying}
                              </span>
                            )}
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleFavoriteTrack(track.id)}
                          aria-pressed={isFav}
                          aria-label={isFav ? ui.removeFavorite : ui.addFavorite}
                          className={`min-w-[44px] min-h-[44px] me-1.5 flex items-center justify-center rounded-lg transition-colors cursor-pointer touch-manipulation ${
                            isFav
                              ? 'text-[#B86F14]'
                              : 'text-[#A8A29E] hover:text-[#1C1917]'
                          }`}
                        >
                          <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        )}

        {/* Quiet Beginner Unlock Row for Full Music Archive */}
        {isBeginner && onSwitchToAdvanced && (
          <div className="mt-8 pt-5 border-t border-[#E2DBD0] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-[#57534E]">
            <p>
              Explore all {YOUTUBE_CHANUKAH_TRACKS.length + COLLIVE_DANCE_TRACKS.length} tracks,
              Dance Mixes, Direct Downloads Studio, SoundCloud &amp; search in Advanced Mode.
            </p>
            <button
              type="button"
              onClick={onSwitchToAdvanced}
              className="inline-flex items-center justify-center px-3.5 min-h-[40px] py-2 text-xs font-medium rounded-lg border border-[#1D3B6E]/30 bg-white text-[#1D3B6E] hover:bg-[#1D3B6E] hover:text-[#F9F6F0] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              Switch to Advanced Mode
            </button>
          </div>
        )}

        {/* ============================================================ */}
        {/* MODE 2: 4 IN-SITE CHANUKAH DANCE TRACK WIDGETS (2x2 GRID)    */}
        {/* ============================================================ */}
        {effectiveMusicSource === 'dance' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COLLIVE_DANCE_TRACKS.map((track) => (
              <DanceTrackWidgetCard
                key={track.id}
                track={track}
                isActiveWidget={activeAudioId === track.id}
                onActivateWidget={(id) => setActiveAudioId(id)}
                onStopWidget={(id) => setActiveAudioId((curr) => (curr === id ? null : curr))}
                localFile={localFilesByTrack[track.id] ?? null}
                onUploadLocal={handleUploadLocalForTrack}
                onClearLocal={handleClearLocalForTrack}
                ytOriginParam={ytOriginParam}
              />
            ))}
          </div>
        )}

        {/* ============================================================ */}
        {/* MODE 3: DIRECT DOWNLOADS & OFFLINE CHANUKAH JINGLES STUDIO   */}
        {/* ============================================================ */}
        {effectiveMusicSource === 'downloads' && (
          <div className="space-y-10">
            {/* Hosted MP3 & Direct Media Downloads */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <p className="text-[11px] font-medium tracking-widest uppercase text-[#57534E]">
                    Direct Audio &amp; Media Files
                  </p>
                  <h3 className="text-xl sm:text-2xl font-serif font-medium text-[#1C1917] mt-0.5">
                    Built-In MP3s &amp; Direct Downloads
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={triggerM3uPlaylistDownload}
                  className="inline-flex items-center justify-center gap-2 px-4 min-h-[42px] text-xs font-medium rounded-xl border border-[#1D3B6E] text-[#1D3B6E] bg-white hover:bg-[#1D3B6E] hover:text-[#F9F6F0] transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
                >
                  <HardDriveDownload className="w-4 h-4" />
                  <span>Export Full Playlist (.m3u)</span>
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {HOSTED_DIRECT_DOWNLOADS.map((item) => (
                  <HostedDownloadCard
                    key={item.id}
                    item={item}
                    isActive={activeAudioId === item.id}
                    onActivate={() => setActiveAudioId(item.id)}
                  />
                ))}
              </div>
            </div>

            {/* Classic Chabad.org Chanukah Jingles (Offline Synthesized 16-bit WAV) */}
            <div className="space-y-4 pt-6 border-t border-[#E2DBD0]">
              <div>
                <p className="text-[11px] font-medium tracking-widest uppercase text-[#57534E]">
                  Chabad.org · Chabad SF · Chabad UK · Offline Ready
                </p>
                <h3 className="text-xl sm:text-2xl font-serif font-medium text-[#1C1917] mt-0.5">
                  Classic Chanukah Jingles &amp; Melodies (Direct WAV Download)
                </h3>
                <p className="text-xs sm:text-sm text-[#57534E] mt-1 max-w-2xl">
                  Play any classic Chanukah melody directly in-site or download a clean 16-bit WAV
                  audio file straight to your device for offline candle lightings, kids’ parties,
                  and classroom sing-alongs.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {CHANUKAH_WAV_JINGLES.map((jingle) => (
                  <WavJingleCard
                    key={jingle.id}
                    track={jingle}
                    isActive={activeAudioId === `wav-${jingle.id}`}
                    onActivate={() => setActiveAudioId(`wav-${jingle.id}`)}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* MODE 4: SOUNDCLOUD CHANUKA PLAYLIST WIDGET (CHONY MILECKI)   */}
        {/* ============================================================ */}
        {effectiveMusicSource === 'soundcloud' && (
          <div className="bg-white rounded-2xl border border-[#E2DBD0] overflow-hidden">
            <div className="px-6 py-5 border-b border-[#E2DBD0] bg-[#F9F6F0]/60">
              <p className="text-xs text-[#57534E] mb-1">
                In-Site SoundCloud Widget · {SOUNDCLOUD_CHANUKA_SET.artist}
              </p>
              <h3 className="text-2xl font-serif font-medium text-[#1C1917]">
                {SOUNDCLOUD_CHANUKA_SET.title}
              </h3>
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
      </div>
    </section>
  );
}
