import { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChefHat,
  Clock,
  Pause,
  Play,
  Printer,
  RotateCcw,
  Timer,
} from 'lucide-react';
import { ShareModuleButton } from './ShareModuleButton';

interface RecipeIngredient {
  amount?: number;
  unit?: string;
  item: string;
}

interface RecipeStep {
  text: string;
  timerMinutes?: number;
  timerLabel?: string;
}

interface ChanukahRecipe {
  id: string;
  title: string;
  hebrewTitle: string;
  kosherTag: 'Parve' | 'Dairy';
  baseServings: number;
  servingsUnit: string;
  prepTime: string;
  cookTime: string;
  customNote: string;
  ingredients: RecipeIngredient[];
  steps: RecipeStep[];
}

const CHANUKAH_RECIPES: ChanukahRecipe[] = [
  {
    id: 'latkes',
    title: 'Crispy Golden Potato Latkes',
    hebrewTitle: 'לְבִיבוֹת תַּפּוּחֵי אֲדָמָה',
    kosherTag: 'Parve',
    baseServings: 16,
    servingsUnit: 'latkes',
    prepTime: '20 min',
    cookTime: '20 min',
    customNote: 'Fried in oil to commemorate the miracle of the Temple oil cruse.',
    ingredients: [
      { amount: 2, unit: 'lbs', item: 'Russet (baking) potatoes, peeled' },
      { amount: 1, unit: 'large', item: 'yellow onion, peeled' },
      { amount: 2, unit: 'large', item: 'eggs, lightly beaten' },
      { amount: 0.5, unit: 'cup', item: 'matzo meal or all-purpose flour' },
      { amount: 1.5, unit: 'tsp', item: 'kosher salt' },
      { amount: 0.5, unit: 'tsp', item: 'freshly cracked black pepper' },
      { amount: 0.75, unit: 'cup', item: 'neutral oil (or light olive oil) for frying' },
    ],
    steps: [
      {
        text: 'Coarsely grate the potatoes and onion into a clean kitchen towel. Twist tightly over a bowl and squeeze out as much liquid as possible.',
      },
      {
        text: 'Let the squeezed potato liquid sit for 2 minutes, then carefully pour off the watery top, keeping the white potato starch at the bottom of the bowl.',
        timerMinutes: 2,
        timerLabel: 'Starch Settle',
      },
      {
        text: 'Toss the grated potatoes and onion with the reserved potato starch, beaten eggs, matzo meal, salt, and pepper until just combined.',
      },
      {
        text: 'Heat ¼ inch of oil in a heavy skillet over medium-high heat until shimmering. Drop heaped tablespoons of batter and flatten gently.',
      },
      {
        text: 'Fry 3–4 minutes per side until deeply golden and crisp around the lacy edges. Drain on paper towels and serve warm with applesauce or sour cream.',
        timerMinutes: 4,
        timerLabel: 'Fry First Side',
      },
    ],
  },
  {
    id: 'sufganiyot',
    title: 'Classic Jelly Sufganiyot',
    hebrewTitle: 'סֻפְגָּנִיּוֹת רִבָּה',
    kosherTag: 'Parve',
    baseServings: 12,
    servingsUnit: 'doughnuts',
    prepTime: '30 min + rise',
    cookTime: '15 min',
    customNote: 'Pillowy Israeli Chanukah doughnuts filled with warm strawberry jam.',
    ingredients: [
      { amount: 3, unit: 'cups', item: 'all-purpose flour' },
      { amount: 2.25, unit: 'tsp', item: 'instant dry yeast (1 packet)' },
      { amount: 0.25, unit: 'cup', item: 'granulated sugar' },
      { amount: 0.5, unit: 'tsp', item: 'fine sea salt' },
      { amount: 0.75, unit: 'cup', item: 'warm water (or warm milk for dairy)' },
      { amount: 2, unit: 'large', item: 'egg yolks' },
      { amount: 3, unit: 'tbsp', item: 'neutral oil (plus oil for deep frying)' },
      { amount: 0.75, unit: 'cup', item: 'smooth strawberry or raspberry jam' },
      { amount: 0.25, unit: 'cup', item: 'powdered sugar for dusting' },
    ],
    steps: [
      {
        text: 'Whisk warm water, yeast, and 1 tablespoon sugar. Let stand 5 minutes until foamy.',
        timerMinutes: 5,
        timerLabel: 'Bloom Yeast',
      },
      {
        text: 'Knead in flour, remaining sugar, salt, egg yolks, and 3 tbsp oil for 6–8 minutes until smooth and supple. Cover and let rise in a warm spot until doubled.',
        timerMinutes: 60,
        timerLabel: 'First Rise',
      },
      {
        text: 'Roll dough to ½-inch thickness, cut into 2.5-inch rounds, place on parchment squares, and let rise until puffy.',
        timerMinutes: 25,
        timerLabel: 'Second Rise',
      },
      {
        text: 'Fry in 350°F (175°C) oil for 2 minutes per side until golden with a pale center ring. Cool slightly, pipe in jam, and dust generously with powdered sugar.',
        timerMinutes: 2,
        timerLabel: 'Fry Side',
      },
    ],
  },
  {
    id: 'blintzes',
    title: 'Sweet Cheese Chanukah Blintzes',
    hebrewTitle: 'חֲבִיתִיּוֹת גְּבִינָה',
    kosherTag: 'Dairy',
    baseServings: 10,
    servingsUnit: 'blintzes',
    prepTime: '20 min',
    cookTime: '25 min',
    customNote: 'Traditional dairy dish honoring the heroism of Yehudit during Chanukah.',
    ingredients: [
      { amount: 1, unit: 'cup', item: 'all-purpose flour' },
      { amount: 1.25, unit: 'cups', item: 'whole milk' },
      { amount: 3, unit: 'large', item: 'eggs (2 for crepes, 1 yolk for filling)' },
      { amount: 2, unit: 'tbsp', item: 'melted butter (plus extra for pan)' },
      { amount: 1, unit: 'lb', item: 'farmer’s cheese or drained whole-milk ricotta' },
      { amount: 4, unit: 'oz', item: 'softened cream cheese' },
      { amount: 0.33, unit: 'cup', item: 'sugar' },
      { amount: 1, unit: 'tsp', item: 'pure vanilla extract & pinch of lemon zest' },
    ],
    steps: [
      {
        text: 'Blend flour, milk, 2 eggs, melted butter, and a pinch of salt until silky smooth. Rest batter for 15 minutes.',
        timerMinutes: 15,
        timerLabel: 'Rest Batter',
      },
      {
        text: 'Beat farmer’s cheese, cream cheese, 1 egg yolk, sugar, vanilla, and lemon zest until creamy.',
      },
      {
        text: 'Swirl 3 tablespoons batter into a lightly buttered 8-inch skillet and cook 1 minute until set (do not flip). Repeat for all crepes.',
        timerMinutes: 1,
        timerLabel: 'Crepe Cook',
      },
      {
        text: 'Spoon 2 tablespoons filling onto the cooked side of each crepe, fold edges inward, and roll tightly.',
      },
      {
        text: 'Pan-fry seam-side down in butter over medium heat for 3 minutes per side until golden and crisp.',
        timerMinutes: 3,
        timerLabel: 'Golden Crisp',
      },
    ],
  },
  {
    id: 'focaccia',
    title: 'Olive-Oil & Za’atar Chanukah Focaccia',
    hebrewTitle: 'פּוֹקָאצַ׳ת שֶׁמֶן זַיִת וְזַעְתַּר',
    kosherTag: 'Parve',
    baseServings: 12,
    servingsUnit: 'squares',
    prepTime: '20 min + rise',
    cookTime: '22 min',
    customNote: 'Celebrates pure Mediterranean olive oil with fragrant Jerusalem herbs.',
    ingredients: [
      { amount: 3.5, unit: 'cups', item: 'bread flour or all-purpose flour' },
      { amount: 1.5, unit: 'cups', item: 'warm water' },
      { amount: 2, unit: 'tsp', item: 'instant yeast' },
      { amount: 1.5, unit: 'tsp', item: 'kosher salt (plus flaky sea salt for top)' },
      { amount: 0.5, unit: 'cup', item: 'extra-virgin olive oil (divided)' },
      { amount: 2, unit: 'tbsp', item: 'za’atar & fresh rosemary leaves' },
    ],
    steps: [
      {
        text: 'Stir warm water, yeast, 2 tbsp olive oil, flour, and kosher salt into a shaggy sticky dough. Cover and let rise until doubled.',
        timerMinutes: 60,
        timerLabel: 'Dough Rise',
      },
      {
        text: 'Coat a 9×13-inch pan with 4 tbsp olive oil, stretch dough gently to corners, and proof 30 minutes until bubbly.',
        timerMinutes: 30,
        timerLabel: 'Pan Proof',
      },
      {
        text: 'Drizzle remaining olive oil over top, dimple deeply with fingertips, scatter za’atar, rosemary, and flaky salt. Bake at 425°F (220°C) until golden crisp.',
        timerMinutes: 22,
        timerLabel: 'Bake Focaccia',
      },
    ],
  },
];

