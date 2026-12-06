import { useEffect, useMemo, useRef, useState } from 'react';
import { X, BookOpen, ArrowRight, Home, Layers, ScrollText, Search, Sparkles } from 'lucide-react';
import {
  BEGINNER_CHAPTER_IDS,
  CHAPTER_LIST,
  ChapterId,
  ExperienceMode,
  LayoutMode,
  getNavigationCopy,
} from '../data/siteNavigation';
import {
  DAILY_INSIGHTS,
  NUSACH_CONFIGS,
  NUSACH_ORDER,
} from '../data/chanukahData';
import {
  COLLIVE_DANCE_TRACKS,
  YOUTUBE_CHANUKAH_TRACKS,
} from './ChabadMusicPlayer';
import { COLORING_WORKSHEETS } from './ColoringWorksheetsArt';
import { useLanguage } from '../i18n/LanguageContext';
import {
  getLocalizedBlessings,
  getLocalizedCardCopy,
  getLocalizedChabadLaws,
  getLocalizedDailyInsight,
  getLocalizedHaneirot,
  getLocalizedMaozTzur,
  getLocalizedNusachInfo,
  getLocalizedPsalm30,
} from '../i18n/liturgyTranslations';
import { ShareModuleButton } from './ShareModuleButton';

interface TableOfContentsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeChapter: ChapterId;
  experienceMode: ExperienceMode;
  layoutMode: LayoutMode;
  onSelectChapter: (chapter: ChapterId) => void;
  onChangeExperienceMode: (mode: ExperienceMode) => void;
  onChangeLayoutMode: (mode: LayoutMode) => void;
}

interface SearchableEntry {
  id: string;
  kind: 'chapter' | 'content';
  chapterId: Exclude<ChapterId, 'home'>;
  chapterNumber: string;
  chapterTitle: string;
  title: string;
  subtitle: string;
  searchBlob: string;
}

