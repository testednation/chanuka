import { useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, RotateCcw, Trophy, XCircle, ArrowRight } from 'lucide-react';
import { SITE_IMAGES } from '../data/chanukahData';
import { SafeImage } from './SafeImage';

interface StoryChapter {
  number: string;
  title: string;
  hebrewTitle: string;
  summary: string;
  body: string;
  lesson: string;
  image?: string;
}

const STORY_CHAPTERS: StoryChapter[] = [
  {
    number: '01',
    title: 'Darkness Over Jerusalem',
    hebrewTitle: 'גְּזֵרוֹת יָוָן',
    summary: 'King Antiochus IV bans Torah study, Shabbat, and Jewish observance.',
    body: 'Over 2,100 years ago, the Seleucid ruler Antiochus IV tried not only to rule the Land of Israel, but to erase its spiritual soul. He forbade Shabbat, Rosh Chodesh, and Torah study, and placed idols inside the Holy Temple (Beit HaMikdash).',
    lesson: 'True Jewish continuity begins with guarding the inner light of Torah and mitzvot.',
    image: SITE_IMAGES.chanukahFeast,
  },
  {
    number: '02',
    title: 'Mattityahu & the Five Sons',
    hebrewTitle: 'מַתִּתְיָהוּ וּבָנָיו',
    summary: 'In the quiet village of Modi’in, an elderly Kohen refuses to surrender.',
    body: 'When royal officers arrived in Modi’in demanding an idolatrous sacrifice, Mattityahu the High Priest stepped forward and cried out: “Whoever is for G-d, follow me!” Together with his five sons—led by Yehudah the Maccabee—a small band of devoted Jews stood up for faith.',
    lesson: 'One courageous voice can awaken an entire generation.',
  },
  {
    number: '03',
    title: 'The Few Against the Many',
    hebrewTitle: 'מְעַטִּים בְּיַד רַבִּים',
    summary: 'Against vast armored armies, the Maccabees triumph through faith and courage.',
    body: 'Outnumbered and lightly armed, Yehudah the Maccabee and his brothers prayed before every battle. Against overwhelming odds, the mighty Syrian-Greek legions were defeated and Jerusalem was liberated.',
    lesson: 'In the Al HaNissim prayer we thank G-d for delivering “the mighty into the hands of the weak, and the many into the hands of the few.”',
  },
  {
    number: '04',
    title: 'One Pure Cruse of Oil',
    hebrewTitle: 'פַּךְ שֶׁמֶן אֶחָד',
    summary: 'Searching the defiled Temple, they find a single sealed flask of olive oil.',
    body: 'Entering the Holy Temple on the 25th of Kislev, the Maccabees cleared the sanctuary and fashioned a menorah to rekindle the eternal flame. Every jar of olive oil had been defiled—except one tiny cruse still bearing the unbroken seal of the High Priest, enough for a single day.',
    lesson: 'Even when everything seems dark, there is always an untouched spark of pure oil within.',
    image: SITE_IMAGES.oliveOil,
  },
  {
    number: '05',
    title: 'Eight Days of Miraculous Light',
    hebrewTitle: 'שְׁמוֹנַת יְמֵי חֲנֻכָּה',
    summary: 'The one-day flask burns brightly for eight full days until fresh oil arrives.',
    body: 'Rather than waiting eight days to press new pure olive oil, the Maccabees lit the Menorah immediately with faith. Miraculously, that one-day cruse burned steadily for eight entire days. The sages established Chanukah—“Dedication”—for all generations.',
    lesson: 'We add another flame every single night, teaching that in matters of goodness and holiness, we always ascend.',
    image: SITE_IMAGES.heroMenorah,
  },
];

