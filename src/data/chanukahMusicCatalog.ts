import type { ChanukahWavId } from '../utils/chanukahWavStudio';

export type MusicSourceTab = 'youtube' | 'dance' | 'downloads' | 'soundcloud';
export type DanceWidgetMode = 'hosted' | 'full' | 'spotify' | 'apple' | 'local';
export type YouTubeStyleFilter =
  | 'all'
  | 'chabadinfo'
  | 'chabadorg'
  | 'concerts'
  | 'yeshivish'
  | 'chabad'
  | 'upmix';

export type StageWidgetMode = 'audio' | 'video' | 'mp3' | 'spotify' | 'apple' | 'wav' | 'media';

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
  sourceLabel?: string;
  styleTag: Exclude<YouTubeStyleFilter, 'all'>;
  description: string;
  featured?: boolean;
  /** Built-in site-hosted MP3 (plays natively + instant 1-click MP3 download) */
  localMp3Url?: string;
  localMp3Filename?: string;
  /** Direct remote MP4/audio file hosted on official source */
  directMediaUrl?: string;
  directMediaFilename?: string;
  /** Optional Spotify embedded widget URL */
  spotifyEmbedUrl?: string;
  /** Optional Apple Music embedded widget URL */
  appleEmbedUrl?: string;
  /** Optional built-in offline WAV jingle ID (plays natively + instant WAV download) */
  wavJingleId?: ChanukahWavId;
  /** Default player widget mode when selected */
  defaultStageMode?: StageWidgetMode;
}