function formatScaledAmount(amount: number, multiplier: number): string {
  const value = amount * multiplier;
  const whole = Math.floor(value);
  const rem = value - whole;

  const fractions: Array<[number, string]> = [
    [0, ''],
    [0.25, '¼'],
    [0.33, '⅓'],
    [0.5, '½'],
    [0.67, '⅔'],
    [0.75, '¾'],
    [1, ''],
  ];

  let closest = fractions[0];
  let bestDiff = Infinity;
  for (const frac of fractions) {
    const d = Math.abs(rem - frac[0]);
    if (d < bestDiff) {
      bestDiff = d;
      closest = frac;
    }
  }

  if (closest[0] === 1) return String(whole + 1);
  if (whole === 0 && closest[1]) return closest[1];
  if (closest[1]) return `${whole} ${closest[1]}`;
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

interface ActiveTimer {
  id: string;
  label: string;
  totalSec: number;
  remainingSec: number;
  running: boolean;
  done: boolean;
}

function playKitchenBell(ctxRef: { current: AudioContext | null }) {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    if (!ctxRef.current) ctxRef.current = new AudioCtx();
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});

    [0, 0.25, 0.5].forEach((offset, idx) => {
      const now = ctx.currentTime + offset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(idx === 2 ? 1046.5 : 880, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.08, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.38);
    });
  } catch {
    // Ignore audio errors
  }
}

