import { useCallback, useEffect, useRef, useState } from 'react';
import { Play, Pause, SkipForward, Music, ArrowRight } from 'lucide-react';
import {
  CHABAD_TRACKS,
  ChabadAudioEngine,
  ChabadTrack,
  InstrumentVoicing,
  TempoMood,
  getTrackDurationSeconds,
} from './audio/chabadMusicEngine';
import { SITE_IMAGES } from './data/chanukahData';
import { SafeImage } from './components/SafeImage';
import { InteractiveMenorah } from './components/InteractiveMenorah';
import { ChabadMusicPlayer } from './components/ChabadMusicPlayer';
import { DailyInspiration } from './components/DailyInspiration';
import { ColoringStudio } from './components/ColoringStudio';
import { ContactFeedback } from './components/ContactFeedback';

export default function App() {
  const engineRef = useRef<ChabadAudioEngine | null>(null);
  const [currentTrack, setCurrentTrack] = useState<ChabadTrack>(CHABAD_TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [totalSec, setTotalSec] = useState<number>(() =>
    getTrackDurationSeconds(CHABAD_TRACKS[0], 'traditional')
  );
  const [energy, setEnergy] = useState<number>(0.25);
  const [sectionLabel, setSectionLabel] = useState<string | undefined>(
    CHABAD_TRACKS[0].notes[0]?.sectionLabel
  );
  const [voicing, setVoicing] = useState<InstrumentVoicing>(CHABAD_TRACKS[0].defaultVoicing);
  const [tempoMood, setTempoMood] = useState<TempoMood>('traditional');
  const [volume, setVolume] = useState<number>(0.72);

  const currentTrackRef = useRef<ChabadTrack>(currentTrack);
  currentTrackRef.current = currentTrack;

  useEffect(() => {
    const engine = new ChabadAudioEngine();
    engineRef.current = engine;

    engine.setCallbacks(
      (prog, elapsed, total, level, label) => {
        setProgress(prog);
        setElapsedSec(elapsed);
        setTotalSec(total);
        setEnergy(level);
        if (label) setSectionLabel(label);
      },
      () => {
        // Advance smoothly to the next track in the repertoire
        const idx = CHABAD_TRACKS.findIndex((t) => t.id === currentTrackRef.current.id);
        const nextTrack = CHABAD_TRACKS[(idx + 1) % CHABAD_TRACKS.length];
        setCurrentTrack(nextTrack);
        setVoicing(nextTrack.defaultVoicing);
        engine.setVoicing(nextTrack.defaultVoicing);
        engine.loadTrack(nextTrack, true);
        setIsPlaying(true);
      }
    );

    engine.loadTrack(CHABAD_TRACKS[0], false);

    return () => {
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

  const handleSelectTrack = useCallback((track: ChabadTrack, autoPlay = true) => {
    setCurrentTrack(track);
    setVoicing(track.defaultVoicing);
    const engine = engineRef.current;
    if (!engine) return;
    engine.setVoicing(track.defaultVoicing);
    engine.loadTrack(track, autoPlay);
    setIsPlaying(autoPlay);
  }, []);

  const handlePlayTrackById = useCallback(
    (trackId: string) => {
      const found = CHABAD_TRACKS.find((t) => t.id === trackId);
      if (found) {
        handleSelectTrack(found, true);
      }
    },
    [handleSelectTrack]
  );

  const handleTogglePlay = useCallback(() => {
    const engine = engineRef.current;
    if (!engine) return;
    if (isPlaying) {
      engine.pause();
      setIsPlaying(false);
    } else {
      engine.play();
      setIsPlaying(true);
    }
  }, [isPlaying]);

  const handlePauseSynth = useCallback(() => {
    engineRef.current?.pause();
    setIsPlaying(false);
  }, []);

  const handlePrevTrack = useCallback(() => {
    const idx = CHABAD_TRACKS.findIndex((t) => t.id === currentTrack.id);
    const prev = CHABAD_TRACKS[(idx - 1 + CHABAD_TRACKS.length) % CHABAD_TRACKS.length];
    handleSelectTrack(prev, isPlaying);
  }, [currentTrack.id, handleSelectTrack, isPlaying]);

  const handleNextTrack = useCallback(() => {
    const idx = CHABAD_TRACKS.findIndex((t) => t.id === currentTrack.id);
    const next = CHABAD_TRACKS[(idx + 1) % CHABAD_TRACKS.length];
    handleSelectTrack(next, isPlaying);
  }, [currentTrack.id, handleSelectTrack, isPlaying]);

  const handleSeek = useCallback((fraction: number) => {
    engineRef.current?.seekToFraction(fraction);
  }, []);

  const handleChangeVoicing = useCallback((nextVoicing: InstrumentVoicing) => {
    setVoicing(nextVoicing);
    engineRef.current?.setVoicing(nextVoicing);
  }, []);

  const handleChangeTempo = useCallback(
    (nextTempo: TempoMood) => {
      setTempoMood(nextTempo);
      engineRef.current?.setTempoMood(nextTempo);
      setTotalSec(getTrackDurationSeconds(currentTrackRef.current, nextTempo));
    },
    []
  );

  const handleChangeVolume = useCallback((vol: number) => {
    setVolume(vol);
    engineRef.current?.setVolume(vol);
  }, []);

  const handlePlayChime = useCallback((step: number) => {
    engineRef.current?.playCandleChime(step);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F6F0] text-[#1C1917]">
      {/* Top Bar Contract: Strict 3-Zone Header (Brand · 4 Nav Links · 1 Primary Action) */}
      <header className="no-print md:sticky md:top-0 z-30 bg-[#F9F6F0]/95 backdrop-blur-sm border-b border-[#E2DBD0]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#top"
            className="font-serif text-xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D3B6E] rounded-xs"
          >
            Ohr Chanukah
          </a>

          {/* Zone 2: 4 Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]"
          >
            <a
              href="#candle-guide"
              className="hover:text-[#1C1917] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Candle Guide
            </a>
            <a
              href="#chabad-music"
              className="hover:text-[#1C1917] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Chabad Music
            </a>
            <a
              href="#daily-inspiration"
              className="hover:text-[#1C1917] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Daily Light
            </a>
            <a
              href="#kids-coloring"
              className="hover:text-[#1C1917] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Kids Coloring
            </a>
            <a
              href="#contact"
              className="hover:text-[#1C1917] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('candle-guide')}
              className="px-4 py-2 text-sm font-medium text-[#F9F6F0] bg-[#1D3B6E] rounded-lg hover:bg-[#13284D] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E]"
            >
              Light Tonight
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Editorial Hero Section (Balanced 2-Column Split) */}
        <section className="no-print pt-12 pb-14 lg:pt-20 lg:pb-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Narrative Column */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs font-medium tracking-widest uppercase text-[#57534E] mb-4">
                  25 Kislev – 2 Tevet · Festival of Lights · Chabad Tradition
                </p>
                <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-serif font-medium text-[#1C1917] leading-[1.1] tracking-tight max-w-xl">
                  Add a Little Light, Dispel Much Darkness
                </h1>
                <p className="mt-5 text-base sm:text-lg text-[#44403C] leading-relaxed max-w-xl">
                  A warm family companion for the eight nights of Chanukah. Follow an interactive
                  straight-branched Rambam Menorah guide, play classic Chabad niggunim, read daily
                  Chassidic reflections, and print coloring worksheets for children.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToSection('candle-guide')}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#F9F6F0] bg-[#1D3B6E] rounded-lg hover:bg-[#13284D] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E]"
                  >
                    Open Lighting Guide
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('chabad-music')}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#1C1917] bg-white border border-[#D6CEBE] rounded-lg hover:bg-[#EFEAE0] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E]"
                  >
                    <Music className="w-4 h-4 text-[#B86F14]" />
                    Listen to Chanukah Music
                  </button>
                </div>

                {/* Mobile Quick Jump Row */}
                <nav
                  aria-label="Section shortcuts"
                  className="mt-7 flex md:hidden flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#57534E]"
                >
                  <a href="#candle-guide" className="hover:text-[#1D3B6E]">Candle Guide</a>
                  <a href="#chabad-music" className="hover:text-[#1D3B6E]">Chabad Music</a>
                  <a href="#daily-inspiration" className="hover:text-[#1D3B6E]">Daily Light</a>
                  <a href="#kids-coloring" className="hover:text-[#1D3B6E]">Kids Coloring</a>
                  <a href="#contact" className="hover:text-[#1D3B6E]">Contact</a>
                </nav>
              </div>

              {/* Right Focal Hero Media Column */}
              <div className="lg:col-span-6 flex flex-col">
                <div className="relative flex-1 rounded-2xl overflow-hidden border border-[#E2DBD0] bg-[#14223B] min-h-[300px] lg:min-h-[420px]">
                  <SafeImage
                    src={SITE_IMAGES.heroMenorah}
                    alt="Antique brass straight-branched Rambam Menorah glowing on a stone windowsill against a twilight blue winter sky"
                    fallbackTitle="The Straight-Branched Rambam Menorah"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="mt-2.5 text-xs font-serif italic text-[#57534E]">
                  Inspired by the straight-branched golden Menorah illustrated by Maimonides (the Rambam).
                </p>
              </div>
            </div>

            {/* Full-Width 4-Column Festival Overview Strip below Hero Split */}
            <div className="mt-14 pt-8 border-t border-[#E2DBD0] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {[
                {
                  num: '01',
                  title: 'Rambam Candle Guide',
                  desc: 'Step-by-step lighting for all 8 nights with Hebrew blessings and Chabad customs.',
                  href: '#candle-guide',
                },
                {
                  num: '02',
                  title: 'Chabad & Upmix Audio',
                  desc: 'YouTube Chanukah Upmix, Chabad.org audio archives, and 5+ minute instrumental niggunim.',
                  href: '#chabad-music',
                },
                {
                  num: '03',
                  title: 'Eight Days of Light',
                  desc: 'Daily Chassidic insights from 25 Kislev through Zot Chanukah with mitzvah actions.',
                  href: '#daily-inspiration',
                },
                {
                  num: '04',
                  title: 'Kids Coloring Sheets',
                  desc: 'Interactive & printable worksheets featuring the Rambam Menorah, dreidel, and oil jug.',
                  href: '#kids-coloring',
                },
              ].map((item) => (
                <a
                  key={item.num}
                  href={item.href}
                  className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D3B6E] rounded-lg"
                >
                  <p className="text-xs font-medium text-[#B86F14] tabular-nums mb-1">
                    {item.num}.
                  </p>
                  <h2 className="text-base font-serif font-medium text-[#1C1917] group-hover:text-[#1D3B6E] transition-colors">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#57534E] leading-relaxed">
                    {item.desc}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Section 1: Interactive Candle Lighting Guide & Printable Blessing Card */}
        <InteractiveMenorah
          onPlayTrack={handlePlayTrackById}
          onPlayChime={handlePlayChime}
        />

        {/* Section 2: Chabad Music Player */}
        <div className="no-print">
          <ChabadMusicPlayer
            currentTrack={currentTrack}
            isPlaying={isPlaying}
            progress={progress}
            elapsedSec={elapsedSec}
            totalSec={totalSec}
            energy={energy}
            sectionLabel={sectionLabel}
            voicing={voicing}
            tempoMood={tempoMood}
            volume={volume}
            onSelectTrack={handleSelectTrack}
            onTogglePlay={handleTogglePlay}
            onPauseSynth={handlePauseSynth}
            onPrev={handlePrevTrack}
            onNext={handleNextTrack}
            onSeek={handleSeek}
            onChangeVoicing={handleChangeVoicing}
            onChangeTempo={handleChangeTempo}
            onChangeVolume={handleChangeVolume}
          />
        </div>

        {/* Section 3: 8 Days Daily Inspiration */}
        <div className="no-print">
          <DailyInspiration />
        </div>

        {/* Section 4: Kids Coloring Book Worksheets (Handles both interactive view and @media print) */}
        <ColoringStudio />

        {/* Section 5: Contact & Feedback Form */}
        <ContactFeedback />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="no-print border-t border-[#E2DBD0] bg-[#F9F6F0] py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-serif text-lg font-medium text-[#1C1917]">
              Ohr Chanukah
            </p>
            <p className="text-xs text-[#57534E] mt-1">
              Wishing you and your family a bright and joyous Chanukah ·{' '}
              <span className="font-hebrew text-sm text-[#1C1917]">חֲנֻכָּה שָׂמֵחַ</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#57534E]">
            <a href="#candle-guide" className="hover:text-[#1C1917] transition-colors">
              Candle Guide
            </a>
            <a href="#chabad-music" className="hover:text-[#1C1917] transition-colors">
              Chabad Music
            </a>
            <a href="#daily-inspiration" className="hover:text-[#1C1917] transition-colors">
              Daily Light
            </a>
            <a href="#kids-coloring" className="hover:text-[#1C1917] transition-colors">
              Kids Coloring
            </a>
            <a href="#contact" className="hover:text-[#1C1917] transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>

      {/* Slim Floating Audio Mini-Bar (Only visible when music is actively playing) */}
      {isPlaying && (
        <div className="no-print fixed bottom-4 right-4 z-40 max-w-sm bg-[#111D36] text-[#F9F6F0] rounded-xl border border-white/15 shadow-lg px-4 py-2.5 flex items-center gap-3">
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label="Pause music"
            className="w-8 h-8 rounded-full bg-[#D98218] text-[#111827] flex items-center justify-center shrink-0 hover:bg-[#E89B2D] transition-colors cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
          <a
            href="#chabad-music"
            className="min-w-0 flex-1 hover:opacity-90 transition-opacity"
          >
            <p className="text-xs font-medium truncate">{currentTrack.title}</p>
            <p className="text-[11px] text-[#CBD5E1] truncate">
              {currentTrack.category}
            </p>
          </a>
          <button
            type="button"
            onClick={handleNextTrack}
            aria-label="Next melody"
            className="p-1.5 text-[#CBD5E1] hover:text-white transition-colors shrink-0 cursor-pointer"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
