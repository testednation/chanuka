import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Music2,
  ExternalLink,
  Radio,
  ListMusic,
  Keyboard,
  ChevronDown,
  Flame,
  Download,
  Upload,
  X,
  Volume2,
  VolumeX,
  Square,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { ShareModuleButton } from './ShareModuleButton';

export type MusicSourceTab = 'dance' | 'youtube' | 'soundcloud';
export type DanceWidgetMode = 'hosted' | 'full' | 'spotify' | 'apple' | 'local';
export type YouTubeStyleFilter = 'all' | 'yeshivish' | 'chabad' | 'upmix';

export interface DanceChanukahTrack {
  id: string;
  number: string;
  title: string;
  hebrewTitle: string;
  artist: string;
  credits: string;
  description: string;
  coverArtUrl?: string;
  defaultMode: Exclude<DanceWidgetMode, 'local'>;
  localMp3Url?: string;
  localMp3Filename?: string;
  durationHint?: string;
  spotifyEmbedUrl?: string;
  appleEmbedUrl?: string;
  youtubeId: string;
}

export const COLLIVE_DANCE_TRACKS: DanceChanukahTrack[] = [
  {
    id: 'dance-ashi-seper-light-up-the-night',
    number: '01',
    title: 'Light Up the Night! (Chanukah 5785)',
    hebrewTitle: 'לְהָאִיר אֶת הַלַּיְלָה',
    artist: 'Ashi Seper feat. Nachi Forster',
    credits: 'Built-in local MP3 · Free artist release',
    description:
      'High-energy electronic Chanukah dance track by Ashi Seper and vocalist Nachi Forster to light up Chanukah celebrations and menorah parades.',
    coverArtUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/7c/78/09/7c7809af-aa00-e10f-d0d8-9285a24f04f3/055905512370.png/600x600bb.jpg',
    defaultMode: 'hosted',
    localMp3Url: '/audio/light-up-the-night-ashi-seper.mp3',
    localMp3Filename: 'Light-Up-The-Night-Ashi-Seper-5785.mp3',
    durationHint: '9:13',
    appleEmbedUrl:
      'https://embed.music.apple.com/us/album/light-up-the-night-5785-feat-nachi-forster/1787462843?i=1787462844',
    youtubeId: 'QDB6BKhSUTk',
  },
  {
    id: 'dance-pen-of-the-soul-light-of-the-soul',
    number: '02',
    title: 'Light of the Soul (Chanukah 5785)',
    hebrewTitle: 'אוֹר הַנְּשָׁמָה',
    artist: 'Pen of the Soul · Zalmy Chanowitz, Yosef Adelist & Levi Shaul',
    credits: 'Vocals: Nachi Forster · Cover Art: AY Banin',
    description:
      'Uplifting electronic Chassidic dance track produced by Pen of the Soul—bringing together Zalmy Chanowitz, Yosef Adelist, Levi Shaul, and Nachi Forster.',
    coverArtUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/15/b7/b6/15b7b607-45f9-0cfa-1bd7-5b2d3818425b/055905502890.png/600x600bb.jpg',
    defaultMode: 'full',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/album/55mMzf7elruxotctpNo3Tl?utm_source=generator',
    appleEmbedUrl:
      'https://embed.music.apple.com/us/album/light-of-the-soul-chanukah-5785-feat-nachi-forster/1787441560?i=1787441562',
    youtubeId: 'XrSfDfUpk-A',
  },
  {
    id: 'dance-mendy-kraus-chanukah-dance-mix',
    number: '03',
    title: 'Chanukah Dance Mix',
    hebrewTitle: 'מִיקְס רִקּוּדֵי חֲנֻכָּה',
    artist: 'Mendy Kraus feat. Peretz Chein',
    credits: 'Produced by Mendy Kraus · Vocals: Peretz Chein',
    description:
      'Lively fusion of beloved Chanukah melodies and modern Jewish dance hits—built to lift spirits at family Chanukah parties, mesibos, and parades.',
    coverArtUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/fa/03/b2/fa03b200-b533-2453-e74c-45d8c3422793/artwork.jpg/600x600bb.jpg',
    defaultMode: 'full',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/4hgtv5yuh67boK4Z8VU8li?utm_source=generator',
    appleEmbedUrl:
      'https://embed.music.apple.com/us/album/chanukah-dance-mix-feat-peretz-chein/1720365000?i=1720365001',
    youtubeId: 'KMij79AGX9A',
  },
  {
    id: 'dance-shlomo-hecht-chanukah-medley',
    number: '04',
    title: 'Chanukah Dance Medley',
    hebrewTitle: 'מַחֲרוֹזֶת רִקּוּדֵי חֲנֻכָּה',
    artist: 'Shlomo Hecht feat. Berel Zucker',
    credits: 'Keyboardist Shlomo Hecht · Chabad vocalist Berel Zucker',
    description:
      'Spirited Chabad Chanukah dance medley arranged by keyboardist Shlomo Hecht featuring Chabad singer Berel Zucker for events, farbrengens, and parades.',
    defaultMode: 'full',
    youtubeId: 'Gs4Y-1yWq4A',
  },
];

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
    category: 'Chanukah Upmix',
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
    title: 'Chabad.org · Chanukah Jingles',
    subtitle: 'Family sing-along holiday tracks arranged by Chaim Fogelman',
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
  embedUrl:
    'https://w.soundcloud.com/player/?url=https%3A%2F%2Fapi.soundcloud.com%2Fplaylists%2F64583156&color=%231d3b6e&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=false',
};