interface ChanukahKitchenProps {
  requestedRecipeId?: string | null;
}

export function ChanukahKitchen({ requestedRecipeId }: ChanukahKitchenProps = {}) {
  const [selectedId, setSelectedId] = useState<string>(() => {
    if (requestedRecipeId && CHANUKAH_RECIPES.some((r) => r.id === requestedRecipeId)) {
      return requestedRecipeId;
    }
    return CHANUKAH_RECIPES[0].id;
  });
  const [scale, setScale] = useState<number>(1);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [timers, setTimers] = useState<ActiveTimer[]>([]);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (requestedRecipeId && CHANUKAH_RECIPES.some((r) => r.id === requestedRecipeId)) {
      setSelectedId(requestedRecipeId);
    }
  }, [requestedRecipeId]);

  const recipe = CHANUKAH_RECIPES.find((r) => r.id === selectedId) ?? CHANUKAH_RECIPES[0];

  // 1-second timer loop
  useEffect(() => {
    const hasRunning = timers.some((t) => t.running);
    if (!hasRunning) return;
    const id = window.setInterval(() => {
      setTimers((prev) =>
        prev.map((tm) => {
          if (!tm.running) return tm;
          if (tm.remainingSec <= 1) {
            playKitchenBell(audioCtxRef);
            return { ...tm, remainingSec: 0, running: false, done: true };
          }
          return { ...tm, remainingSec: tm.remainingSec - 1 };
        })
      );
    }, 1000);
    return () => window.clearInterval(id);
  }, [timers]);

  const handleStartStepTimer = (label: string, minutes: number) => {
    const timerId = `${recipe.id}-${label}`;
    const totalSec = Math.round(minutes * 60);
    setTimers((prev) => {
      const existing = prev.find((t) => t.id === timerId);
      if (existing) {
        return prev.map((t) =>
          t.id === timerId
            ? {
                ...t,
                remainingSec: t.remainingSec === 0 ? totalSec : t.remainingSec,
                running: true,
                done: false,
              }
            : t
        );
      }
      return [...prev, { id: timerId, label, totalSec, remainingSec: totalSec, running: true, done: false }];
    });
  };

  const handlePrintRecipe = () => {
    if (typeof window === 'undefined') return;
    document.body.dataset.printTarget = 'recipe-card';
    const cleanup = () => {
      if (document.body.dataset.printTarget === 'recipe-card') {
        delete document.body.dataset.printTarget;
      }
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    window.print();
    window.setTimeout(cleanup, 3500);
  };

  const formatClock = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <>
      <section
        id="chanukah-kitchen"
        className="no-print py-10 sm:py-14 lg:py-20 border-t border-[#E2DBD0] scroll-mt-4 md:scroll-mt-16"
        aria-labelledby="kitchen-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <p className="text-[11px] sm:text-xs font-medium tracking-widest uppercase text-[#57534E] mb-2">
                PRINTABLE CHANUKAH KITCHEN CARDS · OIL &amp; DAIRY CUSTOMS
              </p>
              <h2
                id="kitchen-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-serif font-medium text-[#1C1917] tracking-tight"
              >
                Festive Chanukah Kitchen
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#57534E] leading-relaxed">
                Scale servings effortlessly, start step timers right on your counter, and print clean one-page archival recipe cards.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-auto">
              <ShareModuleButton
                target={{ chapter: 'kitchen', recipe: recipe.id, anchor: 'chanukah-kitchen' }}
                title={recipe.title}
                label="Share Recipe"
                className="min-h-[44px] px-3.5 rounded-xl"
              />
              <button
                type="button"
                onClick={handlePrintRecipe}
                className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] py-2 text-xs sm:text-sm font-medium rounded-xl bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Print Recipe Card</span>
              </button>
            </div>
          </div>

          {/* Recipe Selector Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
            {CHANUKAH_RECIPES.map((r) => {
              const active = r.id === recipe.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setSelectedId(r.id)}
                  className={`p-4 rounded-xl border text-start transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1D3B6E] text-[#F9F6F0] border-[#1D3B6E]'
                      : 'bg-white text-[#1C1917] border-[#E2DBD0] hover:border-[#1D3B6E]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className={active ? 'text-[#FDE68A] font-medium' : 'text-[#B86F14] font-medium'}>
                      {r.kosherTag}
                    </span>
                    <span className={active ? 'text-[#CBD5E1]' : 'text-[#78716C]'}>
                      {r.cookTime}
                    </span>
                  </div>
                  <p className="font-serif text-base font-medium mt-1 leading-snug">{r.title}</p>
                  <p
                    dir="rtl"
                    className={`font-hebrew text-xs mt-1 ${active ? 'text-[#CBD5E1]' : 'text-[#57534E]'}`}
                  >
                    {r.hebrewTitle}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Kitchen Timers Tray */}
          {timers.length > 0 && (
            <div className="mb-6 p-4 rounded-2xl bg-[#111D36] text-[#FBF8F1] flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#F5C451] me-2">
                <Timer className="w-4 h-4" />
                <span>Kitchen Timers</span>
              </div>
              {timers.map((tm) => (
                <div
                  key={tm.id}
                  className={`flex items-center gap-2.5 px-3 py-1.5 rounded-lg border text-xs ${
                    tm.done
                      ? 'bg-[#D98218] text-[#111827] border-[#FDE68A] font-semibold'
                      : 'bg-white/10 text-white border-white/15'
                  }`}
                >
                  <span>{tm.label}</span>
                  <span className="font-mono tabular-nums text-sm font-semibold">
                    {tm.done ? 'Done!' : formatClock(tm.remainingSec)}
                  </span>
                  {!tm.done && (
                    <button
                      type="button"
                      onClick={() =>
                        setTimers((prev) =>
                          prev.map((x) => (x.id === tm.id ? { ...x, running: !x.running } : x))
                        )
                      }
                      aria-label={tm.running ? 'Pause timer' : 'Resume timer'}
                      className="p-1 rounded hover:bg-white/15 cursor-pointer"
                    >
                      {tm.running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      setTimers((prev) =>
                        prev.map((x) =>
                          x.id === tm.id
                            ? { ...x, remainingSec: x.totalSec, running: false, done: false }
                            : x
                        )
                      )
                    }
                    aria-label="Reset timer"
                    className="p-1 rounded hover:bg-white/15 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setTimers((prev) => prev.filter((x) => x.id !== tm.id))}
                    aria-label="Dismiss timer"
                    className="text-[11px] opacity-80 hover:opacity-100 cursor-pointer ps-1"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Editorial Recipe Card Workspace */}
          <div className="bg-white rounded-2xl border border-[#E2DBD0] overflow-hidden">
            {/* Masthead */}
            <div className="px-5 sm:px-8 py-6 bg-[#F9F6F0]/80 border-b border-[#E2DBD0] flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                  <span className="font-semibold text-[#B86F14]">{recipe.kosherTag}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> Prep {recipe.prepTime}
                  </span>
                  <span>·</span>
                  <span>Cook {recipe.cookTime}</span>
                  <span>·</span>
                  <span className="font-medium text-[#1D3B6E] tabular-nums">
                    Yields ~{Math.round(recipe.baseServings * scale)} {recipe.servingsUnit}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif font-medium text-[#1C1917] mt-1">
                  {recipe.title}
                </h3>
                <p className="text-xs sm:text-sm font-serif italic text-[#57534E] mt-1">
                  {recipe.customNote}
                </p>
              </div>

              {/* Serving Scaler */}
              <div className="flex flex-col sm:items-end gap-1.5">
                <span className="text-[11px] font-medium text-[#57534E]">Batch Size</span>
                <div className="inline-flex p-1 bg-[#EFEAE0] rounded-lg border border-[#E2DBD0] gap-1">
                  {[0.5, 1, 2, 3].map((mult) => (
                    <button
                      key={mult}
                      type="button"
                      onClick={() => setScale(mult)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md tabular-nums cursor-pointer transition-colors ${
                        scale === mult
                          ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                          : 'text-[#44403C] hover:text-[#1C1917]'
                      }`}
                    >
                      {mult}×
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Ingredients & Instructions */}
            <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Ingredients Column (5 cols) */}
              <div className="lg:col-span-5 space-y-4">
                <h4 className="font-serif text-lg font-medium text-[#1C1917] flex items-center gap-2 pb-2 border-b border-[#EFEAE0]">
                  <ChefHat className="w-4 h-4 text-[#B86F14]" />
                  <span>Ingredients</span>
                </h4>
                <ul className="space-y-2.5">
                  {recipe.ingredients.map((ing, idx) => {
                    const key = `${recipe.id}-${idx}`;
                    const checked = Boolean(checkedItems[key]);
                    return (
                      <li key={key}>
                        <button
                          type="button"
                          onClick={() =>
                            setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }))
                          }
                          className="w-full flex items-start gap-2.5 text-start text-sm cursor-pointer group"
                        >
                          <span
                            className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                              checked
                                ? 'bg-[#1D3B6E] border-[#1D3B6E] text-white'
                                : 'border-[#C7BFB2] bg-white group-hover:border-[#1D3B6E]'
                            }`}
                          >
                            {checked && <Check className="w-3 h-3" />}
                          </span>
                          <span className={checked ? 'line-through text-[#A8A29E]' : 'text-[#292524]'}>
                            {ing.amount !== undefined && (
                              <strong className="font-semibold text-[#1C1917] tabular-nums">
                                {formatScaledAmount(ing.amount, scale)}{' '}
                                {ing.unit ? `${ing.unit} ` : ''}
                              </strong>
                            )}
                            {ing.item}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Steps Column (7 cols) */}
              <div className="lg:col-span-7 space-y-4">
                <h4 className="font-serif text-lg font-medium text-[#1C1917] pb-2 border-b border-[#EFEAE0]">
                  Method &amp; Step Timers
                </h4>
                <ol className="space-y-4">
                  {recipe.steps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-3.5">
                      <span className="w-6 h-6 rounded-full bg-[#EFEAE0] text-[#1D3B6E] font-mono text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                        {idx + 1}
                      </span>
                      <div className="space-y-2 flex-1">
                        <p className="text-sm sm:text-base text-[#292524] leading-relaxed">
                          {step.text}
                        </p>
                        {step.timerMinutes && step.timerLabel && (
                          <button
                            type="button"
                            onClick={() =>
                              handleStartStepTimer(step.timerLabel!, step.timerMinutes!)
                            }
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-[#D6CEBE] bg-[#F9F6F0] text-[#1D3B6E] hover:border-[#1D3B6E] transition-colors cursor-pointer"
                          >
                            <Timer className="w-3.5 h-3.5 text-[#B86F14]" />
                            <span>
                              Start {step.timerMinutes}-min timer ({step.timerLabel})
                            </span>
                          </button>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Clean 1-Page Printable Archival Kitchen Card */}
      <section className="hidden print-recipe-card bg-white text-[#1C1917]">
        <div className="max-w-[7.2in] mx-auto p-4 border-2 border-[#1C1917]">
          <div className="pb-3 border-b border-[#1C1917] flex items-baseline justify-between gap-4">
            <div>
              <p className="text-[8pt] uppercase tracking-[0.14em] text-[#57534E] font-semibold">
                OHR CHANUKAH KITCHEN CARD · {recipe.kosherTag.toUpperCase()} · {scale}× BATCH
              </p>
              <h1 className="font-serif text-[20pt] font-semibold text-[#1C1917] mt-0.5">
                {recipe.title}
              </h1>
              <p className="text-[9pt] italic font-serif text-[#44403C]">{recipe.customNote}</p>
            </div>
            <p dir="rtl" className="font-hebrew text-[13pt] text-[#1D3B6E] shrink-0">
              {recipe.hebrewTitle}
            </p>
          </div>

          <div className="py-2 border-b border-[#D6CEBE] flex items-center justify-between text-[8.5pt] text-[#44403C]">
            <span>Prep: {recipe.prepTime}</span>
            <span>Cook: {recipe.cookTime}</span>
            <span>
              Yields: ~{Math.round(recipe.baseServings * scale)} {recipe.servingsUnit}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-12 gap-6">
            <div className="col-span-5">
              <h2 className="font-serif text-[12pt] font-semibold border-b border-[#D6CEBE] pb-1 mb-2">
                Ingredients
              </h2>
              <ul className="space-y-1.5 text-[9.5pt]">
                {recipe.ingredients.map((ing, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="inline-block w-2.5 h-2.5 border border-[#1C1917] mt-1 shrink-0" />
                    <span>
                      {ing.amount !== undefined && (
                        <strong>
                          {formatScaledAmount(ing.amount, scale)} {ing.unit ? `${ing.unit} ` : ''}
                        </strong>
                      )}
                      {ing.item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-7">
              <h2 className="font-serif text-[12pt] font-semibold border-b border-[#D6CEBE] pb-1 mb-2">
                Directions
              </h2>
              <ol className="space-y-2.5 text-[9.5pt] leading-snug">
                {recipe.steps.map((s, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="font-mono font-semibold text-[#1D3B6E]">{i + 1}.</span>
                    <span>{s.text}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <p className="mt-6 pt-2 border-t border-[#D6CEBE] text-[8pt] text-[#57534E] flex justify-between">
            <span>Ohr Chanukah · Chanukah Sameach</span>
            <span dir="rtl" className="font-hebrew">חֲנֻכָּה שָׂמֵחַ</span>
          </p>
        </div>
      </section>
    </>
  );
}
