import { useMemo, useState } from 'react';
import { ChevronDown, HelpCircle, Search } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { SiteLangId } from '../i18n/translations';
import { ShareModuleButton } from './ShareModuleButton';

interface HalachicQA {
  id: string;
  category: 'lighting' | 'shabbat' | 'travel' | 'candles';
  question: string;
  shortAnswer: string;
  detail: string;
  source: string;
}

const HALACHIC_QA_LIST: HalachicQA[] = [
  {
    id: 'blew-out',
    category: 'lighting',
    question: 'What if a Chanukah candle blows out early?',
    shortAnswer: 'You are not required to relight it (unless it blew out immediately due to wind or poor setup).',
    detail:
      'In Halacha, the mitzvah is accomplished at the moment of kindling ("Hadlakah Osah Mitzvah"), provided the menorah had enough oil/wax to burn for 30 minutes past nightfall and was placed in a sheltered spot. Still, many families gently relight it without a blessing so the full glow remains visible.',
    source: 'Shulchan Aruch, Orach Chaim 673:2',
  },
  {
    id: 'forgot-shehecheyanu',
    category: 'lighting',
    question: 'What if I forgot to say Shehecheyanu on Night 1?',
    shortAnswer: 'Recite it on the next night you light.',
    detail:
      'If you remember while still lighting on Night 1, say Shehecheyanu immediately. If you only realize later that night or the next evening, recite Shehecheyanu on the very next night when you light the menorah (any of the remaining nights of Chanukah).',
    source: 'Shulchan Aruch 676:1; Mishnah Berurah',
  },
  {
    id: 'lit-late',
    category: 'lighting',
    question: 'What if I got home late at night — can I still light?',
    shortAnswer: 'Yes, all night until dawn, with blessings if anyone in the home is awake.',
    detail:
      'If you arrive home late, kindle the menorah as soon as possible. As long as another household member is awake (or people are still passing in the street), recite all the blessings. If everyone is asleep and it is very late, try to wake someone up; if not possible, light without reciting the blessings.',
    source: 'Shulchan Aruch 672:2; Chabad Custom',
  },
  {
    id: 'erev-shabbat',
    category: 'shabbat',
    question: 'What is the exact order on Friday afternoon (Erev Shabbat)?',
    shortAnswer: 'Chanukah candles first, then Shabbat candles — both before 18 minutes prior to sunset.',
    detail:
      'On Friday afternoon (Nights 1 & 8 in 5787), first pray Minchah early, then light the Chanukah menorah using extra oil or tall candles that will stay lit until at least 30 minutes after nightfall (~75–90 minutes total). Immediately afterward, light the Shabbat candles. Remember never to move or adjust the menorah once Shabbat begins.',
    source: 'Shulchan Aruch 679:1',
  },
  {
    id: 'motzaei-shabbat',
    category: 'shabbat',
    question: 'On Saturday night (Motzaei Shabbat), do we light Menorah or make Havdalah first?',
    shortAnswer: 'At home (Chabad & most Ashkenazi customs): Havdalah first, then Menorah. In synagogue: Menorah first.',
    detail:
      'Wait until Shabbat has fully ended at nightfall (Tzeit). At home, following Chabad and standard Ashkenazi custom, first recite Havdalah over wine/spices/candle to formally conclude Shabbat, and immediately light the Chanukah menorah. (Some Sephardi communities light the menorah first at home after saying "Baruch Hamavdil".)',
    source: 'Rema 681:2; Sefer HaMinhagim (Chabad)',
  },
  {
    id: 'traveling-hotel',
    category: 'travel',
    question: 'What if I am traveling or staying in a hotel or dorm?',
    shortAnswer: 'Light where you sleep if permitted; if flames are prohibited, consult about dining area or family coverage.',
    detail:
      'A traveler who is sleeping in a hotel room should ideally light a real flame menorah in their room (or in the hotel lobby/dining room if the hotel allows a dedicated area). If you are married and your spouse is lighting at home on your behalf, you fulfill the basic obligation through them, though lighting where you are (without duplicating blessings if you are home-covered in some opinions) is widely practiced.',
    source: 'Shulchan Aruch 677:1–3',
  },
  {
    id: 'electric-menorah',
    category: 'candles',
    question: 'Does an electric or LED menorah fulfill the mitzvah?',
    shortAnswer: 'No — use real olive oil or wax candles for the mitzvah, though electric menorahs are wonderful for extra publicity.',
    detail:
      'Halacha requires a real flame burning fuel (oil or wax) with a wick to fulfill the mitzvah of Ner Chanukah and recite the blessings. Electric menorahs are great for windows, offices, car tops, or hospital rooms where open flames are strictly prohibited (without a blessing).',
    source: 'Contemporary Poskim',
  },
  {
    id: 'oil-vs-wax',
    category: 'candles',
    question: 'Is olive oil better than wax candles?',
    shortAnswer: 'Pure olive oil is the premier choice (Hidur Mitzvah), and beeswax/paraffin candles are fully kosher too.',
    detail:
      'Olive oil is most preferred because the Temple miracle occurred with pure olive oil and it yields a clear, steady flame. Standard Chanukah wax candles are completely valid—just make sure they burn for at least 30 minutes past nightfall (especially on Friday afternoon, when longer candles are needed).',
    source: 'Shulchan Aruch 673:1',
  },
  {
    id: 'shamash-placement',
    category: 'candles',
    question: 'Why must the Shamash stand higher or separate from the other candles?',
    shortAnswer: 'So anyone looking immediately recognizes how many candles belong to tonight’s count.',
    detail:
      'The Chanukah lights themselves may not be used for mundane tasks (like reading or lighting another candle). Setting the Shamash distinctly higher or slightly apart ensures both that the exact night count (1–8) is unmistakable and that any incidental light comes from the Shamash.',
    source: 'Shulchan Aruch 673:1',
  },
  {
    id: 'lit-wrong-order',
    category: 'lighting',
    question: 'What if I accidentally lit from right to left instead of left to right?',
    shortAnswer: 'You still fulfilled the mitzvah — no need to extinguish or repeat the blessings.',
    detail:
      'The ideal order is to place candles from right to left and light from left to right (honoring tonight’s newest candle first). If you accidentally kindled in reverse order, the mitzvah is completely valid after the fact; simply use the left-to-right order tomorrow night.',
    source: 'Mishnah Berurah 676:11',
  },
];