interface ChabadMusicPlayerProps {
  isActiveSection?: boolean;
  shortcutsDisabled?: boolean;
  requestedSub?: string | null;
  requestedTrackId?: string | null;
}

interface LocalAudioFile {
  name: string;
  url: string;
}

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
  if (track.localMp3Url) modes.push('hosted');
  modes.push('full');
  if (track.spotifyEmbedUrl) modes.push('spotify');
  if (track.appleEmbedUrl) modes.push('apple');
  return modes;
}

const WIDGET_MODE_LABELS: Record<DanceWidgetMode, string> = {
  local: 'My MP3',
  hosted: 'Built-In MP3',
  full: 'Full Track',
  spotify: 'Spotify',
  apple: 'Apple',
};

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
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const availableModes = getAvailableWidgetModes(track, Boolean(localFile));
  const effectiveMode: DanceWidgetMode = availableModes.includes(mode)
    ? mode
    : localFile
      ? 'local'
      : track.defaultMode;
  const isNativeAudioMode = effectiveMode === 'hosted' || effectiveMode === 'local';

  // Switch automatically to local mode when user uploads an MP3 for this widget
  useEffect(() => {
    if (localFile) {
      setMode('local');
      setCurrentTime(0);
      setDuration(0);
    }
  }, [localFile]);

  // Pause native HTML5 audio automatically when another widget becomes active
  useEffect(() => {
    if (!isActiveWidget && audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  }, [isActiveWidget]);

  const handleToggleNativePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      onActivateWidget(track.id);
      void audio.play();
    } else {
      audio.pause();
    }
  };

  const nativeAudioSrc =
    effectiveMode === 'local' && localFile ? localFile.url : track.localMp3Url;

  return (
    <article
      className={`bg-white rounded-2xl border transition-shadow overflow-hidden flex flex-col ${
        isActiveWidget
          ? 'border-[#1D3B6E] shadow-md'
          : 'border-[#E2DBD0] hover:border-[#C8BFA8]'
      }`}
    >
      {/* Compact Editorial Widget Header */}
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

      {/* Widget Player Mode Switcher & Local MP3 Controls */}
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
                if (audioRef.current && !audioRef.current.paused) {
                  audioRef.current.pause();
                  setIsPlaying(false);
                }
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

      {/* Embedded In-Site Widget Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5">
        {/* A. Native HTML5 Audio Widget (Site-Hosted MP3 or User Uploaded MP3) */}
        {isNativeAudioMode && nativeAudioSrc && (
          <div className="rounded-xl border border-[#E2DBD0] bg-[#F9F6F0] p-3.5 sm:p-4 space-y-3">
            <audio
              key={nativeAudioSrc}
              ref={audioRef}
              src={nativeAudioSrc}
              preload="metadata"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
              onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
              onEnded={() => setIsPlaying(false)}
              className="hidden"
            />

            <div className="flex items-center justify-between gap-2">
              <div className="flex items-end gap-1 h-4" aria-hidden="true">
                {WAVEFORM_BARS.slice(0, 10).map((pct, i) => (
                  <span
                    key={i}
                    className={`w-1 rounded-full transition-all duration-200 ${
                      isPlaying ? 'bg-[#D98218] animate-pulse' : 'bg-[#C8BFA8]'
                    }`}
                    style={{
                      height: `${isPlaying ? Math.max(30, pct) : Math.max(22, Math.round(pct * 0.55))}%`,
                      animationDelay: `${i * 75}ms`,
                    }}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-[11px] font-medium text-[#1D3B6E] truncate">
                  {effectiveMode === 'local' && localFile
                    ? localFile.name
                    : isPlaying
                      ? 'Playing in-site MP3'
                      : 'Ready to play in-site'}
                </span>
                {effectiveMode === 'local' && (
                  <button
                    type="button"
                    onClick={() => onClearLocal(track.id)}
                    aria-label="Remove uploaded MP3"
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
                onClick={handleToggleNativePlay}
                aria-label={isPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
                className="w-11 h-11 rounded-full bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4 ms-0.5" />
                )}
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
                  aria-label={`Seek ${track.title}`}
                  className="w-full h-1.5 bg-[#E2DBD0] rounded-lg appearance-none cursor-pointer accent-[#1D3B6E]"
                />
                <div className="flex justify-between text-[11px] text-[#57534E] tabular-nums mt-1">
                  <span>{formatAudioSeconds(currentTime)}</span>
                  <span>
                    {duration > 0 ? formatAudioSeconds(duration) : track.durationHint ?? '0:00'}
                  </span>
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
            </div>
          </div>
        )}

        {/* B. Full-Track In-Site Widget (1-Tap Play Right Inside Card — Auto-Stops Other Widgets) */}
        {effectiveMode === 'full' && (
          <>
            {!isActiveWidget ? (
              <div className="rounded-xl border border-[#E2DBD0] bg-[#F9F6F0] p-4 flex items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onActivateWidget(track.id)}
                  aria-label={`Play ${track.title} inside widget`}
                  className="w-12 h-12 rounded-full bg-[#D98218] text-[#111827] hover:bg-[#E89B2D] flex items-center justify-center shrink-0 cursor-pointer transition-colors shadow-xs"
                >
                  <Play className="w-5 h-5 ms-0.5 fill-current" />
                </button>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-[#1C1917]">Play Full Track Here</p>
                  <p className="text-xs text-[#57534E] mt-0.5">
                    Starts right inside this widget—no leaving the site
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
              <div className="space-y-2">
                <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#0F1A2E] border border-[#E2DBD0]">
                  <iframe
                    key={`${track.id}-full-active`}
                    src={`https://www.youtube-nocookie.com/embed/${track.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1${ytOriginParam}`}
                    title={`${track.title} — ${track.artist}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="absolute inset-0 w-full h-full border-0"
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] text-[#57534E]">
                  <span className="font-medium text-[#1D3B6E]">Playing inside widget</span>
                  <button
                    type="button"
                    onClick={() => onStopWidget(track.id)}
                    className="inline-flex items-center gap-1 text-[#57534E] hover:text-[#1C1917] cursor-pointer font-medium"
                  >
                    <Square className="w-3 h-3 fill-current" />
                    Stop Widget
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {/* C. Spotify Compact In-Site Widget */}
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

        {/* D. Apple Music Compact In-Site Widget */}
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

export function ChabadMusicPlayer({
  isActiveSection = false,
  shortcutsDisabled = false,
  requestedSub,
  requestedTrackId,
}: ChabadMusicPlayerProps) {
  const { t } = useLanguage();
  const [musicSource, setMusicSource] = useState<MusicSourceTab>(() => {
    if (requestedSub === 'youtube' || requestedSub === 'soundcloud' || requestedSub === 'dance') {
      return requestedSub;
    }
    return 'dance';
  });

  // Active dance widget coordination (ensures only one dance widget plays at a time)
  const [activeDanceWidgetId, setActiveDanceWidgetId] = useState<string | null>(null);
  const [localFilesByTrack, setLocalFilesByTrack] = useState<Record<string, LocalAudioFile>>({});
  const localUrlsRef = useRef<string[]>([]);

  // Playlist widget state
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
  const feedbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (requestedSub === 'dance' || requestedSub === 'youtube' || requestedSub === 'soundcloud') {
      setMusicSource(requestedSub);
    }
  }, [requestedSub]);

  // Sync externally requested track (e.g., from Interactive Menorah "Play Haneirot Halalu" / "Play Maoz Tzur")
  useEffect(() => {
    if (!requestedTrackId) return;
    const danceMatch = COLLIVE_DANCE_TRACKS.find((tr) => tr.id === requestedTrackId);
    if (danceMatch) {
      setActiveDanceWidgetId(danceMatch.id);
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
      setSelectedYtTrack(ytMatch);
      setYtIsPlaying(false);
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

  const filteredYtTracks =
    ytStyleFilter === 'all'
      ? YOUTUBE_CHANUKAH_TRACKS
      : YOUTUBE_CHANUKAH_TRACKS.filter((tr) => tr.styleTag === ytStyleFilter);

  const sendYoutubeCommand = useCallback((func: 'playVideo' | 'pauseVideo' | 'mute' | 'unMute') => {
    const win = ytIframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(
      JSON.stringify({ event: 'command', func, args: '' }),
      'https://www.youtube-nocookie.com'
    );
  }, []);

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
    if (ytIsPlaying) {
      sendYoutubeCommand('pauseVideo');
      setYtIsPlaying(false);
      announceShortcut(`Paused · ${selectedYtTrack.title}`);
    } else {
      sendYoutubeCommand('playVideo');
      setYtIsPlaying(true);
      announceShortcut(`Playing · ${selectedYtTrack.title}`);
    }
  }, [announceShortcut, selectedYtTrack.title, sendYoutubeCommand, ytIsPlaying]);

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

  const handleSelectYt = useCallback((track: YouTubeChanukahTrack) => {
    setSelectedYtTrack(track);
    setYtIsPlaying(false);
    setYtIsMuted(false);
    setMusicSource('youtube');
  }, []);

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

  // Keyboard shortcuts when Playlist widget tab is active
  useEffect(() => {
    if (shortcutsDisabled || musicSource !== 'youtube') return;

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
        e.preventDefault();
        handleToggleYtMute();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    announceShortcut,
    handleSelectYtOffset,
    handleToggleYtMute,
    handleToggleYtPlay,
    isActiveSection,
    musicSource,
    shortcutsDisabled,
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

          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 w-full lg:w-auto">
            {/* Segmented Source Switcher */}
            <div
              className="grid grid-cols-3 sm:inline-flex items-center p-1 bg-white rounded-xl border border-[#E2DBD0] w-full sm:w-auto gap-1"
              role="tablist"
              aria-label="Choose music widget view"
            >
              <button
                type="button"
                role="tab"
                aria-selected={musicSource === 'dance'}
                onClick={() => setMusicSource('dance')}
                className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-3.5 min-h-[44px] sm:min-h-0 py-2.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer touch-manipulation ${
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
                aria-selected={musicSource === 'youtube'}
                onClick={() => {
                  setActiveDanceWidgetId(null);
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
                  setActiveDanceWidgetId(null);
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
            </div>

            <div className="flex justify-end">
              <ShareModuleButton
                target={{ chapter: 'music', sub: musicSource, anchor: 'chabad-music' }}
                title={`${t.music.heading} · ${
                  musicSource === 'dance'
                    ? t.music.tabDance
                    : musicSource === 'youtube'
                      ? t.music.tabYoutube
                      : t.music.tabSoundcloud
                }`}
                variant="subtle"
              />
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* MODE 1: 4 IN-SITE CHANUKAH DANCE TRACK WIDGETS (2x2 GRID)    */}
        {/* ============================================================ */}
        {musicSource === 'dance' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COLLIVE_DANCE_TRACKS.map((track) => (
              <DanceTrackWidgetCard
                key={track.id}
                track={track}
                isActiveWidget={activeDanceWidgetId === track.id}
                onActivateWidget={(id) => setActiveDanceWidgetId(id)}
                onStopWidget={(id) =>
                  setActiveDanceWidgetId((curr) => (curr === id ? null : curr))
                }
                localFile={localFilesByTrack[track.id] ?? null}
                onUploadLocal={handleUploadLocalForTrack}
                onClearLocal={handleClearLocalForTrack}
                ytOriginParam={ytOriginParam}
              />
            ))}
          </div>
        )}

        {/* ============================================================ */}
        {/* MODE 2: CHANUKAH UPMIX, YESHIVISH & CHABAD PLAYLIST WIDGET   */}
        {/* ============================================================ */}
        {musicSource === 'youtube' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Embedded Player Widget + Details (7 cols) */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E2DBD0] overflow-hidden flex flex-col">
              <div className="relative w-full aspect-video bg-[#0F1A2E]">
                <iframe
                  ref={ytIframeRef}
                  key={selectedYtTrack.videoId}
                  src={`https://www.youtube-nocookie.com/embed/${selectedYtTrack.videoId}?rel=0&modestbranding=1&playsinline=1&enablejsapi=1${ytOriginParam}`}
                  title={`${selectedYtTrack.title} — ${selectedYtTrack.artist}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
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

              {/* Track Info & In-Widget Playback Controls */}
              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <p className="text-xs text-[#57534E] mb-2">
                    {selectedYtTrack.category} · {selectedYtTrack.artist}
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
                      onClick={() => setMusicSource('dance')}
                      className="text-xs font-medium text-[#57534E] hover:text-[#1D3B6E] transition-colors cursor-pointer py-1 text-left sm:text-right focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E] rounded-xs"
                    >
                      {t.music.switchDance}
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

            {/* Right Column: Curated Playlist Selector (5 cols) */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E2DBD0] flex flex-col overflow-hidden">
              <div className="px-4 sm:px-5 py-4 border-b border-[#E2DBD0] space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-serif font-medium text-[#1C1917]">
                      {t.music.playlistTitle}
                    </h3>
                    <p className="text-xs text-[#57534E] mt-0.5">
                      {filteredYtTracks.length} curated recordings &amp; party mixes
                    </p>
                  </div>
                  <Music2 className="w-5 h-5 text-[#B86F14]" strokeWidth={1.6} />
                </div>

                {/* Style Filter Tabs */}
                <div
                  className="grid grid-cols-4 gap-1 p-1 bg-[#F9F6F0] rounded-lg border border-[#E2DBD0]"
                  role="group"
                  aria-label="Filter songs by style"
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
                            : YOUTUBE_CHANUKAH_TRACKS.filter((tr) => tr.styleTag === tab.id);
                        if (
                          nextList.length > 0 &&
                          !nextList.some((tr) => tr.id === selectedYtTrack.id)
                        ) {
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
        {/* MODE 3: SOUNDCLOUD CHANUKA PLAYLIST WIDGET (CHONY MILECKI)   */}
        {/* ============================================================ */}
        {musicSource === 'soundcloud' && (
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