export const YOUTUBE_CHANUKAH_TRACKS: YouTubeChanukahTrack[] = [
  // =========================================================================
  // CHABADINFO — NEW SINGLES (ALL 10 TRACKS)
  // =========================================================================
  {
    id: 'ci-berel-faiden-spread-the-light',
    videoId: '8iwR2E3yOtM',
    title: 'Spread the Light (2026)',
    hebrewTitle: 'לְהָפִיץ אֶת הָאוֹר',
    artist: 'Berel Faiden · Composed by Ari Goldwag',
    category: 'Chabadinfo Single',
    sourceLabel: 'Chabadinfo · 2026 Release',
    styleTag: 'chabadinfo',
    description:
      'Upbeat 2026 Chanukah single by Berel Faiden composed by Ari Goldwag and arranged by Yoel Weiss. Stream right inside the built-in Spotify or Full Track widget.',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/4bwTYfJ3xccAFxk6O5Vlzb?utm_source=generator',
    defaultStageMode: 'audio',
    featured: true,
  },
  {
    id: 'ci-avi-soli-simcha-friedman-sevivon',
    videoId: '8HGfL0KVIIg',
    title: 'Sevivon (2026)',
    hebrewTitle: 'סְבִיבוֹן · אָבִי סוֹלִי וְשִׂמְחָה פְרִידְמַן',
    artist: 'Avi Soli & Simcha Friedman',
    category: 'Chabadinfo Single',
    sourceLabel: 'Chabadinfo · JE Network 2026',
    styleTag: 'chabadinfo',
    description:
      'Joyous 2026 Chanukah duet composed by Avi Soli and performed with Chassidic singer Simcha Friedman, celebrating the spinning dreidel and Jewish resilience.',
    featured: true,
  },
  {
    id: 'ci-yoni-z-happy-chanukah',
    videoId: 'EKkzu1PYld4',
    title: 'Happy Chanukah (Original)',
    hebrewTitle: 'חֲנֻכָּה שָׂמֵחַ · יוֹנִי Z',
    artist: 'Yoni Z',
    category: 'Chabadinfo Single · Built-In MP3',
    sourceLabel: 'Chabadinfo · Direct MP3 Included',
    styleTag: 'chabadinfo',
    description:
      'Yoni Z’s celebratory Chanukah hit, built directly into the site as a native MP3 player with instant offline MP3 download alongside the full official audio widget.',
    localMp3Url: '/audio/yoni-z-happy-chanukah.mp3',
    localMp3Filename: 'Yoni-Z-Happy-Chanukah.mp3',
    defaultStageMode: 'mp3',
    featured: true,
  },
  {
    id: 'ci-yoni-z-happy-chanukah-remix',
    videoId: 'Ay20ZaahYq4',
    title: 'Happy Chanukah (ZELIG Remix)',
    hebrewTitle: 'חֲנֻכָּה שָׂמֵחַ · רֵמִיקְס ZELIG',
    artist: 'Yoni Z feat. ZELIG',
    category: 'Chabadinfo Single · Dance Remix',
    sourceLabel: 'Chabadinfo · Music',
    styleTag: 'chabadinfo',
    description:
      'High-energy club and party dance remix of Yoni Z’s hit song “Happy Chanukah” produced by ZELIG.',
  },
  {
    id: 'ci-davidov-brothers-mitzvah-tank-latest',
    videoId: 'LsVu3K9xRVs',
    title: 'Chanukah Mashup 5787 (Mitzvah Tank Track)',
    hebrewTitle: 'מַחֲרוֹזֶת חֲנֻכָּה תשפ״ז',
    artist: 'Davidov Brothers · Legutature Music',
    category: 'Davidov Brothers · Built-In MP3',
    sourceLabel: 'Direct MP3 Included · 32.5 MB',
    styleTag: 'chabadinfo',
    description:
      'High-tempo 5787 Chanukah celebration mashup—stream right inside the built-in MP3 player or download the full MP3 file directly.',
    localMp3Url:
      'https://drive.usercontent.google.com/download?id=1NvV3oF_AjP3iECQcvkW3R9NLU-qbUiq6&export=download&confirm=t',
    localMp3Filename: 'Davidov-Brothers-Chanukah-Mashup-5787.mp3',
    defaultStageMode: 'mp3',
    featured: true,
  },
  {
    id: 'ci-davidov-brothers-mitzvah-tank-5786',
    videoId: '9B0SEow4bjc',
    title: 'Chanukah Mashup 5786 (מחרוזת חנוכה מקפיץ)',
    hebrewTitle: 'מַחֲרוֹזֶת חֲנֻכָּה מַקְפִּיץ תשפ״ו',
    artist: 'Davidov Brothers · Legutature Music',
    category: 'Davidov Brothers · Built-In MP3',
    sourceLabel: 'Direct MP3 Included · 31.6 MB',
    styleTag: 'chabadinfo',
    description:
      'Energetic 5786 Chanukah mashup medley (מחרוזת חנוכה מקפיץ)—playable natively inside the built-in MP3 player with 1-click MP3 download.',
    localMp3Url:
      'https://drive.usercontent.google.com/download?id=1U5p-TrCl5HuBU-gUIoz7eDrU0BOAuNUt&export=download&confirm=t',
    localMp3Filename: 'Davidov-Brothers-Chanukah-Mashup-5786.mp3',
    defaultStageMode: 'mp3',
    featured: true,
  },
  {
    id: 'ci-davidov-brothers-mitzvah-tank-5784',
    videoId: 'tY_9Lv8P8dw',
    title: 'Chanukah Mashup 5784 — Davidov Brothers (320k)',
    hebrewTitle: 'מַחֲרוֹזֶת חֲנֻכָּה תשפ״ד · הָאַחִים דָּוִידוֹב',
    artist: 'Davidov Brothers (Shneor & Yosef Davidov)',
    category: 'Davidov Brothers · 320k MP3',
    sourceLabel: 'Chabadinfo · Direct 320k MP3 (44.6 MB)',
    styleTag: 'chabadinfo',
    description:
      'Electronic 320kbps Mitzvah Tank Chanukah mashup by Shneor and Yosef Davidov for menorah parades, street outreach, and holiday dancing—playable natively with direct MP3 download.',
    localMp3Url:
      'https://drive.usercontent.google.com/download?id=1h8PCGVhDb8UAVu9hq5KxsvDv9G5a9rvt&export=download&confirm=t',
    localMp3Filename: 'Davidov-Brothers-Chanukah-Mashup-5784-320k.mp3',
    defaultStageMode: 'mp3',
    featured: true,
  },
  {
    id: 'ci-michal-azulai-davidi-nachshon-yevanim',
    videoId: '4cVIQM2xmDk',
    title: 'Yevanim — Chanukah Medley',
    hebrewTitle: 'יְוָנִים נִקְבְּצוּ עָלַי',
    artist: 'Michal Azulai, Davidi Nachshon & Yedidim Choir',
    category: 'Chabadinfo Single · Chabad Niggun',
    sourceLabel: 'Chabadinfo · Music Audio',
    styleTag: 'chabadinfo',
    description:
      'Spirited Chabad rendition of Rabbi Aaron Charitonov’s “Yevanim Nikbatzu” performed by Michal Azulai, keyboardist Davidi Nachshon, and the Yedidim Choir.',
  },
  {
    id: 'ci-yaakov-yisroel-rotzim-geulah',
    videoId: 'iLNkbcRA8aY',
    title: 'Rotzim Geulah',
    hebrewTitle: 'רוֹצִים גְּאֻלָּה · יַעֲקֹב יִשְׂרָאֵל',
    artist: 'Yaakov Yisroel (Prod. Itamar Shkedi)',
    category: 'Chabadinfo Single',
    sourceLabel: 'Chabadinfo · Music',
    styleTag: 'chabadinfo',
    description:
      'Energy-packed Chanukah and Geulah anthem written by Elchanan Elchadad and performed by Yaakov Yisroel.',
  },
  {
    id: 'ci-mendy-shapiro-kivinu',
    videoId: 'jZ0A4462LQo',
    title: 'Kivinu',
    hebrewTitle: 'קִוִּינוּ · מֶנְדִּי שַׁפִּירָא',
    artist: 'Mendy Shapiro',
    category: 'Chabadinfo Single · Music Video',
    sourceLabel: 'Chabadinfo · News & Video',
    styleTag: 'chabadinfo',
    description:
      'Debut single and Manhattan music video by Chabad singer Mendy Shapiro celebrating faith, bitachon, and Divine providence.',
  },
  {
    id: 'ci-motti-k-chanukah-track',
    videoId: 'y1pkZ7yRiRA',
    title: 'Chanukah Track (Upbeat Medley)',
    hebrewTitle: 'מַחֲרוֹזֶת שִׁירֵי חֲנֻכָּה · מוֹטִי K',
    artist: 'Motti K',
    category: 'Chabadinfo Single · Direct Download',
    sourceLabel: 'Chabadinfo · Direct Media',
    styleTag: 'chabadinfo',
    description:
      'Upbeat Chanukah medley by Motti K made for home listening and holiday parties—playable inside the widget with a direct media file download.',
    directMediaUrl:
      'https://chabadinfo.com/wp-content/uploads/2018/12/y2mate.com-k_y1pkZ7yRiRA_360p.mp4',
    directMediaFilename: 'Motti-K-Chanukah-Track.mp4',
  },

  // =========================================================================
  // CHABAD.ORG — CLASSICS, KIDS & LIVE (INCLUDES CHABAD SF & CHABAD UK)
  // =========================================================================
  {
    id: 'co-hanukkah-songs-collection',
    videoId: 'sGNK2A9Zz5Y',
    title: 'Hanukkah Songs — Chabad.org Classics',
    hebrewTitle: 'שִׁירֵי חֲנֻכָּה · חַבַּ״ד',
    artist: 'Chabad.org · Tali Yess & Traditional Melodies',
    category: 'Chabad.org · Start Here',
    sourceLabel: 'Chabad.org · Hanukkah Songs',
    styleTag: 'chabadorg',
    description:
      'Traditional Chabad Chanukah songs and menorah lighting melodies paired with our built-in offline Haneirot Halalu WAV jingle for instant playback and download.',
    wavJingleId: 'haneirot-halalu',
  },
  {
    id: 'co-chanukahs-greatest-hits',
    videoId: 'aeWjhgbADLc',
    title: "Chanukah's Greatest Hits (Chabad.org & UK)",
    hebrewTitle: 'מֵיטַב שִׁירֵי חֲנֻכָּה',
    artist: 'Chabad.org & Chabad Lubavitch UK · 25 Classics',
    category: 'Chabad.org · Greatest Hits',
    sourceLabel: 'Chabad.org & Chabad UK',
    styleTag: 'chabadorg',
    description:
      'Beloved classics including Maoz Tzur, Haneirot Halalu, Sevivon, and Al HaNisim—stream inside the Apple Music 25-song widget, video player, or download the Maoz Tzur WAV.',
    appleEmbedUrl: 'https://embed.music.apple.com/us/album/1315612998',
    wavJingleId: 'maoz-tzur',
    defaultStageMode: 'apple',
  },
  {
    id: 'co-chanukah-jingles-instrumentals',
    videoId: 'muDU8ZFPBEI',
    title: 'Chanukah Jingles — Instrumentals (Chabad.org & SF)',
    hebrewTitle: 'נְעִימוֹת חֲנֻכָּה · חַיִּים פוֹגֶלְמַן',
    artist: 'Chaim Fogelman & Mitzvah Blvd · Chabad.org & Chabad SF',
    category: 'Chabad.org · Instrumentals',
    sourceLabel: 'Chabad.org & Chabad of San Francisco',
    styleTag: 'chabadorg',
    description:
      'Family-friendly instrumental Chanukah jingles inspired by Chaim Fogelman’s Chabad.org & Chabad SF collections—includes built-in playable & downloadable Sevivon WAV.',
    wavJingleId: 'sevivon',
    defaultStageMode: 'wav',
  },
  {
    id: 'co-audio-chanukah-songs',
    videoId: 'XWZZEIwEur0',
    title: 'Chanukah Songs — Audio Edition',
    hebrewTitle: 'עַל הַנִּסִּים · גִּרְסַת אֹודְיוֹ',
    artist: 'Chabad.org Multimedia · Al HaNisim & Classics',
    category: 'Chabad.org · Audio Collection',
    sourceLabel: 'Chabad.org · Multimedia Audio',
    styleTag: 'chabadorg',
    description:
      'Audio-first Chanukah collection featuring Al HaNisim alongside our built-in offline Al HaNisim WAV player for direct download.',
    wavJingleId: 'al-hanisim',
  },
  {
    id: 'co-kids-sing-the-song',
    videoId: 'fcXj8Qt76mQ',
    title: 'Sing The Song — Kids Sing-Along',
    hebrewTitle: 'אוֹי חֲנֻכָּה · שִׁירַת יְלָדִים',
    artist: 'Chabad.org Kids · English & Yiddish Lyrics',
    category: 'Chabad.org · Kids Sing-Along',
    sourceLabel: 'Chabad.org Kids · Sing The Song',
    styleTag: 'chabadorg',
    description:
      'Interactive sing-along lyric video of “Chanukah, Oh Chanukah!” in English and Yiddish, plus a direct-download Oh Chanukah WAV jingle for kids.',
    wavJingleId: 'oh-chanukah',
  },
  {
    id: 'co-kids-jewish-music',
    videoId: 'jhRH8b4CVu4',
    title: 'Jewish Music for Kids — The Dreidel Song',
    hebrewTitle: 'שִׁיר הַסְּבִיבוֹן לִילָדִים',
    artist: 'Itche Kadoozy · Chabad.org Kids',
    category: 'Chabad.org · Kids Music',
    sourceLabel: 'Chabad.org Kids · Jewish Music',
    styleTag: 'chabadorg',
    description:
      'Classic Chabad kids’ favorite featuring Itche Kadoozy singing “The Hanukkah Dreidel Song,” paired with a built-in downloadable Dreidel WAV jingle.',
    wavJingleId: 'dreidel',
  },
  {
    id: 'co-chanukah-live-5778',
    videoId: 'z7rPmq72MP4',
    title: 'Chanukah Live Celebrations — 5778 (2017)',
    hebrewTitle: 'חֲנֻכָּה לַייב תּשע״ח · צִבְאוֹת ה׳',
    artist: 'Tzivos Hashem · Chabad.org Global Broadcast',
    category: 'Chabad.org · Live Broadcast',
    sourceLabel: 'Chabad.org · Video Archive',
    styleTag: 'chabadorg',
    description:
      'Global Chanukah Live 5778 children’s rally and worldwide menorah celebration broadcast hosted by Tzivos Hashem and Chabad.org.',
  },
  {
    id: 'co-bondi-beach-benny-mordechai',
    videoId: 'Qta9laeaP-4',
    title: 'Bondi Beach Tribute — Benny Friedman & Mordechai Shapiro',
    hebrewTitle: 'לְחַי עוֹלָמִים · בֶּנִי פְרִידְמַן וּמָרְדְּכַי שַׁפִּירָא',
    artist: 'Benny Friedman & Mordechai Shapiro',
    category: 'Chabad.org · Concert Spotlight',
    sourceLabel: 'Chabad.org · Bondi Beach Celebration',
    styleTag: 'chabadorg',
    description:
      'Highlighting Benny Friedman and Mordechai Shapiro—headliners of Chabad of Bondi’s 15,000-strong “We Are One” Chanukah celebration—performing “L’Chai Olamim” live together.',
  },

  // =========================================================================
  // COLLIVE, ANASH.ORG & CROWNHEIGHTS.INFO — CONCERTS & COMMUNITY
  // =========================================================================
  {
    id: 'col-rogers-park-macabi',
    videoId: 'R3EZB7iHqVo',
    title: 'Macabi (Rogers Park & Toveedo)',
    hebrewTitle: 'מַכַּבִּי · רוֹגֶ׳רְס פַּארְק',
    artist: 'Rogers Park Band · Footage by Toveedo',
    category: 'COLlive & CrownHeights.info',
    sourceLabel: 'Jewish Insights · CrownHeights.info',
    styleTag: 'concerts',
    description:
      'Powerful Chanukah folk-rock anthem “Macabi” by Chabad duo Rogers Park Band with Toveedo’s “Yehuda Makabi” visuals—available in both Full Video and Spotify widgets.',
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/11cCXpl9gX2xAI849gFPwW?utm_source=generator',
  },
  {
    id: 'col-benny-friedman-citywalk',
    videoId: 'q27WuAY-7ag',
    title: 'Benny Friedman Rocks Universal CityWalk',
    hebrewTitle: 'בֶּנִי פְרִידְמַן בְּסִיטִיווֹק · חֲנֻכָּה',
    artist: 'Benny Friedman · Chabad of the Valley',
    category: 'COLlive · Live Concert',
    sourceLabel: 'COLlive · Universal CityWalk',
    styleTag: 'concerts',
    description:
      'Electrifying Chanukah concert footage of Benny Friedman headlining Chabad of the Valley’s giant Universal CityWalk celebration in Los Angeles.',
  },
  {
    id: 'col-national-menorah-perlman-helfgot',
    videoId: 'FxyWkx6CfSI',
    title: 'National Menorah D.C. — Itzhak Perlman & Cantor Helfgot',
    hebrewTitle: 'יִצְחָק פֶּרְלְמַן וְהַחַזָּן הֶלְפְגוֹט',
    artist: 'Itzhak Perlman & Cantor Itche Meir Helfgot',
    category: 'COLlive · Historic Performance',
    sourceLabel: 'COLlive · National Menorah D.C.',
    styleTag: 'concerts',
    description:
      'Iconic collaboration between virtuoso violinist Itzhak Perlman and Cantor Yitzchak Meir Helfgot, honoring their historic National Menorah lighting performance in Washington, D.C.',
  },
  {
    id: 'col-lipa-schmeltzer-citywalk',
    videoId: 'u5Iz37n3Scc',
    title: 'Lipa Schmeltzer Live at Universal CityWalk',
    hebrewTitle: 'לִיפָּא שְׁמֶעלְצֶער בְּסִיטִיווֹק',
    artist: 'Lipa Schmeltzer · Chabad of the Valley',
    category: 'COLlive · Live Concert',
    sourceLabel: 'COLlive · CityWalk Archive',
    styleTag: 'concerts',
    description:
      'Unforgettable live Chanukah performance by Lipa Schmeltzer (“Rabosi”) on the outdoor stage at Chabad of the Valley’s Universal CityWalk Chanukah Festival.',
  },
  {
    id: 'col-brooklyn-mega-drive-in-eli-marcus',
    videoId: 'BCfq-dDc758',
    title: 'Brooklyn Mega Chanukah Drive-In (Part 2 Replay)',
    hebrewTitle: 'קֹונְצֶרְט חֲנֻכָּה בְּרוּקְלִין · אֵלִי מַרְקוּס',
    artist: 'Eli Marcus & Pumpidisa Band',
    category: 'COLlive · Full Concert Replay',
    sourceLabel: 'Yideos · Brooklyn Mega Drive-In',
    styleTag: 'concerts',
    description:
      'Full replay of the Brooklyn Mega Chanukah Drive-In concert featuring Eli Marcus and the Pumpidisa Band.',
  },
  {
    id: 'anash-benny-friedman-thank-you-rebbi',
    videoId: 'sct9xIyRDlo',
    title: 'Thank You Rebbi (Song for His Rebbis)',
    hebrewTitle: 'תּוֹדָה לְךָ רַבִּי · בֶּנִי פְרִידְמַן',
    artist: 'Benny Friedman & Yitzy Waldner · Chasdei Lev',
    category: 'Anash.org · Tribute Single',
    sourceLabel: 'Anash.org · Official Video',
    styleTag: 'concerts',
    description:
      'Heartfelt tribute song featured on Anash.org where Benny Friedman and Yitzy Waldner thank their Rebbis and mechanchim.',
  },
  {
    id: 'col-headlines-concert-spotlight',
    videoId: 'xZsZGxEUHn0',
    title: "COLlive Concert Spotlight — L'Olam Va'ed Live",
    hebrewTitle: 'לְעוֹלָם וָעֶד · מוֹפַע חַי',
    artist: 'Benny Friedman & Mordechai Shapiro · Live Stage',
    category: 'COLlive · Headlines & Live Music',
    sourceLabel: 'COLlive · Music Desk',
    styleTag: 'concerts',
    description:
      'Celebratory live concert highlight representing COLlive’s Jewish music and concert coverage—Benny Friedman and Mordechai Shapiro sharing the stage live.',
  },

  // =========================================================================
  // CURATED UPMIX, YESHIVISH & CHABAD FAVORITES
  // =========================================================================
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
    category: 'Yeshivish & COLlive Classic',
    sourceLabel: 'Jewish Insights · YBC',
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
    wavJingleId: 'haneirot-halalu',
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
    wavJingleId: 'maoz-tzur',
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

export const SOUNDCLOUD_CHANUKA_SET = {
  title: 'Chanuka Music Tracks',
  artist: 'Chony Milecki (JewishDance)',
  embedUrl:
    'https://w.soundcloud.com/player/?url=https%3A%2F%2Fapi.soundcloud.com%2Fplaylists%2F64583156&color=%231d3b6e&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=false',
};

export interface DirectDownloadItem {
  id: string;
  title: string;
  hebrewTitle: string;
  artist: string;
  sourceLabel: string;
  formatLabel: string;
  sizeHint: string;
  description: string;
  audioUrl: string;
  filename: string;
  isVideo?: boolean;
}

export const BEGINNER_ESSENTIAL_TRACK_IDS: string[] = [
  'ci-davidov-brothers-mitzvah-tank-latest',
  'ci-davidov-brothers-mitzvah-tank-5786',
  'ci-davidov-brothers-mitzvah-tank-5784',
  'ci-yoni-z-happy-chanukah',
  'ci-berel-faiden-spread-the-light',
  'ci-avi-soli-simcha-friedman-sevivon',
  'co-hanukkah-songs-collection',
  'co-kids-jewish-music',
  'yt-chanukah-upmix',
  'yt-ybc-those-were-the-nights',
];

export const HOSTED_DIRECT_DOWNLOADS: DirectDownloadItem[] = [
  {
    id: 'dl-davidov-5787',
    title: 'Chanukah Mashup 5787',
    hebrewTitle: 'מַחֲרוֹזֶת חֲנֻכָּה תשפ״ז',
    artist: 'Davidov Brothers · Legutature Music',
    sourceLabel: 'Direct MP3 · High Quality',
    formatLabel: 'MP3 Audio',
    sizeHint: '32.5 MB',
    description:
      'Full 5787 Chanukah dance mashup MP3—stream natively inside the player or save directly to your device.',
    audioUrl:
      'https://drive.usercontent.google.com/download?id=1NvV3oF_AjP3iECQcvkW3R9NLU-qbUiq6&export=download&confirm=t',
    filename: 'Davidov-Brothers-Chanukah-Mashup-5787.mp3',
  },
  {
    id: 'dl-davidov-5786',
    title: 'Chanukah Mashup 5786 (מחרוזת חנוכה מקפיץ)',
    hebrewTitle: 'מַחֲרוֹזֶת חֲנֻכָּה מַקְפִּיץ תשפ״ו',
    artist: 'Davidov Brothers · Legutature Music',
    sourceLabel: 'Direct MP3 · High Quality',
    formatLabel: 'MP3 Audio',
    sizeHint: '31.6 MB',
    description:
      'Full 5786 upbeat Chanukah mashup medley (מחרוזת חנוכה מקפיץ)—play right here or download the MP3 directly.',
    audioUrl:
      'https://drive.usercontent.google.com/download?id=1U5p-TrCl5HuBU-gUIoz7eDrU0BOAuNUt&export=download&confirm=t',
    filename: 'Davidov-Brothers-Chanukah-Mashup-5786.mp3',
  },
  {
    id: 'dl-davidov-5784',
    title: 'Chanukah Mashup 5784 — Davidov Brothers (320k)',
    hebrewTitle: 'מַחֲרוֹזֶת חֲנֻכָּה תשפ״ד · הָאַחִים דָּוִידוֹב',
    artist: 'Davidov Brothers (Shneor & Yosef Davidov)',
    sourceLabel: 'Direct 320k MP3 · Mitzvah Tank',
    formatLabel: 'MP3 320kbps',
    sizeHint: '44.6 MB',
    description:
      'Studio 320kbps Mitzvah Tank Chanukah mashup by the Davidov Brothers—built for menorah parades, parties, and offline listening.',
    audioUrl:
      'https://drive.usercontent.google.com/download?id=1h8PCGVhDb8UAVu9hq5KxsvDv9G5a9rvt&export=download&confirm=t',
    filename: 'Davidov-Brothers-Chanukah-Mashup-5784-320k.mp3',
  },
  {
    id: 'dl-ashi-seper',
    title: 'Light Up the Night! (Chanukah 5785)',
    hebrewTitle: 'לְהָאִיר אֶת הַלַּיְלָה',
    artist: 'Ashi Seper feat. Nachi Forster',
    sourceLabel: 'COLlive · Built-In MP3',
    formatLabel: 'MP3 Audio',
    sizeHint: '8.5 MB · 9:13',
    description:
      'Full high-energy electronic Chanukah dance track hosted directly on the site for instant playback and 1-click MP3 download.',
    audioUrl: '/audio/light-up-the-night-ashi-seper.mp3',
    filename: 'Light-Up-The-Night-Ashi-Seper-5785.mp3',
  },
  {
    id: 'dl-yoni-z',
    title: 'Happy Chanukah (Original)',
    hebrewTitle: 'חֲנֻכָּה שָׂמֵחַ · יוֹנִי Z',
    artist: 'Yoni Z',
    sourceLabel: 'Chabadinfo · Built-In MP3',
    formatLabel: 'MP3 Audio',
    sizeHint: '5.8 MB',
    description:
      'Yoni Z’s upbeat Chanukah hit hosted directly on the site for native in-browser audio playback and 1-click MP3 download.',
    audioUrl: '/audio/yoni-z-happy-chanukah.mp3',
    filename: 'Yoni-Z-Happy-Chanukah.mp3',
  },
  {
    id: 'dl-motti-k',
    title: 'Chanukah Track (Upbeat Party Medley)',
    hebrewTitle: 'מַחֲרוֹזֶת שִׁירֵי חֲנֻכָּה · מוֹטִי K',
    artist: 'Motti K',
    sourceLabel: 'Chabadinfo · Direct Media',
    formatLabel: 'MP4 Media',
    sizeHint: '18.2 MB',
    description:
      'Motti K’s upbeat Chanukah medley straight from Chabadinfo—stream directly inside the player or save the media file.',
    audioUrl:
      'https://chabadinfo.com/wp-content/uploads/2018/12/y2mate.com-k_y1pkZ7yRiRA_360p.mp4',
    filename: 'Motti-K-Chanukah-Track.mp4',
    isVideo: true,
  },
];