const HEADER_COPY: Record<
  SiteLangId,
  {
    kicker: string;
    heading: string;
    subtitle: string;
    searchPlaceholder: string;
    all: string;
    lighting: string;
    shabbat: string;
    travel: string;
    candles: string;
    noMatches: string;
  }
> = {
  en: {
    kicker: 'HALACHIC QUICK-CHECK · “WHAT IF…?”',
    heading: 'Practical Candle-Lighting Answers',
    subtitle: 'Instant answers for common real-life moments at the menorah.',
    searchPlaceholder: 'Search a situation (e.g., blew out, Shabbat, hotel, late, oil)…',
    all: 'All Topics',
    lighting: 'Lighting',
    shabbat: 'Shabbat',
    travel: 'Travel',
    candles: 'Fuel & Menorah',
    noMatches: 'No matching halachic questions found.',
  },
  he: {
    kicker: 'מדריך הלכתי מהיר · ״מה עושים אם…״',
    heading: 'תשובות מעשיות לשעת ההדלקה',
    subtitle: 'תשובות קצרות וברורות למצבים נפוצים ליד החנוכייה.',
    searchPlaceholder: 'חיפוש (כבה הנר, שבת, מלון, מאוחר, שמן)…',
    all: 'הכול',
    lighting: 'הדלקה',
    shabbat: 'שבת',
    travel: 'נסיעות',
    candles: 'נרות ושמן',
    noMatches: 'לא נמצאו תשובות מתאימות.',
  },
  fr: {
    kicker: 'GUIDE HALAKHIQUE RAPIDE · « QUE FAIRE SI… »',
    heading: 'Réponses pratiques à l’allumage',
    subtitle: 'Réponses claires pour les situations courantes autour de la Ménorah.',
    searchPlaceholder: 'Rechercher (éteint, Chabbat, hôtel, tard, huile)…',
    all: 'Tous',
    lighting: 'Allumage',
    shabbat: 'Chabbat',
    travel: 'Voyage',
    candles: 'Huile & Ménorah',
    noMatches: 'Aucune réponse correspondante.',
  },
  es: {
    kicker: 'GUÍA HALÁJICA RÁPIDA · “¿QUÉ PASA SI…?”',
    heading: 'Respuestas prácticas al encender',
    subtitle: 'Respuestas inmediatas para situaciones comunes junto a la Janukiá.',
    searchPlaceholder: 'Buscar (se apagó, Shabat, hotel, tarde, aceite)…',
    all: 'Todos',
    lighting: 'Encendido',
    shabbat: 'Shabat',
    travel: 'Viaje',
    candles: 'Velas y aceite',
    noMatches: 'No se encontraron preguntas.',
  },
  ru: {
    kicker: 'БЫСТРЫЙ ГАЛАХИЧЕСКИЙ СПРАВОЧНИК · «ЧТО ЕСЛИ…»',
    heading: 'Практические ответы при зажигании',
    subtitle: 'Короткие ответы на частые вопросы у ханукии.',
    searchPlaceholder: 'Поиск (погасла, Шаббат, отель, поздно, масло)…',
    all: 'Все темы',
    lighting: 'Зажигание',
    shabbat: 'Шаббат',
    travel: 'В дороге',
    candles: 'Свечи и масло',
    noMatches: 'Подходящих вопросов не найдено.',
  },
};