function normalizeForSearch(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    // Strip Latin combining accents & Hebrew nikud/cantillation marks so unvoweled searches match
    .replace(/[\u0300-\u036f\u0591-\u05C7]/g, '')
    .replace(/['"׳״’‘`.,·—–\-()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const CHAPTER_EXTRA_KEYWORDS: Record<Exclude<ChapterId, 'home'>, string> = {
  menorah: 'menorah candles shamash light lighting order nights halacha rambam oil wax mezuzah zmanim times sunset countdown city location what if blew out shabbat travel hotel חנוכיה נרות שמש הדלקה זמנים',
  siddur: 'blessings brachot brochos prayers siddur lehadlik sheasa shehecheyanu haneirot halalu maoz tzur psalm 30 chabad ashkenaz sephardi yemenite night mode wake lock read along coach trainer practice ברכות סידור הנרות הללו מעוז צור',
  card: 'printable blessing card double sided download pdf png html maoz tzur 6 stanzas custom fonts greeting card send a light whatsapp share dedication כרטיס ברכות הדפסה להורדה',
  music: 'music songs dance mixes collive ashi seper mendy kraus shlomo hecht zalmy chanowitz pen of the soul nachi forster berel zucker peretz chein niggun niggunim yeshivish chabad upmix spotify apple mp3 youtube soundcloud audio מוזיקה שירים ניגונים ריקודים',
  daily: 'daily inspiration 8 days chassidus rebbe tanya reflections actions kislev tevet notification schedule checklist print אור יומי חסידות',
  family: 'dreidel sevivon gelt tzedakah maaser nun gimmel hei shin peh story maccabees antiochus trivia quiz family game סביבון סיפור חנוכה חידון טריוויה',
  kitchen: 'recipes kitchen cooking latkes potato sufganiyot doughnuts jelly blintzes cheese dairy focaccia olive oil timer print scaler מתכונים לביבות סופגניות',
  coloring: 'kids coloring book worksheets print blank canvas crayon fill dreidel menorah latkes sufganiyot צביעה ילדים דפי עבודה',
  contact: 'contact email feedback download app zip self host pwa offline install ishapacha770 קשר משוב הורדה',
};

export function TableOfContentsDrawer({
  isOpen,
  onClose,
  activeChapter,
  experienceMode,
  layoutMode,
  onSelectChapter,
  onChangeExperienceMode,
  onChangeLayoutMode,
}: TableOfContentsDrawerProps) {
  const { t, lang, langMeta } = useLanguage();
  const copy = getNavigationCopy(lang);
  const isBeginner = experienceMode === 'beginner';
  const drawerChapters = isBeginner
    ? CHAPTER_LIST.filter((ch) => BEGINNER_CHAPTER_IDS.includes(ch.id))
    : CHAPTER_LIST;
  const [query, setQuery] = useState<string>('');
  const [highlightedIndex, setHighlightedIndex] = useState<number>(0);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  // Reset search when drawer closes; focus input on desktop when drawer opens
  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setHighlightedIndex(0);
      return;
    }
    if (typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches) {
      const id = window.setTimeout(() => searchInputRef.current?.focus(), 40);
      return () => window.clearTimeout(id);
    }
  }, [isOpen]);

  // Build unified index of chapters + real site content
  const searchIndex = useMemo<SearchableEntry[]>(() => {
    const entries: SearchableEntry[] = [];

    const chapterNum = (id: Exclude<ChapterId, 'home'>) =>
      CHAPTER_LIST.find((c) => c.id === id)?.number ?? '01';

    // 1. Chapters
    for (const ch of CHAPTER_LIST) {
      const info = copy.chapters[ch.id];
      entries.push({
        id: `chapter-${ch.id}`,
        kind: 'chapter',
        chapterId: ch.id,
        chapterNumber: ch.number,
        chapterTitle: info.shortTitle,
        title: info.title,
        subtitle: info.subtitle,
        searchBlob: normalizeForSearch(
          `${ch.number} ${info.title} ${info.shortTitle} ${info.subtitle} ${CHAPTER_EXTRA_KEYWORDS[ch.id]}`
        ),
      });
    }

    const cardCopy = getLocalizedCardCopy(lang);
    const localizedLaws = getLocalizedChabadLaws(lang);
    const localizedPsalm30 = getLocalizedPsalm30(lang);
    const localizedMaoz = getLocalizedMaozTzur(lang);

    // 2. Menorah Laws & Customs
    for (const law of localizedLaws) {
      entries.push({
        id: `law-${law.id}`,
        kind: 'content',
        chapterId: 'menorah',
        chapterNumber: chapterNum('menorah'),
        chapterTitle: copy.chapters.menorah.shortTitle,
        title: law.title,
        subtitle: law.summary,
        searchBlob: normalizeForSearch(`${law.title} ${law.summary} ${law.detail}`),
      });
    }

    // 3. Siddur Blessings, Nusach Variants, Haneirot Halalu, Psalm 30, Maoz Tzur
    for (const nId of NUSACH_ORDER) {
      const cfg = NUSACH_CONFIGS[nId];
      const nInfo = getLocalizedNusachInfo(nId, lang);
      const nBlessings = getLocalizedBlessings(nId, lang);
      const nHaneirot = getLocalizedHaneirot(nId, lang);
      entries.push({
        id: `nusach-${nId}`,
        kind: 'content',
        chapterId: 'siddur',
        chapterNumber: chapterNum('siddur'),
        chapterTitle: copy.chapters.siddur.shortTitle,
        title: `${nInfo.label} · ${cardCopy.blessingsHeading}`,
        subtitle: nInfo.customSummary,
        searchBlob: normalizeForSearch(
          `${cfg.label} ${nInfo.label} ${nInfo.shortLabel} ${cfg.hebrewLabel} ${nInfo.customSummary} ${nBlessings
            .map((b) => `${b.title} ${b.subtitle} ${b.transliteration} ${b.translation} ${b.hebrew}`)
            .join(' ')} ${nHaneirot.title} ${nHaneirot.hebrew} ${nHaneirot.transliteration} ${nHaneirot.translation}`
        ),
      });
    }

    entries.push({
      id: 'content-psalm-30',
      kind: 'content',
      chapterId: 'siddur',
      chapterNumber: chapterNum('siddur'),
      chapterTitle: copy.chapters.siddur.shortTitle,
      title: cardCopy.psalm30Heading,
      subtitle: localizedPsalm30.subtitle,
      searchBlob: normalizeForSearch(
        `Psalm 30 Mizmor Shir Chanukat HaBayit ${cardCopy.psalm30Heading} ${localizedPsalm30.subtitle} ${localizedPsalm30.hebrew} ${localizedPsalm30.transliteration} ${localizedPsalm30.translation}`
      ),
    });

    entries.push({
      id: 'content-maoz-tzur',
      kind: 'content',
      chapterId: 'siddur',
      chapterNumber: chapterNum('siddur'),
      chapterTitle: copy.chapters.siddur.shortTitle,
      title: cardCopy.maozFullHeading,
      subtitle: localizedMaoz.subtitle,
      searchBlob: normalizeForSearch(
        `Maoz Tzur Rock of Ages ${cardCopy.maozFullHeading} ${localizedMaoz.subtitle} ${localizedMaoz.stanzas
          .map((s) => `${s.label} ${s.hebrew} ${s.transliteration} ${s.translation}`)
          .join(' ')}`
      ),
    });

    // 4. Printable Blessing Card Features
    entries.push({
      id: 'content-card-studio',
      kind: 'content',
      chapterId: 'card',
      chapterNumber: chapterNum('card'),
      chapterTitle: copy.chapters.card.shortTitle,
      title: `${cardCopy.cardMainTitle} · ${cardCopy.cardLangControlLabel}`,
      subtitle: copy.chapters.card.subtitle,
      searchBlob: normalizeForSearch(
        `printable blessing card double sided single sided full maoz tzur 6 stanzas download png pdf html copy text hebrew french spanish russian english fonts dedication ${cardCopy.cardMainTitle} ${cardCopy.cardLangControlLabel}`
      ),
    });

    // 5. COLlive Chanukah Dance Tracks
    for (const track of COLLIVE_DANCE_TRACKS) {
      entries.push({
        id: `dance-${track.id}`,
        kind: 'content',
        chapterId: 'music',
        chapterNumber: chapterNum('music'),
        chapterTitle: copy.chapters.music.shortTitle,
        title: `${track.title} · Dance Mix`,
        subtitle: track.artist,
        searchBlob: normalizeForSearch(
          `${track.title} ${track.hebrewTitle} ${track.artist} ${track.credits} ${track.description} collive dance mix spotify apple mp3`
        ),
      });
    }

    // 6. YouTube Chanukah & Yeshivish Tracks
    for (const track of YOUTUBE_CHANUKAH_TRACKS) {
      entries.push({
        id: `yt-${track.id}`,
        kind: 'content',
        chapterId: 'music',
        chapterNumber: chapterNum('music'),
        chapterTitle: copy.chapters.music.shortTitle,
        title: track.title,
        subtitle: `${track.artist} · ${track.category}`,
        searchBlob: normalizeForSearch(
          `${track.title} ${track.hebrewTitle ?? ''} ${track.artist} ${track.category} ${track.styleTag} ${track.description}`
        ),
      });
    }

    // 7. Eight Days of Daily Light
    for (const insight of DAILY_INSIGHTS) {
      const loc = getLocalizedDailyInsight(insight.day, lang);
      const dayTitle = t.daily.dayTitles[insight.day] ?? insight.title;
      entries.push({
        id: `daily-${insight.day}`,
        kind: 'content',
        chapterId: 'daily',
        chapterNumber: chapterNum('daily'),
        chapterTitle: copy.chapters.daily.shortTitle,
        title: `${t.daily.dayLabel(insight.day)}: ${dayTitle}`,
        subtitle: `${loc.hebrewDate} · ${loc.subtitle}`,
        searchBlob: normalizeForSearch(
          `Day ${insight.day} ${t.daily.dayLabel(insight.day)} ${loc.hebrewDate} ${insight.title} ${dayTitle} ${loc.subtitle} ${insight.source} ${loc.dailyActionTitle}`
        ),
      });
    }

    // 8. Coloring Worksheets
    for (const sheet of COLORING_WORKSHEETS) {
      entries.push({
        id: `coloring-${sheet.id}`,
        kind: 'content',
        chapterId: 'coloring',
        chapterNumber: chapterNum('coloring'),
        chapterTitle: copy.chapters.coloring.shortTitle,
        title: sheet.title,
        subtitle: `${sheet.subtitle} · ${sheet.ageNote}`,
        searchBlob: normalizeForSearch(
          `${sheet.title} ${sheet.hebrewTitle} ${sheet.subtitle} ${sheet.ageNote} coloring worksheet blank print`
        ),
      });
    }

    // 9. New Interactive Utilities & Family Features
    const extraEntries: Array<{
      id: string;
      chapterId: Exclude<ChapterId, 'home'>;
      title: string;
      subtitle: string;
      keywords: string;
    }> = [
      {
        id: 'util-zmanim',
        chapterId: 'menorah',
        title: 'Local Candle-Lighting Times & Countdown (Zmanim)',
        subtitle: 'City picker, GPS location, 8-night sunset & Shabbat lighting schedule',
        keywords: 'zmanim candle lighting times sunset nightfall countdown city brooklyn jerusalem london paris gps',
      },
      {
        id: 'util-halacha-qa',
        chapterId: 'menorah',
        title: 'Halachic Quick-Check (“What if…?”)',
        subtitle: 'Candle blew out, forgot Shehecheyanu, Erev Shabbat, Havdalah, hotel & travel',
        keywords: 'what if blew out forgot shehecheyanu late erev shabbat motzaei havdalah hotel electric menorah oil wax',
      },
      {
        id: 'util-night-mode',
        chapterId: 'siddur',
        title: 'At the Menorah — Full-Screen Night Reading Mode',
        subtitle: 'High-contrast candlelight blessings with screen wake lock',
        keywords: 'at the menorah night mode full screen dark wake lock blessings phone',
      },
      {
        id: 'util-read-along',
        chapterId: 'siddur',
        title: 'Blessing Read-Along Trainer',
        subtitle: 'Word-by-word slow & normal pace blessing practice coach',
        keywords: 'read along trainer coach practice word by word slow audio pronunciation',
      },
      {
        id: 'util-greeting-card',
        chapterId: 'card',
        title: 'Send a Light — Shareable Greeting Cards',
        subtitle: 'Custom Chanukah greeting PNGs for WhatsApp, text & email',
        keywords: 'send a light greeting card share whatsapp png dedication message',
      },
      {
        id: 'util-dreidel',
        chapterId: 'family',
        title: 'Playable Family Dreidel & Gelt Tzedakah Box',
        subtitle: 'Animated dreidel (Diaspora & Israel), 2–6 players & Ma’aser charity split',
        keywords: 'dreidel game spin gelt tzedakah maaser nun gimmel hei shin peh',
      },
      {
        id: 'util-trivia-story',
        chapterId: 'family',
        title: 'Chanukah Story & Family Trivia Quiz',
        subtitle: '5 illustrated chapters + 12-question Kids, Family & Scholar trivia',
        keywords: 'story maccabees antiochus oil cruse trivia quiz game questions',
      },
      {
        id: 'util-kitchen',
        chapterId: 'kitchen',
        title: 'Printable Chanukah Kitchen Cards',
        subtitle: 'Potato Latkes, Jelly Sufganiyot, Cheese Blintzes & Olive-Oil Focaccia with timers',
        keywords: 'recipes latkes sufganiyot doughnuts blintzes focaccia timer print serving scaler',
      },
    ];

    for (const item of extraEntries) {
      entries.push({
        id: item.id,
        kind: 'content',
        chapterId: item.chapterId,
        chapterNumber: chapterNum(item.chapterId),
        chapterTitle: copy.chapters[item.chapterId].shortTitle,
        title: item.title,
        subtitle: item.subtitle,
        searchBlob: normalizeForSearch(`${item.title} ${item.subtitle} ${item.keywords}`),
      });
    }

    return entries;
  }, [copy, lang, t]);

  const trimmedQuery = query.trim();
  const isSearching = trimmedQuery.length > 0;

  const { matchedChapters, matchedContent, flatResults } = useMemo(() => {
    if (!isSearching) {
      return { matchedChapters: [], matchedContent: [], flatResults: [] as SearchableEntry[] };
    }
    const tokens = normalizeForSearch(trimmedQuery).split(' ').filter(Boolean);
    if (tokens.length === 0) {
      return { matchedChapters: [], matchedContent: [], flatResults: [] as SearchableEntry[] };
    }

    const chapters: SearchableEntry[] = [];
    const content: SearchableEntry[] = [];

    for (const entry of searchIndex) {
      const matchesAll = tokens.every((tok) => entry.searchBlob.includes(tok));
      if (!matchesAll) continue;
      if (entry.kind === 'chapter') {
        chapters.push(entry);
      } else {
        content.push(entry);
      }
    }

    const limitedContent = content.slice(0, 12);
    return {
      matchedChapters: chapters,
      matchedContent: limitedContent,
      flatResults: [...chapters, ...limitedContent],
    };
  }, [isSearching, searchIndex, trimmedQuery]);

  // Keep keyboard highlight within bounds when results change
  useEffect(() => {
    setHighlightedIndex(0);
  }, [trimmedQuery]);

  const handleChoose = (chapter: ChapterId) => {
    onSelectChapter(chapter);
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (query.trim().length > 0) {
          e.preventDefault();
          setQuery('');
          searchInputRef.current?.focus();
        } else {
          onClose();
        }
        return;
      }

      if (!isSearching || flatResults.length === 0) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setHighlightedIndex((prev) => (prev + 1) % flatResults.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setHighlightedIndex((prev) => (prev - 1 + flatResults.length) % flatResults.length);
      } else if (e.key === 'Enter') {
        const chosen = flatResults[highlightedIndex] ?? flatResults[0];
        if (chosen) {
          e.preventDefault();
          onSelectChapter(chosen.chapterId);
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [flatResults, highlightedIndex, isOpen, isSearching, onClose, onSelectChapter, query]);

  if (!isOpen) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-end md:items-stretch justify-start"
      role="dialog"
      aria-modal="true"
      aria-labelledby="toc-drawer-title"
    >
      <div
        className="fixed inset-0 bg-[#111D36]/30 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        className="relative z-10 w-full md:max-w-[400px] max-h-[88dvh] md:max-h-none md:h-full border-t md:border-t-0 md:border-e rounded-t-2xl md:rounded-none shadow-2xl flex flex-col overflow-hidden"
        style={{
          backgroundColor: 'var(--theme-bg, #F9F6F0)',
          borderColor: 'var(--theme-border, #E2DBD0)',
        }}
      >
        {/* Header */}
        <div
          className="px-5 py-4 border-b flex items-center justify-between gap-4 shrink-0"
          style={{ borderColor: 'var(--theme-border, #E2DBD0)' }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className="w-8 h-8 rounded-lg border flex items-center justify-center shrink-0"
              style={{
                backgroundColor: 'var(--theme-surface, #EFEAE0)',
                borderColor: 'var(--theme-border, #E2DBD0)',
                color: 'var(--theme-accent, #1D3B6E)',
              }}
            >
              <BookOpen className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h2
                id="toc-drawer-title"
                className="font-serif text-base font-semibold text-[#1C1917] truncate"
              >
                {copy.tableOfContents}
              </h2>
              <p className="text-[11px] text-[#57534E] truncate">{copy.contentsSubtitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close table of contents"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-[#57534E] hover:text-[#1C1917] hover:bg-black/5 transition-colors cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-[#1D3B6E]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search Input */}
        <div
          className="px-4 py-3 border-b shrink-0"
          style={{ borderColor: 'var(--theme-border, #E2DBD0)' }}
        >
          <div className="relative flex items-center">
            <Search
              className="w-4 h-4 text-[#78716C] absolute start-3 pointer-events-none"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={copy.searchPlaceholder}
              aria-label={copy.searchPlaceholder}
              className="w-full ps-9 pe-9 py-2 min-h-[40px] text-base sm:text-sm bg-white border rounded-xl text-[#1C1917] placeholder:text-[#78716C] focus:outline-none focus:ring-2 focus:ring-[#1D3B6E]/25 focus:border-[#1D3B6E] transition-colors [&::-webkit-search-cancel-button]:hidden"
              style={{ borderColor: 'var(--theme-border, #D6CEBE)' }}
            />
            {isSearching && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  searchInputRef.current?.focus();
                }}
                aria-label={copy.searchClear}
                className="absolute end-1.5 min-w-[32px] min-h-[32px] flex items-center justify-center rounded-lg text-[#78716C] hover:text-[#1C1917] hover:bg-black/5 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <div role="status" aria-live="polite" className="sr-only">
            {isSearching ? `${flatResults.length} results` : ''}
          </div>
        </div>

        {/* Chapters List or Search Results */}
        <nav
          aria-label={copy.tableOfContents}
          className="flex-1 overflow-y-auto px-4 py-4 space-y-1.5"
        >
          {!isSearching ? (
            <>
              {/* Overview / Index */}
              <button
                type="button"
                onClick={() => handleChoose('home')}
                aria-current={activeChapter === 'home' ? 'page' : undefined}
                className={`w-full flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl border text-start transition-colors cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-[#1D3B6E] ${
                  activeChapter === 'home'
                    ? 'bg-white border-[#1D3B6E] shadow-xs'
                    : 'bg-transparent border-transparent hover:bg-white/75 hover:border-[#E2DBD0]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor:
                        activeChapter === 'home'
                          ? 'var(--theme-accent, #1D3B6E)'
                          : 'var(--theme-surface, #EFEAE0)',
                      color: activeChapter === 'home' ? '#F9F6F0' : '#57534E',
                    }}
                  >
                    <Home className="w-3.5 h-3.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#1C1917] truncate">
                      {copy.overviewTitle}
                    </p>
                    <p className="text-xs text-[#57534E] truncate">{copy.overviewSubtitle}</p>
                  </div>
                </div>
                <ArrowRight
                  className={`w-4 h-4 text-[#78716C] shrink-0 ${
                    langMeta.dir === 'rtl' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className="my-2 border-t"
                style={{ borderColor: 'var(--theme-border, #E2DBD0)' }}
              />

              {/* Numbered Chapters */}
              {drawerChapters.map((ch, idx) => {
                const info = copy.chapters[ch.id];
                const isActive = activeChapter === ch.id;
                const displayNumber = isBeginner ? `0${idx + 1}` : ch.number;
                return (
                  <div
                    key={ch.id}
                    className={`w-full flex items-center justify-between gap-1.5 pe-2 rounded-xl border transition-colors ${
                      isActive
                        ? 'bg-white border-[#1D3B6E] shadow-xs'
                        : 'bg-transparent border-transparent hover:bg-white/75 hover:border-[#E2DBD0]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleChoose(ch.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className="flex-1 min-w-0 flex items-start justify-between gap-3 px-3.5 py-3 text-start cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-[#1D3B6E] rounded-xl"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <span
                          className="mt-0.5 text-xs font-mono tabular-nums font-semibold shrink-0 w-6"
                          style={{
                            color: isActive
                              ? 'var(--theme-accent, #1D3B6E)'
                              : 'var(--theme-secondary, #B86F14)',
                          }}
                        >
                          {displayNumber}
                        </span>
                        <div className="min-w-0">
                          <p
                            className={`text-sm font-serif font-medium leading-snug ${
                              isActive ? 'text-[#1C1917]' : 'text-[#292524]'
                            }`}
                          >
                            {info.title}
                          </p>
                          <p className="text-xs text-[#57534E] mt-0.5 leading-relaxed line-clamp-2">
                            {info.subtitle}
                          </p>
                        </div>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 mt-1 shrink-0 transition-transform ${
                          isActive ? 'text-[#1D3B6E]' : 'text-[#A8A29E]'
                        } ${langMeta.dir === 'rtl' ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {!isBeginner && (
                      <ShareModuleButton
                        target={{ chapter: ch.id, anchor: ch.anchorId }}
                        title={info.title}
                        variant="icon"
                        className="shrink-0"
                      />
                    )}
                  </div>
                );
              })}

              {isBeginner && (
                <div
                  className="mt-3 pt-3 border-t px-2 space-y-2"
                  style={{ borderColor: 'var(--theme-border, #E2DBD0)' }}
                >
                  <p className="text-xs text-[#57534E] leading-relaxed">
                    {copy.advancedUnlockNote}
                  </p>
                  <button
                    type="button"
                    onClick={() => onChangeExperienceMode('advanced')}
                    className="w-full inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 py-2 text-xs font-medium rounded-lg border bg-white text-[#1D3B6E] hover:bg-[#1D3B6E] hover:text-[#F9F6F0] transition-colors cursor-pointer"
                    style={{ borderColor: 'var(--theme-border, #D6CEBE)' }}
                  >
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    <span>{copy.switchToAdvanced}</span>
                  </button>
                </div>
              )}
            </>
          ) : flatResults.length === 0 ? (
            <div className="py-10 px-4 text-center space-y-3">
              <p className="text-sm text-[#57534E]">{copy.searchNoResults}</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  searchInputRef.current?.focus();
                }}
                className="inline-flex items-center justify-center px-3.5 py-2 text-xs font-medium rounded-lg border bg-white text-[#1C1917] hover:bg-black/5 transition-colors cursor-pointer"
                style={{ borderColor: 'var(--theme-border, #D6CEBE)' }}
              >
                {copy.searchClear}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {matchedChapters.length > 0 && (
                <div className="space-y-1">
                  <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-[#78716C]">
                    {copy.searchChaptersHeading}
                  </p>
                  {matchedChapters.map((entry, idx) => {
                    const isHighlighted = highlightedIndex === idx;
                    return (
                      <button
                        key={entry.id}
                        type="button"
                        onClick={() => handleChoose(entry.chapterId)}
                        onMouseEnter={() => setHighlightedIndex(idx)}
                        className={`w-full flex items-start justify-between gap-3 px-3.5 py-2.5 rounded-xl border text-start transition-colors cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-[#1D3B6E] ${
                          isHighlighted
                            ? 'bg-white border-[#1D3B6E] shadow-xs'
                            : 'bg-transparent border-transparent hover:bg-white/75'
                        }`}
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <span
                            className="mt-0.5 text-xs font-mono tabular-nums font-semibold shrink-0 w-6"
                            style={{ color: 'var(--theme-secondary, #B86F14)' }}
                          >
                            {entry.chapterNumber}
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-serif font-medium text-[#1C1917] leading-snug">
                              {entry.title}
                            </p>
                            <p className="text-xs text-[#57534E] mt-0.5 line-clamp-2">
                              {entry.subtitle}
                            </p>
                          </div>
                        </div>
                        <ArrowRight
                          className={`w-4 h-4 mt-1 shrink-0 ${
                            isHighlighted ? 'text-[#1D3B6E]' : 'text-[#A8A29E]'
                          } ${langMeta.dir === 'rtl' ? 'rotate-180' : ''}`}
                        />
                      </button>
                    );
                  })}
                </div>
              )}

              {matchedContent.length > 0 && (
                <div className="space-y-1">
                  <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-[#78716C]">
                    {copy.searchContentHeading}
                  </p>
                  {matchedContent.map((entry, contentIdx) => {
                    const globalIdx = matchedChapters.length + contentIdx;
                    const isHighlighted = highlightedIndex === globalIdx;
                    return (
                      <button
                        key={entry.id}
                        type="button"
                        onClick={() => handleChoose(entry.chapterId)}
                        onMouseEnter={() => setHighlightedIndex(globalIdx)}
                        className={`w-full flex items-start justify-between gap-3 px-3.5 py-2.5 rounded-xl border text-start transition-colors cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-[#1D3B6E] ${
                          isHighlighted
                            ? 'bg-white border-[#1D3B6E] shadow-xs'
                            : 'bg-transparent border-transparent hover:bg-white/75'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="text-[11px] text-[#78716C] tabular-nums">
                            {entry.chapterNumber} · {entry.chapterTitle}
                          </p>
                          <p className="text-sm font-medium text-[#1C1917] leading-snug mt-0.5">
                            {entry.title}
                          </p>
                          <p className="text-xs text-[#57534E] mt-0.5 line-clamp-1">
                            {entry.subtitle}
                          </p>
                        </div>
                        <ArrowRight
                          className={`w-4 h-4 mt-1 shrink-0 ${
                            isHighlighted ? 'text-[#1D3B6E]' : 'text-[#A8A29E]'
                          } ${langMeta.dir === 'rtl' ? 'rotate-180' : ''}`}
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </nav>

        {/* Footer: Experience Mode + Quick Page View Switcher */}
        <div
          className="px-4 py-3.5 border-t shrink-0 pb-safe space-y-3"
          style={{
            borderColor: 'var(--theme-border, #E2DBD0)',
            backgroundColor: 'var(--theme-surface, #EFEAE0)',
          }}
        >
          <div>
            <p className="text-[11px] font-medium text-[#57534E] mb-1.5">{copy.modeLabel}</p>
            <div
              className="grid grid-cols-2 gap-1 p-1 bg-white/80 rounded-lg border"
              style={{ borderColor: 'var(--theme-border, #E2DBD0)' }}
              role="group"
              aria-label={copy.modeLabel}
            >
              <button
                type="button"
                onClick={() => onChangeExperienceMode('beginner')}
                aria-pressed={experienceMode === 'beginner'}
                className={`inline-flex items-center justify-center min-h-[36px] px-2 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  experienceMode === 'beginner'
                    ? 'text-[#F9F6F0]'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
                style={
                  experienceMode === 'beginner'
                    ? { backgroundColor: 'var(--theme-accent, #1D3B6E)' }
                    : undefined
                }
              >
                <span className="truncate">{copy.modeBeginner}</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeExperienceMode('advanced')}
                aria-pressed={experienceMode === 'advanced'}
                className={`inline-flex items-center justify-center min-h-[36px] px-2 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  experienceMode === 'advanced'
                    ? 'text-[#F9F6F0]'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
                style={
                  experienceMode === 'advanced'
                    ? { backgroundColor: 'var(--theme-accent, #1D3B6E)' }
                    : undefined
                }
              >
                <span className="truncate">{copy.modeAdvanced}</span>
              </button>
            </div>
          </div>

          {!isBeginner && (
            <div>
              <p className="text-[11px] font-medium text-[#57534E] mb-1.5">{copy.layoutModeTitle}</p>
              <div
                className="grid grid-cols-2 gap-1 p-1 bg-white/80 rounded-lg border"
                style={{ borderColor: 'var(--theme-border, #E2DBD0)' }}
                role="group"
                aria-label={copy.layoutModeTitle}
              >
                <button
                  type="button"
                  onClick={() => onChangeLayoutMode('focused')}
                  aria-pressed={layoutMode === 'focused'}
                  className={`inline-flex items-center justify-center gap-1.5 min-h-[36px] px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    layoutMode === 'focused'
                      ? 'text-[#F9F6F0]'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                  style={
                    layoutMode === 'focused'
                      ? { backgroundColor: 'var(--theme-accent, #1D3B6E)' }
                      : undefined
                  }
                >
                  <Layers className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{copy.layoutFocused}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onChangeLayoutMode('scroll')}
                  aria-pressed={layoutMode === 'scroll'}
                  className={`inline-flex items-center justify-center gap-1.5 min-h-[36px] px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    layoutMode === 'scroll'
                      ? 'text-[#F9F6F0]'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                  style={
                    layoutMode === 'scroll'
                      ? { backgroundColor: 'var(--theme-accent, #1D3B6E)' }
                      : undefined
                  }
                >
                  <ScrollText className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{copy.layoutScroll}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