interface TriviaQuestion {
  id: string;
  level: 'kids' | 'family' | 'scholar';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const TRIVIA_QUESTIONS: TriviaQuestion[] = [
  {
    id: 'q1',
    level: 'kids',
    question: 'What does the Hebrew word “Chanukah” mean?',
    options: ['Celebration', 'Dedication', 'Winter Light', 'Victory'],
    correctIndex: 1,
    explanation: 'Chanukah (חֲנֻכָּה) means “Dedication,” marking the rededication of the Holy Temple in Jerusalem.',
  },
  {
    id: 'q2',
    level: 'kids',
    question: 'How many total candles (including the Shamash) do you need for all 8 nights of Chanukah?',
    options: ['36 candles', '40 candles', '44 candles', '48 candles'],
    correctIndex: 2,
    explanation: '1+2+3+4+5+6+7+8 = 36 Chanukah candles, plus 8 Shamash helper candles = 44 candles in total!',
  },
  {
    id: 'q3',
    level: 'kids',
    question: 'In which direction do we PLACE the candles in the menorah, and which way do we LIGHT them?',
    options: [
      'Place left-to-right, light left-to-right',
      'Place right-to-left, light left-to-right',
      'Place right-to-left, light right-to-left',
      'Any order is the same',
    ],
    correctIndex: 1,
    explanation: 'We place candles from right to left, and kindle them from left to right—honoring tonight’s newest flame first!',
  },
  {
    id: 'q4',
    level: 'kids',
    question: 'On a dreidel outside Israel, what do the letters נ ג ה ש stand for?',
    options: [
      'Nes Gadol Hayah Poh',
      'Nes Gadol Hayah Sham (A Great Miracle Happened There)',
      'Ner Gadol HaShabbat',
      'Nissim Gedolim Hayu',
    ],
    correctIndex: 1,
    explanation: 'In the Diaspora, the letters stand for “Nes Gadol Hayah Sham” — A great miracle happened there. In Israel, Shin (ש) is replaced with Peh (פ) for “Poh” (here).',
  },
  {
    id: 'q5',
    level: 'family',
    question: 'What Hebrew date does Chanukah begin on every year?',
    options: ['15 Kislev', '25 Kislev', '1 Tevet', '10 Tevet'],
    correctIndex: 1,
    explanation: 'Chanukah always begins on the evening of the 25th of Kislev and lasts for eight days.',
  },
  {
    id: 'q6',
    level: 'family',
    question: 'Why are dairy foods (like cheese blintzes or cheesecake) traditionally eaten on Chanukah alongside latkes and sufganiyot?',
    options: [
      'To honor the heroism of Yehudit (Judith)',
      'Because winter was milk harvest season',
      'Only as a modern dessert trend',
      'Because oil was mixed with cream',
    ],
    correctIndex: 0,
    explanation: 'Yehudit bravely fed salty cheese to the enemy general Holofernes to defeat him and inspire the Jewish people.',
  },
  {
    id: 'q7',
    level: 'family',
    question: 'Which blessing is normally recited ONLY on the first night you light the menorah?',
    options: ['Lehadlik Ner Chanukah', 'She’asah Nissim', 'Shehecheyanu', 'Haneirot Halalu'],
    correctIndex: 2,
    explanation: 'Shehecheyanu thanks G-d for bringing us to this special season and is recited on Night 1 (or the first night you light this year).',
  },
  {
    id: 'q8',
    level: 'family',
    question: 'How long must the Chanukah candles burn after nightfall (Tzeit)?',
    options: ['At least 10 minutes', 'At least 30 minutes', 'At least 2 hours', 'Until midnight'],
    correctIndex: 1,
    explanation: 'Candles or oil must be prepared to burn for at least half an hour past nightfall.',
  },
  {
    id: 'q9',
    level: 'scholar',
    question: 'Why does Chabad use a menorah with straight diagonal branches rather than curved semicircular branches?',
    options: [
      'It is easier to polish',
      'Following the Rambam’s (Maimonides) own hand-drawn diagram of the Temple Menorah',
      'It was invented in the 1950s',
      'To hold thicker candles',
    ],
    correctIndex: 1,
    explanation: 'In his Commentary on the Mishnah (Menachot), Rambam explicitly drew the Temple Menorah with straight diagonal branches extending upward from the central stem.',
  },
  {
    id: 'q10',
    level: 'scholar',
    question: 'In the Talmudic debate between Beit Shammai and Beit Hillel about candle counts, whose view do we follow?',
    options: [
      'Beit Shammai (start with 8, decrease to 1)',
      'Beit Hillel (start with 1, increase to 8)',
      'Both on alternating nights',
      'Light 8 every single night',
    ],
    correctIndex: 1,
    explanation: 'We follow Beit Hillel: Ma’alin BaKodesh — “we ascend in matters of holiness,” adding one flame every night.',
  },
  {
    id: 'q11',
    level: 'scholar',
    question: 'Where does Chabad custom place the menorah inside the home?',
    options: [
      'Always on the kitchen counter',
      'In a doorway opposite the Mezuzah (so one is surrounded by mitzvot)',
      'Only in the attic window',
      'Under the dining table',
    ],
    correctIndex: 1,
    explanation: 'Following the Talmud (Shabbat 22a), Chabad places the menorah in a doorway on the left side opposite the Mezuzah on the right, surrounding the doorway with mitzvot.',
  },
  {
    id: 'q12',
    level: 'scholar',
    question: 'What is the famous acrostic hidden in the first letters of the first 5 stanzas of Maoz Tzur?',
    options: ['Yisrael', 'Mordechai (the poet’s name)', 'Chanukah', 'Maccabee'],
    correctIndex: 1,
    explanation: 'The opening letters of the first five stanzas spell מ-ר-ד-כ-י (Mordechai), the medieval Ashkenazi paytan (poet) who composed the hymn.',
  },
];

export function ChanukahStoryTrivia({ initialView = 'story' }: { initialView?: 'story' | 'trivia' }) {
  const [view, setView] = useState<'story' | 'trivia'>(initialView);
  const [activeChapterIdx, setActiveChapterIdx] = useState<number>(0);

  // Trivia state
  const [levelFilter, setLevelFilter] = useState<'all' | 'kids' | 'family' | 'scholar'>('all');
  const [qIndex, setQIndex] = useState<number>(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [score, setScore] = useState<number>(0);
  const [answeredCount, setAnsweredCount] = useState<number>(0);

  const deck = useMemo(
    () =>
      levelFilter === 'all'
        ? TRIVIA_QUESTIONS
        : TRIVIA_QUESTIONS.filter((q) => q.level === levelFilter),
    [levelFilter]
  );

  const activeQ = deck[qIndex];
  const isFinished = qIndex >= deck.length;

  const handleSelectOption = (idx: number) => {
    if (selectedOpt !== null || !activeQ) return;
    setSelectedOpt(idx);
    setAnsweredCount((c) => c + 1);
    if (idx === activeQ.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedOpt(null);
    setQIndex((i) => i + 1);
  };

  const handleRestartTrivia = (nextLevel?: 'all' | 'kids' | 'family' | 'scholar') => {
    if (nextLevel) setLevelFilter(nextLevel);
    setQIndex(0);
    setSelectedOpt(null);
    setScore(0);
    setAnsweredCount(0);
  };

  const chapter = STORY_CHAPTERS[activeChapterIdx] ?? STORY_CHAPTERS[0];

  return (
    <div className="space-y-6">
      {/* Sub-mode Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 bg-[#EFEAE0] rounded-xl border border-[#E2DBD0]">
          <button
            type="button"
            onClick={() => setView('story')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors cursor-pointer ${
              view === 'story' ? 'bg-[#1D3B6E] text-[#F9F6F0]' : 'text-[#44403C] hover:text-[#1C1917]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Illustrated Story (5 Chapters)</span>
          </button>
          <button
            type="button"
            onClick={() => setView('trivia')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors cursor-pointer ${
              view === 'trivia' ? 'bg-[#1D3B6E] text-[#F9F6F0]' : 'text-[#44403C] hover:text-[#1C1917]'
            }`}
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>Family Chanukah Trivia</span>
          </button>
        </div>

        {view === 'trivia' && (
          <div className="flex items-center gap-1 p-1 bg-[#EFEAE0] rounded-lg border border-[#E2DBD0] text-xs">
            {(['all', 'kids', 'family', 'scholar'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => handleRestartTrivia(lvl)}
                className={`px-2.5 py-1 rounded-md font-medium capitalize cursor-pointer transition-colors ${
                  levelFilter === lvl ? 'bg-white text-[#1D3B6E] shadow-xs' : 'text-[#57534E]'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* VIEW 1: ILLUSTRATED STORY */}
      {view === 'story' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Chapter List (4 cols) */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-[#E2DBD0] divide-y divide-[#EFEAE0] overflow-hidden">
            {STORY_CHAPTERS.map((ch, idx) => {
              const active = idx === activeChapterIdx;
              return (
                <button
                  key={ch.number}
                  type="button"
                  onClick={() => setActiveChapterIdx(idx)}
                  className={`w-full px-4 py-3.5 text-start transition-colors cursor-pointer flex items-baseline gap-3 ${
                    active ? 'bg-[#1D3B6E] text-[#F9F6F0]' : 'bg-white hover:bg-[#F9F6F0] text-[#1C1917]'
                  }`}
                >
                  <span
                    className={`font-mono text-xs font-semibold tabular-nums shrink-0 ${
                      active ? 'text-[#FDE68A]' : 'text-[#B86F14]'
                    }`}
                  >
                    {ch.number}
                  </span>
                  <div className="min-w-0">
                    <p className="font-serif text-sm font-medium leading-snug">{ch.title}</p>
                    <p
                      className={`text-xs mt-0.5 line-clamp-1 ${
                        active ? 'text-[#CBD5E1]' : 'text-[#57534E]'
                      }`}
                    >
                      {ch.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Reading Pane (8 cols) */}
          <article className="lg:col-span-8 bg-white rounded-2xl border border-[#E2DBD0] overflow-hidden">
            {chapter.image && (
              <div className="h-52 sm:h-64 bg-[#14223B] overflow-hidden">
                <SafeImage
                  src={chapter.image}
                  alt={chapter.title}
                  fallbackTitle={chapter.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-xs font-mono font-semibold text-[#B86F14]">
                  CHAPTER {chapter.number} OF 0{STORY_CHAPTERS.length}
                </span>
                <span className="font-hebrew text-lg text-[#1D3B6E]" dir="rtl">
                  {chapter.hebrewTitle}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-serif font-medium text-[#1C1917]">
                {chapter.title}
              </h3>

              <p className="text-base text-[#292524] leading-[1.8]">{chapter.body}</p>

              <div className="p-4 rounded-xl bg-[#F9F6F0] border border-[#E2DBD0]">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B86F14]">
                  By the Menorah Reflection
                </p>
                <p className="mt-1 text-sm font-serif italic text-[#1C1917] leading-relaxed">
                  {chapter.lesson}
                </p>
              </div>

              <div className="pt-2 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveChapterIdx((i) => Math.max(0, i - 1))}
                  disabled={activeChapterIdx === 0}
                  className="px-3.5 py-2 text-xs font-medium rounded-lg border border-[#D6CEBE] text-[#44403C] hover:text-[#1C1917] disabled:opacity-40 cursor-pointer"
                >
                  Previous Chapter
                </button>
                {activeChapterIdx < STORY_CHAPTERS.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setActiveChapterIdx((i) => i + 1)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] cursor-pointer"
                  >
                    <span>Next Chapter</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setView('trivia')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-[#D98218] text-[#111827] hover:bg-[#E89B2D] cursor-pointer"
                  >
                    <Trophy className="w-3.5 h-3.5" />
                    <span>Play Family Trivia</span>
                  </button>
                )}
              </div>
            </div>
          </article>
        </div>
      )}

      {/* VIEW 2: FAMILY TRIVIA QUIZ */}
      {view === 'trivia' && (
        <div className="bg-white rounded-2xl border border-[#E2DBD0] overflow-hidden max-w-3xl">
          {isFinished ? (
            <div className="p-8 sm:p-10 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#FEF3C7] text-[#B86F14] flex items-center justify-center mx-auto">
                <Trophy className="w-6 h-6" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-medium text-[#1C1917]">
                Chanukah Trivia Complete!
              </h3>
              <p className="text-lg font-mono font-semibold text-[#1D3B6E] tabular-nums">
                Score: {score} / {deck.length}
              </p>
              <p className="text-sm text-[#57534E] max-w-md mx-auto">
                {score === deck.length
                  ? 'Luminous! You mastered every Chanukah question around the table.'
                  : score >= Math.ceil(deck.length * 0.7)
                  ? 'Wonderful job! Your family knows the story and customs of Chanukah well.'
                  : 'Great round — every question adds a little more light to the evening!'}
              </p>
              <button
                type="button"
                onClick={() => handleRestartTrivia()}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-xl bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Play Again</span>
              </button>
            </div>
          ) : (
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between gap-4 text-xs text-[#57534E]">
                <span className="font-mono tabular-nums font-semibold text-[#B86F14]">
                  QUESTION {qIndex + 1} OF {deck.length} · {activeQ.level.toUpperCase()}
                </span>
                <span className="font-mono tabular-nums font-semibold text-[#1D3B6E]">
                  Score: {score} / {answeredCount}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-serif font-medium text-[#1C1917] leading-snug">
                {activeQ.question}
              </h3>

              <div className="space-y-2.5">
                {activeQ.options.map((opt, idx) => {
                  const isPicked = selectedOpt === idx;
                  const isCorrect = idx === activeQ.correctIndex;
                  const revealed = selectedOpt !== null;

                  let styleClass =
                    'bg-white border-[#E2DBD0] text-[#1C1917] hover:border-[#1D3B6E] hover:bg-[#F9F6F0]';
                  if (revealed) {
                    if (isCorrect) {
                      styleClass = 'bg-[#ECFDF5] border-[#15803D] text-[#14532D] font-medium';
                    } else if (isPicked) {
                      styleClass = 'bg-[#FEF2F2] border-[#B91C1C] text-[#7F1D1D]';
                    } else {
                      styleClass = 'bg-[#F9F6F0]/60 border-[#EFEAE0] text-[#78716C]';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={revealed}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full px-4 py-3.5 rounded-xl border text-start text-sm transition-colors flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${styleClass}`}
                    >
                      <span>{opt}</span>
                      {revealed && isCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" />
                      )}
                      {revealed && isPicked && !isCorrect && (
                        <XCircle className="w-4 h-4 text-[#B91C1C] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOpt !== null && (
                <div className="p-4 rounded-xl bg-[#F9F6F0] border border-[#E2DBD0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs sm:text-sm text-[#292524] leading-relaxed">
                    {activeQ.explanation}
                  </p>
                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{qIndex + 1 >= deck.length ? 'See Score' : 'Next Question'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