export function HalachicQuickCheck() {
  const { lang } = useLanguage();
  const copy = HEADER_COPY[lang] ?? HEADER_COPY.en;

  const [category, setCategory] = useState<'all' | HalachicQA['category']>('all');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(HALACHIC_QA_LIST[0].id);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HALACHIC_QA_LIST.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.shortAnswer.toLowerCase().includes(q) ||
        item.detail.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  return (
    <div id="halachic-quick-check" className="mt-8 bg-white rounded-2xl border border-[#E2DBD0] overflow-hidden scroll-mt-20">
      <div className="px-4 sm:px-6 py-4 bg-[#F9F6F0]/75 border-b border-[#E2DBD0] flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-[11px] font-medium tracking-widest uppercase text-[#57534E]">
              {copy.kicker}
            </p>
            <ShareModuleButton
              target={{ chapter: 'menorah', sub: 'halacha', anchor: 'halachic-quick-check' }}
              title={copy.heading}
              variant="subtle"
            />
          </div>
          <h3 className="text-lg sm:text-xl font-serif font-medium text-[#1C1917] mt-0.5 flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-[#B86F14] shrink-0" />
            <span>{copy.heading}</span>
          </h3>
          <p className="text-xs sm:text-sm text-[#57534E] mt-1">{copy.subtitle}</p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="relative flex items-center min-w-[220px]">
            <Search className="w-3.5 h-3.5 text-[#78716C] absolute start-3 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={copy.searchPlaceholder}
              className="w-full ps-8 pe-3 py-2 min-h-[38px] text-xs bg-white border border-[#D6CEBE] rounded-lg text-[#1C1917] placeholder:text-[#78716C] focus:outline-none focus:border-[#1D3B6E]"
            />
          </div>
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar p-1 bg-[#EFEAE0] rounded-lg border border-[#E2DBD0]">
            {(
              [
                { id: 'all', label: copy.all },
                { id: 'lighting', label: copy.lighting },
                { id: 'shabbat', label: copy.shabbat },
                { id: 'travel', label: copy.travel },
                { id: 'candles', label: copy.candles },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md whitespace-nowrap cursor-pointer transition-colors ${
                  category === tab.id
                    ? 'bg-white text-[#1D3B6E] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="divide-y divide-[#EFEAE0]">
        {filtered.length === 0 ? (
          <p className="p-6 text-sm text-[#57534E] text-center">{copy.noMatches}</p>
        ) : (
          filtered.map((item) => {
            const expanded = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(expanded ? null : item.id)}
                  aria-expanded={expanded}
                  className="w-full px-4 sm:px-6 py-4 text-start flex items-start justify-between gap-4 hover:bg-[#F9F6F0]/60 transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-sm sm:text-base font-serif font-medium text-[#1C1917]">
                      {item.question}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm text-[#1D3B6E] font-medium">
                      {item.shortAnswer}
                    </p>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-[#78716C] shrink-0 mt-1 transition-transform ${
                      expanded ? 'rotate-180 text-[#1D3B6E]' : ''
                    }`}
                  />
                </button>
                {expanded && (
                  <div className="px-4 sm:px-6 pb-4 pt-0 space-y-2">
                    <p className="text-xs sm:text-sm text-[#44403C] leading-relaxed">
                      {item.detail}
                    </p>
                    <p className="text-[11px] text-[#78716C] font-medium">{item.source}</p>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
