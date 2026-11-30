import {
  CHABAD_LAWS,
  DAILY_INSIGHTS,
  MAOZ_TZUR,
  NUSACH_CONFIGS,
  NusachId,
  PSALM_30,
} from '../data/chanukahData';
import { SiteLangId } from './translations';
import {
  getLocalizedBlessingTransliteration,
  getLocalizedHaneirotTransliteration,
  getLocalizedMaozStanzaTransliteration,
  getLocalizedPsalm30Transliteration,
} from './liturgyTransliterations';

export interface LocalizedBlessing {
  id: string;
  title: string;
  subtitle: string;
  nightRule: string;
  hebrew: string;
  transliteration: string;
  translation: string;
  onlyNightOne?: boolean;
}

export interface LocalizedHaneirot {
  title: string;
  subtitle: string;
  hebrew: string;
  transliteration: string;
  translation: string;
}

export interface LocalizedPsalm30 {
  title: string;
  subtitle: string;
  hebrew: string;
  transliteration: string;
  translation: string;
}

export interface LocalizedMaozStanza {
  label: string;
  hebrew: string;
  transliteration: string;
  translation: string;
}

export interface LocalizedMaozTzur {
  title: string;
  subtitle: string;
  stanzas: LocalizedMaozStanza[];
}

export interface LocalizedStep {
  num: string;
  title: string;
  text: string;
}

export interface LocalizedLaw {
  id: string;
  title: string;
  summary: string;
  detail: string;
}

export interface LocalizedNusachInfo {
  label: string;
  shortLabel: string;
  customSummary: string;
  householdRule: string;
  lightingTimeNote: string;
  postLightingNote: string;
}

export interface CardLanguageCopy {
  cardKicker: string;
  cardMainTitle: string;
  cardLangControlLabel: string;
  cardLangFollowSite: string;
  textStyleFull: string;
  textStyleBilingual: string;
  textStyleHebrewOnly: string;
  instructionsHeading: string;
  householdCustomLabel: string;
  timingLabel: string;
  afterLightingLabel: string;
  placeRightToLeft: string;
  lightLeftToRight: string;
  blessingsHeading: string;
  blessingsSubheading: string;
  haneirotHeading: string;
  psalm30Heading: string;
  maozHeading: string;
  maozFullHeading: string;
  side1Title: string;
  side2Title: string;
  turnOverNote: string;
  frontFooterNote: string;
  backFooterNote: string;
  blessingNum: (n: number) => string;
  tabBlessings: string;
  tabHaneirot: string;
  tabPsalm30: string;
  tabMaoz: string;
  tabAll: string;
  playMelody: string;
  playMaozTzur: string;
  firstBlessingPrefix: string;
  onlyNightOneBadge: string;
}

const CARD_COPY: Record<SiteLangId, CardLanguageCopy> = {
  en: {
    cardKicker: 'CHANUKAH CANDLE LIGHTING CARD',
    cardMainTitle: 'Chanukah Blessings & Guide',
    cardLangControlLabel: 'Card Translation Language',
    cardLangFollowSite: 'Match site',
    textStyleFull: 'Hebrew + Translit. + English',
    textStyleBilingual: 'Hebrew + English',
    textStyleHebrewOnly: 'Hebrew Only',
    instructionsHeading: 'How to Light the Menorah',
    householdCustomLabel: 'Household Custom',
    timingLabel: 'When to Light',
    afterLightingLabel: 'After Lighting',
    placeRightToLeft: 'Place candles Right → Left',
    lightLeftToRight: 'Light newest candle Left → Right',
    blessingsHeading: 'Candle Lighting Blessings',
    blessingsSubheading: 'Recited while holding the lit Shamash before kindling the Chanukah lights',
    haneirotHeading: 'Haneirot Halalu — These Sacred Lights',
    psalm30Heading: 'Mizmor Shir Chanukat HaBayit (Psalm 30)',
    maozHeading: 'Maoz Tzur — Mighty Rock of My Salvation',
    maozFullHeading: 'Full Maoz Tzur — All 6 Stanzas',
    side1Title: 'SIDE 1 · FRONT',
    side2Title: 'SIDE 2 · BACK',
    turnOverNote: 'Turn over for after-blessings & Maoz Tzur ↻',
    frontFooterNote: 'Side 1 of 2 · Print double-sided (flip on long edge)',
    backFooterNote: 'Side 2 of 2 · Chanukah Sameach',
    blessingNum: (n) => `Blessing ${n}`,
    tabBlessings: '01. Blessings',
    tabHaneirot: '02. Haneirot Halalu',
    tabPsalm30: 'Psalm 30',
    tabMaoz: '03. Maoz Tzur',
    tabAll: 'View All',
    playMelody: 'Play Melody',
    playMaozTzur: 'Play Maoz Tzur',
    firstBlessingPrefix: 'First Blessing',
    onlyNightOneBadge: '1st Night Only',
  },
  he: {
    cardKicker: 'סֵדֶר הַדְלָקַת נֵרוֹת חֲנֻכָּה',
    cardMainTitle: 'בְּרָכוֹת וּמַדְרִיךְ לְהַדְלָקַת הַחֲנֻכִּיָּה',
    cardLangControlLabel: 'שפת התרגום בכרטיס',
    cardLangFollowSite: 'לפי שפת האתר',
    textStyleFull: 'עברית + תעתיק',
    textStyleBilingual: 'עברית מנוקדת',
    textStyleHebrewOnly: 'עברית בלבד',
    instructionsHeading: 'סֵדֶר הַדְלָקַת הַנֵּרוֹת',
    householdCustomLabel: 'מנהג הבית',
    timingLabel: 'זמן ההדלקה',
    afterLightingLabel: 'לאחר ההדלקה',
    placeRightToLeft: 'מניחים נרות מימין לשמאל',
    lightLeftToRight: 'מדליקים מהחדש משמאל לימין',
    blessingsHeading: 'בִּרְכוֹת הַהַדְלָקָה',
    blessingsSubheading: 'מברכים בעוד השמש הדלוק ביד, קודם הדלקת נרות החנוכה',
    haneirotHeading: 'הַנֵּרוֹת הַלָּלוּ',
    psalm30Heading: 'מִזְמוֹר שִׁיר חֲנֻכַּת הַבַּיִת (תהילים ל׳)',
    maozHeading: 'מָעוֹז צוּר יְשׁוּעָתִי',
    maozFullHeading: 'מָעוֹז צוּר הַשָּׁלֵם — כָּל 6 הַבָּתִּים',
    side1Title: 'צד 1 · קדמי',
    side2Title: 'צד 2 · אחורי',
    turnOverNote: 'הפכו את הכרטיס להנרות הללו ומעוז צור ↻',
    frontFooterNote: 'צד 1 מתוך 2 · להדפסה דו-צדדית',
    backFooterNote: 'צד 2 מתוך 2 · חנוכה שמח',
    blessingNum: (n) => `ברכה ${n}`,
    tabBlessings: '01. ברכות',
    tabHaneirot: '02. הנרות הללו',
    tabPsalm30: 'תהילים ל׳',
    tabMaoz: '03. מעוז צור',
    tabAll: 'הכל',
    playMelody: 'נגן ניגון',
    playMaozTzur: 'נגן מעוז צור',
    firstBlessingPrefix: 'ברכה ראשונה',
    onlyNightOneBadge: 'לילה ראשון בלבד',
  },
  fr: {
    cardKicker: 'CARTE D’ALLUMAGE DE HANOUCCA',
    cardMainTitle: 'Bénédictions & Guide de Hanoucca',
    cardLangControlLabel: 'Langue de traduction de la carte',
    cardLangFollowSite: 'Langue du site',
    textStyleFull: 'Hébreu + Phonétique + Français',
    textStyleBilingual: 'Hébreu + Français',
    textStyleHebrewOnly: 'Hébreu seul',
    instructionsHeading: 'Comment allumer la Ménorah',
    householdCustomLabel: 'Coutume familiale',
    timingLabel: 'Horaire d’allumage',
    afterLightingLabel: 'Après l’allumage',
    placeRightToLeft: 'Placer les bougies de Droite → Gauche',
    lightLeftToRight: 'Allumer la nouvelle de Gauche → Droite',
    blessingsHeading: 'Bénédictions de l’allumage',
    blessingsSubheading: 'Récitées en tenant le Chamach allumé avant d’allumer les bougies de Hanoucca',
    haneirotHeading: 'Hanérot Halalu — Ces lumières sacrées',
    psalm30Heading: 'Mizmor Chir Hanoukat HaBayit (Psaume 30)',
    maozHeading: 'Maoz Tsour — Rocher puissant de mon salut',
    maozFullHeading: 'Maoz Tsour complet — Les 6 strophes',
    side1Title: 'FACE 1 · RECTO',
    side2Title: 'FACE 2 · VERSO',
    turnOverNote: 'Retourner pour Hanérot Halalu & Maoz Tsour ↻',
    frontFooterNote: 'Face 1 sur 2 · Imprimer recto-verso (bord long)',
    backFooterNote: 'Face 2 sur 2 · Hanoucca Saméah',
    blessingNum: (n) => `Bénédiction ${n}`,
    tabBlessings: '01. Bénédictions',
    tabHaneirot: '02. Hanérot Halalu',
    tabPsalm30: 'Psaume 30',
    tabMaoz: '03. Maoz Tsour',
    tabAll: 'Tout afficher',
    playMelody: 'Écouter la mélodie',
    playMaozTzur: 'Écouter Maoz Tsour',
    firstBlessingPrefix: 'Première bénédiction',
    onlyNightOneBadge: '1er soir uniquement',
  },
  es: {
    cardKicker: 'TARJETA DE ENCENDIDO DE JÁNUCA',
    cardMainTitle: 'Bendiciones y Guía de Jánuca',
    cardLangControlLabel: 'Idioma de traducción de la tarjeta',
    cardLangFollowSite: 'Idioma del sitio',
    textStyleFull: 'Hebreo + Fonética + Español',
    textStyleBilingual: 'Hebreo + Español',
    textStyleHebrewOnly: 'Solo Hebreo',
    instructionsHeading: 'Cómo encender la Menorá',
    householdCustomLabel: 'Costumbre familiar',
    timingLabel: 'Horario de encendido',
    afterLightingLabel: 'Después de encender',
    placeRightToLeft: 'Colocar velas de Derecha → Izquierda',
    lightLeftToRight: 'Encender la más nueva de Izquierda → Derecha',
    blessingsHeading: 'Bendiciones del encendido',
    blessingsSubheading: 'Se recitan sosteniendo el Shamash encendido antes de encender las velas de Jánuca',
    haneirotHeading: 'Hanerot Halalu — Estas luces sagradas',
    psalm30Heading: 'Mizmor Shir Janukat HaBayit (Salmo 30)',
    maozHeading: 'Maoz Tzur — Roca poderosa de mi salvación',
    maozFullHeading: 'Maoz Tzur completo — Las 6 estrofas',
    side1Title: 'CARA 1 · FRENTE',
    side2Title: 'CARA 2 · REVERSO',
    turnOverNote: 'Voltea para Hanerot Halalu y Maoz Tzur ↻',
    frontFooterNote: 'Cara 1 de 2 · Imprimir a doble cara (borde largo)',
    backFooterNote: 'Cara 2 de 2 · Jánuca Saméaj',
    blessingNum: (n) => `Bendición ${n}`,
    tabBlessings: '01. Bendiciones',
    tabHaneirot: '02. Hanerot Halalu',
    tabPsalm30: 'Salmo 30',
    tabMaoz: '03. Maoz Tzur',
    tabAll: 'Ver todo',
    playMelody: 'Escuchar melodía',
    playMaozTzur: 'Escuchar Maoz Tzur',
    firstBlessingPrefix: 'Primera bendición',
    onlyNightOneBadge: 'Solo 1.ª noche',
  },
  ru: {
    cardKicker: 'КАРТОЧКА ЗАЖИГАНИЯ СВЕЧЕЙ ХАНУКИ',
    cardMainTitle: 'Благословения и порядок зажигания',
    cardLangControlLabel: 'Язык перевода на карточке',
    cardLangFollowSite: 'Как на сайте',
    textStyleFull: 'Иврит + Транскрипция + Русский',
    textStyleBilingual: 'Иврит + Русский',
    textStyleHebrewOnly: 'Только иврит',
    instructionsHeading: 'Как зажигать ханукию',
    householdCustomLabel: 'Семейный обычай',
    timingLabel: 'Время зажигания',
    afterLightingLabel: 'После зажигания',
    placeRightToLeft: 'Ставим свечи Справа → Налево',
    lightLeftToRight: 'Зажигаем новую Слева → Направо',
    blessingsHeading: 'Благословения перед зажиганием',
    blessingsSubheading: 'Произносят, держа зажжённый шамаш, перед зажиганием ханукальных свечей',
    haneirotHeading: 'Ханерот Халалу — Эти священные огни',
    psalm30Heading: 'Мизмор шир ханукат а-байт (Псалом 30)',
    maozHeading: 'Маоз Цур — Оплот спасения моего',
    maozFullHeading: 'Полный Маоз Цур — все 6 строф',
    side1Title: 'СТОРОНА 1 · ЛИЦЕВАЯ',
    side2Title: 'СТОРОНА 2 · ОБОРОТ',
    turnOverNote: 'Переверните: Ханерот Халалу и Маоз Цур ↻',
    frontFooterNote: 'Сторона 1 из 2 · Двусторонняя печать (по длинному краю)',
    backFooterNote: 'Сторона 2 из 2 · Ханука Самеах',
    blessingNum: (n) => `Благословение ${n}`,
    tabBlessings: '01. Благословения',
    tabHaneirot: '02. Ханерот Халалу',
    tabPsalm30: 'Псалом 30',
    tabMaoz: '03. Маоз Цур',
    tabAll: 'Показать всё',
    playMelody: 'Включить мелодию',
    playMaozTzur: 'Включить Маоз Цур',
    firstBlessingPrefix: 'Первое благословение',
    onlyNightOneBadge: 'Только в 1-й вечер',
  },
};

export function getLocalizedCardCopy(lang: SiteLangId): CardLanguageCopy {
  return CARD_COPY[lang] ?? CARD_COPY.en;
}

const LIGHTING_STEPS: Record<SiteLangId, LocalizedStep[]> = {
  en: [
    {
      num: '1',
      title: 'Place Candles Right to Left',
      text: 'Set 1 candle on the far right for Night 1, adding one candle to the left each night up to 8, plus the raised center Shamash.',
    },
    {
      num: '2',
      title: 'Light Shamash & Recite Blessings',
      text: 'Kindle the Shamash first. Holding it, recite Blessings 1 & 2 every night (add Blessing 3, Shehecheyanu, on Night 1 or your first night lighting this year).',
    },
    {
      num: '3',
      title: 'Kindle Left to Right',
      text: 'Light the newest (leftmost) candle first, proceeding rightward across all candles. Return the Shamash to its elevated holder.',
    },
    {
      num: '4',
      title: 'After-Lighting & 30 Minutes',
      text: 'Recite Haneirot Halalu after kindling the first flame, sing Maoz Tzur, and sit peacefully beside the lights for 30 minutes.',
    },
  ],
  he: [
    {
      num: '1',
      title: 'הנחת הנרות מימין לשמאל',
      text: 'בלילה הראשון מניחים נר אחד בקצה הימני, ובכל לילה מוסיפים נר נוסף משמאלו עד שמונה נרות, יחד עם השמש המוגבה.',
    },
    {
      num: '2',
      title: 'הדלקת השמש ואמירת הברכות',
      text: 'מדליקים תחילה את השמש. כשהשמש ביד, מברכים את שתי הברכות בכל לילה (ומוסיפים ״שהחיינו״ בלילה הראשון או בפעם הראשונה שמדליקים השנה).',
    },
    {
      num: '3',
      title: 'הדלקה משמאל לימין',
      text: 'מדליקים תחילה את הנר החדש ביותר (השמאלי ביותר) וממשיכים ימינה עד לנר הראשון. מניחים את השמש במקומו המוגבה.',
    },
    {
      num: '4',
      title: 'הנרות הללו, מעוז צור וחצי שעה',
      text: 'אומרים ״הנרות הללו״ לאחר הדלקת הנר הראשון, שרים ״מעוז צור״, ויושבים בשלווה ליד הנרות כחצי שעה.',
    },
  ],
  fr: [
    {
      num: '1',
      title: 'Placer les bougies de droite à gauche',
      text: 'Placez 1 bougie tout à droite le 1er soir, puis ajoutez-en une vers la gauche chaque soir jusqu’à 8, plus le Chamach surélevé au centre.',
    },
    {
      num: '2',
      title: 'Allumer le Chamach et dire les bénédictions',
      text: 'Allumez d’abord le Chamach. En le tenant, récitez les bénédictions 1 et 2 chaque soir (ajoutez Chéhé’héyanou le 1er soir ou la première fois cette année).',
    },
    {
      num: '3',
      title: 'Allumer de gauche à droite',
      text: 'Allumez d’abord la bougie la plus récente (la plus à gauche), puis progressez vers la droite. Replacez le Chamach sur son support élevé.',
    },
    {
      num: '4',
      title: 'Prières et 30 minutes près des lumières',
      text: 'Récitez Hanérot Halalu dès la première flamme allumée, chantez Maoz Tsour et restez paisiblement près des lumières pendant 30 minutes.',
    },
  ],
  es: [
    {
      num: '1',
      title: 'Colocar las velas de derecha a izquierda',
      text: 'Coloca 1 vela en el extremo derecho la 1.ª noche, añadiendo una hacia la izquierda cada noche hasta 8, más el Shamash elevado en el centro.',
    },
    {
      num: '2',
      title: 'Encender el Shamash y recitar las bendiciones',
      text: 'Enciende primero el Shamash. Sosteniéndolo, recita las bendiciones 1 y 2 cada noche (añade Shehejeyanu la 1.ª noche o tu primera noche este año).',
    },
    {
      num: '3',
      title: 'Encender de izquierda a derecha',
      text: 'Enciende primero la vela más nueva (la de la izquierda) y continúa hacia la derecha. Coloca el Shamash en su lugar elevado.',
    },
    {
      num: '4',
      title: 'Después del encendido y 30 minutos',
      text: 'Recita Hanerot Halalu tras encender la primera llama, canta Maoz Tzur y permanece tranquilamente junto a las luces durante 30 minutos.',
    },
  ],
  ru: [
    {
      num: '1',
      title: 'Поставьте свечи справа налево',
      text: 'В 1-й вечер поставьте 1 свечу на крайнее правое место, каждый вечер добавляя по свече левее — до 8 свечей, плюс приподнятый шамаш.',
    },
    {
      num: '2',
      title: 'Зажгите шамаш и произнесите благословения',
      text: 'Сначала зажгите шамаш. Держа его в руке, произнесите 1-е и 2-е благословения каждый вечер (в 1-й вечер или впервые в этом году добавьте Шеехеяну).',
    },
    {
      num: '3',
      title: 'Зажигайте слева направо',
      text: 'Зажигайте сначала самую новую (крайнюю левую) свечу и двигайтесь вправо. Затем поставьте шамаш на его отдельное место.',
    },
    {
      num: '4',
      title: 'После зажигания и 30 минут у огней',
      text: 'Произнесите «Ханерот Халалу» после первой свечи, спойте «Маоз Цур» и проведите полчаса в покое рядом с ханукальными огнями.',
    },
  ],
};

export function getLocalizedLightingSteps(lang: SiteLangId): LocalizedStep[] {
  return LIGHTING_STEPS[lang] ?? LIGHTING_STEPS.en;
}

const NUSACH_INFO: Record<SiteLangId, Record<NusachId, LocalizedNusachInfo>> = {
  en: {
    chabad: {
      label: NUSACH_CONFIGS.chabad.label,
      shortLabel: NUSACH_CONFIGS.chabad.shortLabel,
      customSummary: NUSACH_CONFIGS.chabad.customSummary,
      householdRule: NUSACH_CONFIGS.chabad.householdRule,
      lightingTimeNote: NUSACH_CONFIGS.chabad.lightingTimeNote,
      postLightingNote: NUSACH_CONFIGS.chabad.postLightingNote,
    },
    ashkenaz: {
      label: NUSACH_CONFIGS.ashkenaz.label,
      shortLabel: NUSACH_CONFIGS.ashkenaz.shortLabel,
      customSummary: NUSACH_CONFIGS.ashkenaz.customSummary,
      householdRule: NUSACH_CONFIGS.ashkenaz.householdRule,
      lightingTimeNote: NUSACH_CONFIGS.ashkenaz.lightingTimeNote,
      postLightingNote: NUSACH_CONFIGS.ashkenaz.postLightingNote,
    },
    sephardi: {
      label: NUSACH_CONFIGS.sephardi.label,
      shortLabel: NUSACH_CONFIGS.sephardi.shortLabel,
      customSummary: NUSACH_CONFIGS.sephardi.customSummary,
      householdRule: NUSACH_CONFIGS.sephardi.householdRule,
      lightingTimeNote: NUSACH_CONFIGS.sephardi.lightingTimeNote,
      postLightingNote: NUSACH_CONFIGS.sephardi.postLightingNote,
    },
    yemenite: {
      label: NUSACH_CONFIGS.yemenite.label,
      shortLabel: NUSACH_CONFIGS.yemenite.shortLabel,
      customSummary: NUSACH_CONFIGS.yemenite.customSummary,
      householdRule: NUSACH_CONFIGS.yemenite.householdRule,
      lightingTimeNote: NUSACH_CONFIGS.yemenite.lightingTimeNote,
      postLightingNote: NUSACH_CONFIGS.yemenite.postLightingNote,
    },
  },
  he: {
    chabad: {
      label: 'חב״ד (נוסח אריז״ל)',
      shortLabel: 'חב״ד',
      customSummary: 'מברכים ״להדליק נר חנוכה״ (ללא ״של״). הנרות הללו בנוסח האריז״ל (36 תיבות).',
      householdRule: 'כל גבר בבית (וכן אישה הגרה לבדה) מדליק חנוכייה משלו.',
      lightingTimeNote: 'מדליקים מיד לאחר השקיעה בחול; לפני נרות שבת בערב שבת; לאחר הבדלה במוצאי שבת.',
      postLightingNote: 'אומרים הנרות הללו מיד לאחר הנר הראשון, יושבים ליד הנרות 30 דקות ושרים ניגוני חב״ד.',
    },
    ashkenaz: {
      label: 'אשכנז',
      shortLabel: 'אשכנז',
      customSummary: 'מברכים ״להדליק נר של חנוכה״. הנרות הללו בנוסח אשכנז המסורתי.',
      householdRule: 'למנהג הרמ״א, כל אחד מבני הבית מדליק חנוכייה משלו בכל ערב.',
      lightingTimeNote: 'נוהגים להדליק בשקיעה או בצאת הכוכבים לפי מנהג המשפחה, עם שמן ל-30 דקות לאחר צאת הכוכבים.',
      postLightingNote: 'אומרים הנרות הללו לאחר הנר הראשון ושרים יחד את כל ״מעוז צור״.',
    },
    sephardi: {
      label: 'ספרדי (עדות המזרח)',
      shortLabel: 'ספרדי',
      customSummary: 'מברכים ״להדליק נר חנוכה״. הנרות הללו בלשון נקבה (הן / בהן / לראותן), ואחריו מזמור שיר חנוכת הבית.',
      householdRule: 'לפסק מרן השולחן ערוך, בעל הבית מדליק חנוכייה אחת מרכזית לכל בני הבית וכולם עונים אמן.',
      lightingTimeNote: 'מדליקים בצאת הכוכבים (כ-15–20 דקות אחר השקיעה) למשך לפחות חצי שעה.',
      postLightingNote: 'אומרים הנרות הללו, מזמור שיר חנוכת הבית (תהילים ל׳) ומעוז צור.',
    },
    yemenite: {
      label: 'תימן (בלדי · רמב״ם)',
      shortLabel: 'תימני',
      customSummary: 'לפסק הרמב״ם מברכים ״להדליק נר של חנוכה״, והנרות הללו בנוסח התכלאל הבלדי הקדום.',
      householdRule: 'לפסק הרמב״ם מדליקים חנוכייה אחת מרכזית לבית ומוסיפים נר אחד בכל לילה.',
      lightingTimeNote: 'מדליקים סמוך לשקיעת החמה בשמן זית זך ופתילות כותנה.',
      postLightingNote: 'אומרים הנרות הללו בנוסח בלדי ומזמור שיר חנוכת הבית (תהילים ל׳).',
    },
  },
  fr: {
    chabad: {
      label: 'Habad (Ari)',
      shortLabel: 'Habad',
      customSummary: 'La 1re bénédiction dit « léhadlik ner Hanoucca » (sans « chel »). Hanérot Halalu suit le texte de l’Ari (36 mots).',
      householdRule: 'Chaque homme du foyer (et toute femme vivant seule) allume sa propre ménorah.',
      lightingTimeNote: 'Allumez juste après le coucher du soleil en semaine ; avant Chabbath vendredi ; après la Havdala samedi soir.',
      postLightingNote: 'Récitez Hanérot Halalu dès la 1re flamme, restez 30 minutes près des lumières et chantez des nigounim.',
    },
    ashkenaz: {
      label: 'Ashkénaze',
      shortLabel: 'Ashkénaze',
      customSummary: 'La 1re bénédiction inclut « chel » (« léhadlik ner chel Hanoucca »). Hanérot Halalu suit le rite ashkénaze.',
      householdRule: 'Selon le Rema, chaque membre du foyer allume sa propre ménorah chaque soir.',
      lightingTimeNote: 'Allumage au coucher du soleil ou à la tombée de la nuit selon la coutume familiale, pour 30+ minutes.',
      postLightingNote: 'Récitez Hanérot Halalu après la 1re bougie, puis chantez Maoz Tsour en entier.',
    },
    sephardi: {
      label: 'Séfarade (Edot HaMizrah)',
      shortLabel: 'Séfarade',
      customSummary: 'La 1re bénédiction dit « léhadlik ner Hanoucca ». Hanérot Halalu est suivi du Psaume 30.',
      householdRule: 'Selon le Choul’han Aroukh, une seule ménorah centrale est allumée pour tout le foyer.',
      lightingTimeNote: 'Allumage à la sortie des étoiles (~15–20 min après le coucher du soleil) pour au moins 30 minutes.',
      postLightingNote: 'Récitez Hanérot Halalu, le Psaume 30 (Mizmor Chir) et Maoz Tsour.',
    },
    yemenite: {
      label: 'Yéménite (Baladi · Rambam)',
      shortLabel: 'Yéménite',
      customSummary: 'Selon le Rambam, la 1re bénédiction dit « ner chel Hanoucca », suivie du texte ancien du Tiklal.',
      householdRule: 'Selon le Rambam, une ménorah centrale est allumée pour toute la maison en ajoutant une lumière chaque soir.',
      lightingTimeNote: 'Allumage au coucher du soleil, traditionnellement à l’huile d’olive pure.',
      postLightingNote: 'Récitez Hanérot Halalu (Baladi) et le Psaume 30.',
    },
  },
  es: {
    chabad: {
      label: 'Jabad (Ari)',
      shortLabel: 'Jabad',
      customSummary: 'La 1.ª bendición dice «lehadlik ner Jánuca» (sin «shel»). Hanerot Halalu sigue el texto del Ari (36 palabras).',
      householdRule: 'Cada varón del hogar (y toda mujer que viva sola) enciende su propia menorá.',
      lightingTimeNote: 'Enciende al ponerse el sol entre semana; antes de Shabat el viernes; tras la Havdalá el sábado por la noche.',
      postLightingNote: 'Recita Hanerot Halalu tras la primera llama, quédate 30 minutos junto a las luces y canta nigunim.',
    },
    ashkenaz: {
      label: 'Ashkenazí',
      shortLabel: 'Ashkenazí',
      customSummary: 'La 1.ª bendición incluye «shel» («lehadlik ner shel Jánuca»). Hanerot Halalu sigue el rito ashkenazí.',
      householdRule: 'Según el Remá, cada miembro de la familia enciende su propia menorá cada noche.',
      lightingTimeNote: 'Se enciende al atardecer o al salir las estrellas según la costumbre familiar, para arder 30+ minutos.',
      postLightingNote: 'Recita Hanerot Halalu tras la primera vela y canta Maoz Tzur completo.',
    },
    sephardi: {
      label: 'Sefardí (Edot HaMizraj)',
      shortLabel: 'Sefardí',
      customSummary: 'La 1.ª bendición dice «lehadlik ner Jánuca». Hanerot Halalu va seguido del Salmo 30.',
      householdRule: 'Según el Shulján Aruj, el jefe de familia enciende una menorá central para todo el hogar.',
      lightingTimeNote: 'Se enciende al anochecer (~15–20 min tras la puesta de sol) con aceite o velas para 30+ minutos.',
      postLightingNote: 'Recita Hanerot Halalu, el Salmo 30 (Mizmor Shir) y Maoz Tzur.',
    },
    yemenite: {
      label: 'Yemení (Baladi · Rambam)',
      shortLabel: 'Yemení',
      customSummary: 'Según el Rambam, la 1.ª bendición dice «ner shel Jánuca», con el texto antiguo del Tiklal.',
      householdRule: 'Según el Rambam, se enciende una menorá central para toda la casa añadiendo una luz cada noche.',
      lightingTimeNote: 'Se enciende al atardecer, tradicionalmente con aceite de oliva puro y mechas de algodón.',
      postLightingNote: 'Recita Hanerot Halalu (Baladi) y el Salmo 30.',
    },
  },
  ru: {
    chabad: {
      label: 'Хабад (Ари)',
      shortLabel: 'Хабад',
      customSummary: 'Первое благословение: «леадлик нер Ханука» (без «шель»). «Ханерот Халалу» по нусаху Ари (36 слов).',
      householdRule: 'Каждый мужчина в семье (а также живущая отдельно женщина) зажигает собственную ханукию.',
      lightingTimeNote: 'В будни — сразу после захода солнца; в пятницу — до субботних свечей; в субботу вечером — после Авдалы.',
      postLightingNote: 'Произнесите «Ханерот Халалу» после первой свечи, посидите 30 минут у огней и спойте нигуны.',
    },
    ashkenaz: {
      label: 'Ашкеназ',
      shortLabel: 'Ашкеназ',
      customSummary: 'Первое благословение включает «шель» («леадлик нер шель Ханука»). Классический ашкеназский текст.',
      householdRule: 'По обычаю Рамо, каждый член семьи зажигает собственную ханукию каждый вечер.',
      lightingTimeNote: 'Зажигают на закате или с выходом звёзд по семейному обычаю (горение не менее 30 минут).',
      postLightingNote: 'Произнесите «Ханерот Халалу» после первой свечи, затем спойте «Маоз Цур» полностью.',
    },
    sephardi: {
      label: 'Сефардский (Эдот а-Мизрах)',
      shortLabel: 'Сефард.',
      customSummary: 'Первое благословение: «леадлик нер Ханука». После «Ханерот Халалу» читают Псалом 30.',
      householdRule: 'По Шулхан Аруху глава семьи зажигает одну общую ханукию для всего дома, а все отвечают «Амен».',
      lightingTimeNote: 'Зажигают с выходом звёзд (~15–20 минут после заката) на оливковом масле или свечах (30+ мин).',
      postLightingNote: 'Прочтите «Ханерот Халалу», Псалом 30 (Мизмор шир) и «Маоз Цур».',
    },
    yemenite: {
      label: 'Йеменский (Бала́ди · Рамбам)',
      shortLabel: 'Йеменск.',
      customSummary: 'По Рамбаму первое благословение — «нер шель Ханука», а «Ханерот Халалу» — по древнему Тиклалу.',
      householdRule: 'По Рамбаму зажигают одну ханукию на весь дом, добавляя по одной свече каждый вечер.',
      lightingTimeNote: 'Зажигают прямо на закате, традиционно на чистом оливковом масле с хлопковыми фитилями.',
      postLightingNote: 'Прочтите «Ханерот Халалу» (Бала́ди) и Псалом 30.',
    },
  },
};

export function getLocalizedNusachInfo(nusachId: NusachId, lang: SiteLangId): LocalizedNusachInfo {
  return NUSACH_INFO[lang]?.[nusachId] ?? NUSACH_INFO.en[nusachId];
}

// Translations of the 3 blessings (handling both "ner Chanukah" and "ner shel Chanukah")
const BLESSING_TRANSLATIONS: Record<
  SiteLangId,
  {
    lehadlik: { title: string; subtitle: string; nightRule: string; nerChanukah: string; nerShel: string };
    sheasah: { title: string; subtitle: string; nightRule: string; text: string };
    shehecheyanu: { title: string; subtitle: string; nightRule: string; text: string };
  }
> = {
  en: {
    lehadlik: {
      title: 'First Blessing',
      subtitle: 'Kindling the Chanukah Light',
      nightRule: 'Recited every night before lighting',
      nerChanukah:
        'Blessed are You, L-rd our G-d, King of the universe, Who has sanctified us with His commandments, and commanded us to kindle the Chanukah light.',
      nerShel:
        'Blessed are You, L-rd our G-d, King of the universe, Who has sanctified us with His commandments, and commanded us to kindle the light of Chanukah.',
    },
    sheasah: {
      title: 'Second Blessing',
      subtitle: 'Miracles for Our Ancestors',
      nightRule: 'Recited every night before lighting',
      text: 'Blessed are You, L-rd our G-d, King of the universe, Who performed miracles for our forefathers in those days, at this time.',
    },
    shehecheyanu: {
      title: 'Third Blessing',
      subtitle: 'Shehecheyanu (Gratitude for Reaching This Season)',
      nightRule: 'Recited on the 1st night only (or first time lighting this year)',
      text: 'Blessed are You, L-rd our G-d, King of the universe, Who has granted us life, sustained us, and enabled us to reach this season.',
    },
  },
  he: {
    lehadlik: {
      title: 'ברכה ראשונה',
      subtitle: 'להדליק נר חנוכה',
      nightRule: 'מברכים בכל לילה לפני ההדלקה',
      nerChanukah: '',
      nerShel: '',
    },
    sheasah: {
      title: 'ברכה שנייה',
      subtitle: 'שעשה ניסים לאבותינו',
      nightRule: 'מברכים בכל לילה לפני ההדלקה',
      text: '',
    },
    shehecheyanu: {
      title: 'ברכה שלישית',
      subtitle: 'שהחיינו',
      nightRule: 'מברכים בלילה הראשון בלבד (או בפעם הראשונה השנה)',
      text: '',
    },
  },
  fr: {
    lehadlik: {
      title: 'Première bénédiction',
      subtitle: 'Allumage de la lumière de Hanoucca',
      nightRule: 'Récitée chaque soir avant d’allumer',
      nerChanukah:
        'Béni sois-Tu, Éternel notre D-ieu, Roi de l’univers, Qui nous a sanctifiés par Ses commandements et nous a ordonné d’allumer la lumière de Hanoucca.',
      nerShel:
        'Béni sois-Tu, Éternel notre D-ieu, Roi de l’univers, Qui nous a sanctifiés par Ses commandements et nous a ordonné d’allumer la bougie de Hanoucca.',
    },
    sheasah: {
      title: 'Deuxième bénédiction',
      subtitle: 'Les miracles accomplis pour nos ancêtres',
      nightRule: 'Récitée chaque soir avant d’allumer',
      text: 'Béni sois-Tu, Éternel notre D-ieu, Roi de l’univers, Qui a accompli des miracles pour nos ancêtres en ces jours-là, à cette époque-ci.',
    },
    shehecheyanu: {
      title: 'Troisième bénédiction',
      subtitle: 'Chéhé’héyanou (Gratitude d’atteindre cette fête)',
      nightRule: 'Récitée le 1er soir uniquement (ou la 1re fois cette année)',
      text: 'Béni sois-Tu, Éternel notre D-ieu, Roi de l’univers, Qui nous a fait vivre, nous a maintenus et nous a permis d’atteindre ce moment.',
    },
  },
  es: {
    lehadlik: {
      title: 'Primera bendición',
      subtitle: 'Encendido de la luz de Jánuca',
      nightRule: 'Se recita todas las noches antes de encender',
      nerChanukah:
        'Bendito eres Tú, Eterno nuestro D-os, Rey del universo, que nos santificó con Sus preceptos y nos ordenó encender la luz de Jánuca.',
      nerShel:
        'Bendito eres Tú, Eterno nuestro D-os, Rey del universo, que nos santificó con Sus preceptos y nos ordenó encender la luminaria de Jánuca.',
    },
    sheasah: {
      title: 'Segunda bendición',
      subtitle: 'Milagros para nuestros antepasados',
      nightRule: 'Se recita todas las noches antes de encender',
      text: 'Bendito eres Tú, Eterno nuestro D-os, Rey del universo, que hizo milagros para nuestros antepasados en aquellos días, en esta época.',
    },
    shehecheyanu: {
      title: 'Tercera bendición',
      subtitle: 'Shehejeyanu (Gratitud por llegar a esta ocasión)',
      nightRule: 'Se recita solo la 1.ª noche (o la primera vez este año)',
      text: 'Bendito eres Tú, Eterno nuestro D-os, Rey del universo, que nos ha dado vida, nos ha sostenido y nos ha permitido llegar a este momento.',
    },
  },
  ru: {
    lehadlik: {
      title: 'Первое благословение',
      subtitle: 'Зажигание ханукального светильника',
      nightRule: 'Произносят каждый вечер перед зажиганием',
      nerChanukah:
        'Благословен Ты, Г-сподь, Б-г наш, Царь вселенной, освятивший нас Своими заповедями и повелевший нам зажигать ханукальный светильник.',
      nerShel:
        'Благословен Ты, Г-сподь, Б-г наш, Царь вселенной, освятивший нас Своими заповедями и повелевший нам зажигать светильник Хануки.',
    },
    sheasah: {
      title: 'Второе благословение',
      subtitle: 'Чудеса для наших отцов',
      nightRule: 'Произносят каждый вечер перед зажиганием',
      text: 'Благословен Ты, Г-сподь, Б-г наш, Царь вселенной, сотворивший чудеса для отцов наших в те дни, в это время.',
    },
    shehecheyanu: {
      title: 'Третье благословение',
      subtitle: 'Шеехеяну (Благодарность за достижение этого дня)',
      nightRule: 'Произносят только в 1-й вечер (или впервые в этом году)',
      text: 'Благословен Ты, Г-сподь, Б-г наш, Царь вселенной, даровавший нам жизнь, поддержавший нас и давший нам дожить до этого времени.',
    },
  },
};

export function getLocalizedBlessings(nusachId: NusachId, lang: SiteLangId): LocalizedBlessing[] {
  const cfg = NUSACH_CONFIGS[nusachId];
  const tr = BLESSING_TRANSLATIONS[lang] ?? BLESSING_TRANSLATIONS.en;
  const usesShel = nusachId === 'ashkenaz' || nusachId === 'yemenite';

  return cfg.blessings.map((b) => {
    const transliteration = getLocalizedBlessingTransliteration(
      nusachId,
      b.id,
      lang,
      b.transliteration
    );
    if (b.id === 'lehadlik') {
      return {
        id: b.id,
        title: tr.lehadlik.title,
        subtitle: tr.lehadlik.subtitle,
        nightRule: tr.lehadlik.nightRule,
        hebrew: b.hebrew,
        transliteration,
        translation: usesShel ? tr.lehadlik.nerShel : tr.lehadlik.nerChanukah,
      };
    }
    if (b.id === 'sheasah') {
      return {
        id: b.id,
        title: tr.sheasah.title,
        subtitle: tr.sheasah.subtitle,
        nightRule: tr.sheasah.nightRule,
        hebrew: b.hebrew,
        transliteration,
        translation: tr.sheasah.text,
      };
    }
    return {
      id: b.id,
      title: tr.shehecheyanu.title,
      subtitle: tr.shehecheyanu.subtitle,
      nightRule: tr.shehecheyanu.nightRule,
      hebrew: b.hebrew,
      transliteration,
      translation: tr.shehecheyanu.text,
      onlyNightOne: true,
    };
  });
}

const HANEIROT_TRANSLATIONS: Record<
  SiteLangId,
  { title: string; subtitle: string; byNusach: Record<NusachId, string> }
> = {
  en: {
    title: 'Haneirot Halalu',
    subtitle: 'Recited immediately after kindling the first candle',
    byNusach: {
      chabad: NUSACH_CONFIGS.chabad.haneirotHalalu.english,
      ashkenaz: NUSACH_CONFIGS.ashkenaz.haneirotHalalu.english,
      sephardi: NUSACH_CONFIGS.sephardi.haneirotHalalu.english,
      yemenite: NUSACH_CONFIGS.yemenite.haneirotHalalu.english,
    },
  },
  he: {
    title: 'הַנֵּרוֹת הַלָּלוּ',
    subtitle: 'אומרים מיד לאחר הדלקת הנר הראשון',
    byNusach: { chabad: '', ashkenaz: '', sephardi: '', yemenite: '' },
  },
  fr: {
    title: 'Hanérot Halalu',
    subtitle: 'Récité immédiatement après avoir allumé la première bougie',
    byNusach: {
      chabad:
        'Nous allumons ces lumières pour les miracles, les délivrances, les hauts faits, les saluts, les merveilles et les consolations que Tu as accomplis pour nos ancêtres en ces jours-là, à cette époque-ci, par l’intermédiaire de Tes saints prêtres. Durant tous les huit jours de Hanoucca, ces lumières sont sacrées, et nous n’avons pas le droit d’en faire un usage profane, mais seulement de les contempler, afin de rendre grâce à Ton Nom pour Tes miracles, Tes merveilles et Ton salut.',
      ashkenaz:
        'Nous allumons ces lumières pour les miracles, les merveilles, les délivrances et les combats que Tu as accomplis pour nos ancêtres en ces jours-là, à cette époque-ci, par Tes saints prêtres. Durant tous les huit jours de Hanoucca, ces lumières sont sacrées, et il ne nous est permis que de les contempler, afin de remercier et de louer Ton grand Nom pour Tes miracles, Tes merveilles et Ton salut.',
      sephardi:
        'Nous allumons ces lumières pour les miracles, les délivrances, les hauts faits, les saluts, les merveilles et les consolations que Tu as accomplis pour nos ancêtres en ces jours-là, à cette époque-ci, par Tes saints prêtres. Durant tous les huit jours de Hanoucca, ces lumières sont sacrées, et nous n’avons pas la permission de nous en servir mais seulement de les contempler, afin de rendre grâce à Ton Nom pour Tes miracles, Ton salut et Tes merveilles.',
      yemenite:
        'Nous allumons ces lumières pour les délivrances, les miracles, les merveilles et les combats que Tu as accomplis pour nos ancêtres en ces jours-là, à cette époque-ci, par Tes saints prêtres. Durant les huit jours de Hanoucca, ces lumières sont sacrées, et nous ne pouvons que les contempler afin de remercier et louer Ton grand Nom pour Tes miracles, Tes merveilles et Ton salut.',
    },
  },
  es: {
    title: 'Hanerot Halalu',
    subtitle: 'Se recita inmediatamente después de encender la primera vela',
    byNusach: {
      chabad:
        'Encendemos estas luces por los milagros, las redenciones, las proezas, las salvaciones, las maravillas y los consuelos que hiciste por nuestros antepasados en aquellos días, en esta época, por medio de Tus santos sacerdotes. Durante los ocho días de Jánuca estas luces son sagradas y no tenemos permiso para hacer uso cotidiano de ellas, sino solo contemplarlas, para agradecer a Tu Nombre por Tus milagros, Tus maravillas y Tu salvación.',
      ashkenaz:
        'Encendemos estas luces por los milagros, las maravillas, las salvaciones y las batallas que hiciste por nuestros antepasados en aquellos días, en esta época, por medio de Tus santos sacerdotes. Durante los ocho días de Jánuca estas luces son sagradas y solo podemos contemplarlas, para dar gracias y alabar a Tu gran Nombre por Tus milagros, Tus maravillas y Tu salvación.',
      sephardi:
        'Encendemos estas luces por los milagros, las redenciones, las proezas, las salvaciones, las maravillas y los consuelos que hiciste por nuestros antepasados en aquellos días, en esta época, por medio de Tus santos sacerdotes. Durante los ocho días de Jánuca estas luces son sagradas y solo tenemos permiso para contemplarlas, a fin de agradecer a Tu Nombre por Tus milagros, Tu salvación y Tus maravillas.',
      yemenite:
        'Encendemos estas luces por las salvaciones, los milagros, las maravillas y las batallas que hiciste por nuestros antepasados en aquellos días, en esta época, por medio de Tus santos sacerdotes. Durante los ocho días de Jánuca estas luces son sagradas y solo podemos contemplarlas para agradecer y alabar a Tu gran Nombre por Tus milagros, Tus maravillas y Tu salvación.',
    },
  },
  ru: {
    title: 'Ханерот Халалу',
    subtitle: 'Произносят сразу после зажигания первой свечи',
    byNusach: {
      chabad:
        'Эти свечи мы зажигаем в память о чудесах, избавлениях, могучих деяниях, спасениях, дивных знамениях и утешениях, которые Ты совершил для наших отцов в те дни, в это время, через Твоих святых священников. Во все восемь дней Хануки эти огни священны, и нам не дозволено пользоваться ими, а лишь смотреть на них, чтобы благодарить Имя Твоё за чудеса Твои, дивные деяния Твои и спасение Твоё.',
      ashkenaz:
        'Эти свечи мы зажигаем в память о чудесах, дивных знамениях, спасениях и битвах, которые Ты совершил для наших отцов в те дни, в это время, через Твоих святых священников. Во все восемь дней Хануки эти огни священны, и нам дозволено лишь смотреть на них, чтобы благодарить и прославлять великое Имя Твоё за чудеса Твои, дивные деяния Твои и спасение Твоё.',
      sephardi:
        'Эти свечи мы зажигаем в память о чудесах, избавлениях, могучих деяниях, спасениях, дивных знамениях и утешениях, которые Ты совершил для наших отцов в те дни, в это время, через Твоих святых священников. Во все восемь дней Хануки эти огни священны, и нам дозволено лишь созерцать их, чтобы благодарить Имя Твоё за чудеса Твои, спасение Твоё и дивные деяния Твои.',
      yemenite:
        'Эти свечи мы зажигаем в память о спасениях, чудесах, дивных знамениях и битвах, которые Ты совершил для наших отцов в те дни, в это время, через Твоих святых священников. Во все восемь дней Хануки эти огни священны, и нам дозволено лишь смотреть на них, чтобы благодарить и прославлять великое Имя Твоё за чудеса Твои, дивные деяния Твои и спасение Твоё.',
    },
  },
};

export function getLocalizedHaneirot(nusachId: NusachId, lang: SiteLangId): LocalizedHaneirot {
  const base = NUSACH_CONFIGS[nusachId].haneirotHalalu;
  const tr = HANEIROT_TRANSLATIONS[lang] ?? HANEIROT_TRANSLATIONS.en;
  return {
    title: tr.title,
    subtitle: tr.subtitle,
    hebrew: base.hebrew,
    transliteration: getLocalizedHaneirotTransliteration(nusachId, lang),
    translation: tr.byNusach[nusachId],
  };
}

const PSALM_30_TRANSLATIONS: Record<
  SiteLangId,
  { title: string; subtitle: string; translation: string }
> = {
  en: {
    title: PSALM_30.title,
    subtitle: PSALM_30.subtitle,
    translation: PSALM_30.english,
  },
  he: {
    title: 'מִזְמוֹר שִׁיר חֲנֻכַּת הַבַּיִת (תהילים ל׳)',
    subtitle: 'נאמר לאחר הדלקת הנרות במנהג עדות המזרח ותימן',
    translation: '',
  },
  fr: {
    title: 'Mizmor Chir Hanoukat HaBayit (Psaume 30)',
    subtitle: 'Récité après l’allumage selon les traditions séfarade et yéménite',
    translation:
      'Psaume, cantique pour l’inauguration de la Maison, par David. Je T’exalte, Éternel, car Tu m’as relevé et n’as pas permis que mes ennemis se réjouissent à mon sujet. Éternel mon D-ieu, j’ai crié vers Toi et Tu m’as guéri… Tu as changé mon deuil en allégresse, Tu as délié mon cilice et m’as ceint de joie, afin que mon âme chante Tes louanges sans se taire. Éternel mon D-ieu, je Te rendrai grâce à jamais.',
  },
  es: {
    title: 'Mizmor Shir Janukat HaBayit (Salmo 30)',
    subtitle: 'Se recita tras el encendido según las tradiciones sefardí y yemení',
    translation:
      'Salmo, cántico para la dedicación de la Casa, de David. Te exaltaré, Eterno, porque me has levantado y no dejaste que mis enemigos se alegraran de mí. Eterno, D-os mío, a Ti clamé y me sanaste… Cambiaste mi lamento en danza; desataste mi cilicio y me ceñiste de alegría, para que mi alma cante alabanzas a Ti y no calle. Eterno, D-os mío, te agradeceré para siempre.',
  },
  ru: {
    title: 'Мизмор шир ханукат а-байт (Псалом 30)',
    subtitle: 'Читают после зажигания свечей в сефардской и йеменской традициях',
    translation:
      'Псалом, песнь при обновлении Дома, Давида. Превознесу Тебя, Г-сподь, ибо Ты поднял меня и не дал врагам моим восторжествовать надо мною. Г-сподь, Б-г мой, я воззвал к Тебе, и Ты исцелил меня… Ты обратил сетование моё в ликование, снял с меня вретище и препоясал меня радостью, дабы воспевала Тебя душа моя и не умолкала. Г-сподь, Б-г мой, вовек буду благодарить Тебя.',
  },
};

export function getLocalizedPsalm30(lang: SiteLangId): LocalizedPsalm30 {
  const tr = PSALM_30_TRANSLATIONS[lang] ?? PSALM_30_TRANSLATIONS.en;
  return {
    title: tr.title,
    subtitle: tr.subtitle,
    hebrew: PSALM_30.hebrew,
    transliteration: getLocalizedPsalm30Transliteration(lang),
    translation: tr.translation,
  };
}

const MAOZ_TRANSLATIONS: Record<
  SiteLangId,
  { title: string; subtitle: string; stanzas: Array<{ label: string; translation: string }> }
> = {
  en: {
    title: MAOZ_TZUR.title,
    subtitle: MAOZ_TZUR.subtitle,
    stanzas: MAOZ_TZUR.stanzas.map((s) => ({ label: s.label, translation: s.english })),
  },
  he: {
    title: 'מָעוֹז צוּר',
    subtitle: 'פיוט חנוכה המסורתי המלא — כל ששת הבתים',
    stanzas: [
      { label: 'בית א׳ · חנוכת המזבח', translation: '' },
      { label: 'בית ב׳ · יציאת מצרים', translation: '' },
      { label: 'בית ג׳ · גלות בבל ושיבת ציון', translation: '' },
      { label: 'בית ד׳ · נס פורים', translation: '' },
      { label: 'בית ה׳ · יוונים ונס פך השמן', translation: '' },
      { label: 'בית ו׳ · תפילה לגאולה השלמה', translation: '' },
    ],
  },
  fr: {
    title: 'Maoz Tsour',
    subtitle: 'Hymne traditionnel complet de Hanoucca — Les six strophes',
    stanzas: [
      {
        label: 'Strophe 1 · Inauguration de l’Autel',
        translation:
          'Rocher puissant de mon salut, il est doux de Te louer. Rétablis ma Maison de prière, où nous offrirons un sacrifice d’action de grâce. Lorsque Tu mettras fin à l’ennemi grondant, j’achèverai par un chant l’inauguration de l’Autel.',
      },
      {
        label: 'Strophe 2 · Délivrance d’Égypte',
        translation:
          'Mon âme fut rassasiée de maux, mes forces s’épuisèrent dans l’affliction ; ils rendirent ma vie amère sous le joug de l’Égypte. Mais de Sa main puissante Il fit sortir Son peuple choisi, tandis que l’armée de Pharaon sombra comme une pierre dans les abîmes.',
      },
      {
        label: 'Strophe 3 · Retour de Babylone',
        translation:
          'Il m’introduisit dans Son saint sanctuaire, mais là non plus je ne trouvai le repos ; un oppresseur vint m’exiler parce que je m’étais égaré. Je bus la coupe amère et faillis périr — puis Babylone tomba, Zorobabel se leva, et au terme de soixante-dix ans je fus sauvé.',
      },
      {
        label: 'Strophe 4 · Le miracle de Pourim',
        translation:
          'L’Agaguite fils d’Hamedata voulut abattre le cèdre élevé qu’était Mordékhaï, mais son complot devint son propre piège et son orgueil fut réduit au silence. Tu élevas la tête du fils de Benjamin et effaças le nom de l’ennemi.',
      },
      {
        label: 'Strophe 5 · Les Hasmonéens et le miracle de l’huile',
        translation:
          'Les Grecs se rassemblèrent contre moi aux jours des Hasmonéens ; ils brisèrent les murs de mes tours et souillèrent toutes les huiles. De la fiole qui resta, un miracle s’accomplit pour les roses ; les sages instituèrent huit jours de chants et d’allégresse.',
      },
      {
        label: 'Strophe 6 · Prière pour la délivrance complète',
        translation:
          'Dévoile Ton bras saint et rapproche le temps du salut ; défends Tes fidèles serviteurs contre l’oppression. Car la délivrance tarde et l’épreuve semble sans fin — dissipe l’ombre et suscite pour nous les sept bergers de paix.',
      },
    ],
  },
  es: {
    title: 'Maoz Tzur',
    subtitle: 'Himno tradicional completo de Jánuca — Las seis estrofas',
    stanzas: [
      {
        label: 'Estrofa 1 · Dedicación del Altar',
        translation:
          'Roca poderosa de mi salvación, alabarte es un deleite. Restaura mi Casa de oración y allí ofreceremos gratitud. Cuando dispongas el fin del enemigo, concluiré con cántico e himno la dedicación del Altar.',
      },
      {
        label: 'Estrofa 2 · Liberación de Egipto',
        translation:
          'De males se sació mi alma y mi fuerza se consumió en pesar; amargaron mi vida con dureza en la esclavitud de Egipto. Mas con Su mano poderosa sacó a Su pueblo escogido, mientras el ejército del Faraón se hundió como piedra en las profundidades.',
      },
      {
        label: 'Estrofa 3 · Retorno de Babilonia',
        translation:
          'Me trajo a Su santo santuario, pero tampoco allí hallé sosiego; vino el opresor y me exilió porque me desvié. Bebí copa amarga y casi perecí; luego cayó Babilonia, se alzó Zorobabel, y al cabo de setenta años fui salvado.',
      },
      {
        label: 'Estrofa 4 · El milagro de Purim',
        translation:
          'El agagueo hijo de Hamedata quiso derribar al alto ciprés Mordejái, mas su trama se volvió su propia trampa y su orgullo fue silenciado. Alzaste la cabeza del benjaminita y borraste el nombre del enemigo.',
      },
      {
        label: 'Estrofa 5 · Los Macabeos y el milagro del aceite',
        translation:
          'Los griegos se reunieron contra mí en los días de los Jashmonaím; derribaron los muros de mis torres e impurificaron todos los aceites. De la vasija restante ocurrió un milagro para las rosas; los sabios fijaron ocho días de canto y júbilo.',
      },
      {
        label: 'Estrofa 6 · Plegaria por la redención completa',
        translation:
          'Descubre Tu santo brazo y acerca el tiempo de la salvación; reivindica a Tus fieles siervos de la opresión. Porque la redención se ha prolongado y los días de aflicción no terminan: disipa la sombra y levanta para nosotros a los siete pastores de paz.',
      },
    ],
  },
  ru: {
    title: 'Маоз Цур',
    subtitle: 'Полный традиционный гимн Хануки — все шесть строф',
    stanzas: [
      {
        label: 'Строфа 1 · Освящение Жертвенника',
        translation:
          'Оплот спасения моего, Тебе пристало возносить хвалу! Восстанови Дом молитвы моей, и там мы принесём благодарственную жертву. Когда Ты сокрушишь свирепого врага, я завершу песней и псалмом освящение Жертвенника.',
      },
      {
        label: 'Строфа 2 · Исход из Египта',
        translation:
          'Бедами пресытилась душа моя, в скорби истощились силы мои; горечью наполнили жизнь мою в египетском рабстве. Но Своею могучею рукой Он вывел Свой избранный народ, а войско фараона кануло, как камень, в пучину.',
      },
      {
        label: 'Строфа 3 · Возвращение из Вавилона',
        translation:
          'В Свой святой чертог Он привёл меня, но и там не обрёл я покоя; пришёл притеснитель и изгнал меня за отступничество. Горькую чашу я испил и едва не погиб — но пал Вавилон, восстал Зерубавель, и спустя семьдесят лет я был спасён.',
      },
      {
        label: 'Строфа 4 · Чудо Пурима',
        translation:
          'Потомок Агага, сын Амедаты, задумал срубить высокий кипарис — Мордехая, но замысел его стал ему же ловушкой, и гордыня его умолкла. Ты вознёс главу сына Вениамина и стёр имя врага.',
      },
      {
        label: 'Строфа 5 · Хасмонеи и чудо кувшина масла',
        translation:
          'Греки ополчились на меня во дни Хасмонеев, проломили стены башен моих и осквернили все масла. Но из уцелевшего кувшина свершилось чудо для Израиля, и мудрецы установили восемь дней песней и ликования.',
      },
      {
        label: 'Строфа 6 · Молитва о полном Избавлении',
        translation:
          'Яви святую десницу Твою и приблизь час спасения; защити верных рабов Твоих от притеснения. Ибо долго тянется ожидание, и бедам не видно конца — развей тьму и воздвигни нам семерых пастырей мира.',
      },
    ],
  },
};

export function getLocalizedMaozTzur(lang: SiteLangId): LocalizedMaozTzur {
  const tr = MAOZ_TRANSLATIONS[lang] ?? MAOZ_TRANSLATIONS.en;
  return {
    title: tr.title,
    subtitle: tr.subtitle,
    stanzas: MAOZ_TZUR.stanzas.map((s, idx) => ({
      label: tr.stanzas[idx]?.label ?? s.label,
      hebrew: s.hebrew,
      transliteration: getLocalizedMaozStanzaTransliteration(idx, lang),
      translation: tr.stanzas[idx]?.translation ?? s.english,
    })),
  };
}

const LOCALIZED_LAWS: Record<SiteLangId, LocalizedLaw[]> = {
  en: CHABAD_LAWS,
  he: [
    {
      id: 'rambam-shape',
      title: 'חנוכיית הרמב״ם בעלת הקנים הישרים',
      summary: 'קנים אלכסוניים ישרים העולים מן הקנה המרכזי',
      detail:
        'על פי חקר הרבי מליובאוויטש בציור ידו של הרמב״ם למנורת המקדש, מנהג חב״ד להדר בחנוכייה בעלת קנים ישרים באלכסון ולא מעוגלים. שמונת קני החנוכה עומדים בשורה ישרה ואחידה, והשמש גבוה מהם.',
    },
    {
      id: 'direction',
      title: 'מניחים מימין לשמאל, מדליקים משמאל לימין',
      summary: 'מוסיפים כל נר חדש לשמאל, ומתחילים להדליק בנר החדש ביותר',
      detail:
        'בלילה הראשון מניחים נר אחד בימין. בכל לילה מוסיפים נר אחד משמאלו. בעת ההדלקה מדליקים את השמש, מברכים, ומתחילים להדליק מן הנר השמאלי החדש ביותר והולכים ימינה.',
    },
    {
      id: 'oil-wax',
      title: 'שמן זית זך או נרות שעווה',
      summary: 'שמן זית זך ופתילות כותנה הם ההידור המובחר ביותר',
      detail:
        'מאחר שנס החנוכה אירע בשמן זית זך בבית המקדש, הדלקה בשמן זית ופתילות כותנה היא ההידור המהודר ביותר. גם נרות שעווה או נרות חנוכה כשרים לחלוטין ובלבד שידלקו לפחות חצי שעה אחר צאת הכוכבים.',
    },
    {
      id: 'placement',
      title: 'בפתח הבית מול המזוזה',
      summary: 'להקיף את הבית במצוות (מנהג חב״ד)',
      detail:
        'מנהג חב״ד להדליק את החנוכייה בתוך הבית בפתח מרכזי, מצד שמאל בכניסה — ממש מול המזוזה שמימין — מתחת לעשרה טפחים (כ-80 ס״מ) אם אפשר, או על שולחן קטן ליד הפתח.',
    },
    {
      id: 'timing',
      title: 'זמן ההדלקה (חול, ערב שבת ומוצאי שבת)',
      summary: 'מיד אחר השקיעה בחול; לפני נרות שבת בערב שבת',
      detail:
        'בימות החול נוהגים בחב״ד להדליק מיד לאחר השקיעה עם שמן שיספיק לחצי שעה אחרי צאת הכוכבים. בערב שבת מדליקים נרות חנוכה לפני נרות שבת, ובמוצאי שבת מבדילים תחילה ואחר כך מדליקים.',
    },
    {
      id: 'watching',
      title: 'ישיבה ליד הנרות ודמי חנוכה',
      summary: 'חצי שעה של שלווה, ניגונים ונדיבות לב',
      detail:
        'במשך חצי השעה הראשונה להדלקה נוהגים בחב״ד לשבת ליד הנרות, לספר את סיפור הנס, לשיר ניגונים ולתת דמי חנוכה לילדים — ולחנכם להפריש מיד חלק לצדקה.',
    },
  ],
  fr: [
    {
      id: 'rambam-shape',
      title: 'La Ménorah du Rambam à branches droites',
      summary: 'Branches diagonales droites s’élevant de la tige centrale',
      detail:
        'Selon les recherches du Rabbi de Loubavitch sur le dessin original du Rambam, la coutume Habad privilégie une ménorah à branches droites en diagonale, avec huit coupelles alignées et le Chamach surélevé.',
    },
    {
      id: 'direction',
      title: 'Placer de droite à gauche, allumer de gauche à droite',
      summary: 'Ajouter chaque nouvelle bougie vers la gauche et l’allumer en premier',
      detail:
        'Le 1er soir, placez une bougie tout à droite. Chaque soir, ajoutez-en une à sa gauche. Lors de l’allumage, commencez par le Chamach, récitez les bénédictions, puis allumez d’abord la bougie la plus à gauche en allant vers la droite.',
    },
    {
      id: 'oil-wax',
      title: 'Huile d’olive ou bougies de cire',
      summary: 'L’huile d’olive pure avec mèches de coton est la plus belle coutume',
      detail:
        'Parce que le miracle de Hanoucca eut lieu avec de l’huile d’olive pure au Temple, l’huile d’olive est la manière la plus accomplie. Les bougies en cire sont pleinement valables si elles brûlent au moins 30 minutes après la tombée de la nuit.',
    },
    {
      id: 'placement',
      title: 'À l’entrée face à la Mézouza',
      summary: 'Entourer le foyer de mitsvot (coutume Habad)',
      detail:
        'La coutume Habad est d’allumer la ménorah à l’intérieur, à gauche de l’entrée face à la Mézouza à droite, afin d’être entouré de mitsvot en franchissant le seuil.',
    },
    {
      id: 'timing',
      title: 'Quand allumer (semaine, vendredi et samedi soir)',
      summary: 'Juste après le coucher du soleil en semaine ; avant Chabbath vendredi',
      detail:
        'En semaine, on allume juste après le coucher du soleil avec assez d’huile pour 30 minutes après la nuit. Vendredi, allumez Hanoucca AVANT les bougies de Chabbath. Samedi soir, faites d’abord la Havdala.',
    },
    {
      id: 'watching',
      title: 'Contempler les lumières et offrir les pièces de Hanoucca',
      summary: 'Trente minutes de sérénité, chants et générosité',
      detail:
        'Pendant la première demi-heure, la coutume est de rester près de la ménorah, chanter des nigounim et offrir de la monnaie de Hanoucca (Guélt) aux enfants en leur apprenant à donner à la Tsédaka.',
    },
  ],
  es: [
    {
      id: 'rambam-shape',
      title: 'La Menorá del Rambam de brazos rectos',
      summary: 'Brazos diagonales rectos que ascienden desde el eje central',
      detail:
        'Siguiendo la investigación del Rebe de Lubavitch sobre el dibujo original del Rambam, la costumbre de Jabad favorece una menorá de brazos diagonales rectos, ocho copas niveladas y el Shamash elevado.',
    },
    {
      id: 'direction',
      title: 'Colocar de derecha a izquierda, encender de izquierda a derecha',
      summary: 'Añade cada nueva vela hacia la izquierda y enciéndela primero',
      detail:
        'En la 1.ª noche coloca una vela a la derecha. Cada noche añade otra hacia la izquierda. Al encender, prende el Shamash, recita las bendiciones y comienza por la vela más nueva (izquierda) avanzando hacia la derecha.',
    },
    {
      id: 'oil-wax',
      title: 'Aceite de oliva o velas de cera',
      summary: 'El aceite de oliva puro con mechas de algodón es la costumbre preferida',
      detail:
        'Como el milagro ocurrió con aceite de oliva puro en el Templo, encender con aceite de oliva es la forma más hermosa. Las velas de cera también son plenamente válidas si arden al menos 30 minutos tras el anochecer.',
    },
    {
      id: 'placement',
      title: 'En el umbral frente a la Mezuzá',
      summary: 'Rodear el hogar de mitzvot (costumbre de Jabad)',
      detail:
        'La costumbre de Jabad es encender la menorá en el lado izquierdo de una puerta principal al entrar, justo frente a la Mezuzá del lado derecho.',
    },
    {
      id: 'timing',
      title: 'Cuándo encender (semana, viernes y sábado por la noche)',
      summary: 'Tras el atardecer entre semana; antes de Shabat el viernes',
      detail:
        'Entre semana se enciende justo al ponerse el sol con combustible para 30 minutos tras la noche. El viernes se enciende ANTES de las velas de Shabat; el sábado por la noche, después de la Havdalá.',
    },
    {
      id: 'watching',
      title: 'Sentarse junto a las luces y dar Gelt de Jánuca',
      summary: 'Media hora de calma, cantos y generosidad',
      detail:
        'Durante los primeros 30 minutos es costumbre sentarse junto a la menorá, cantar nigunim y dar monedas de Jánuca (Gelt) a los niños, enseñándoles a apartar una parte para Tzedaká.',
    },
  ],
  ru: [
    {
      id: 'rambam-shape',
      title: 'Ханукия Рамбама с прямыми ветвями',
      summary: 'Прямые диагональные ветви, расходящиеся от центрального ствола',
      detail:
        'Согласно исследованиям Любавичского Ребе по рисунку Рамбама, обычай Хабада — использовать ханукию с прямыми диагональными ветвями, восемью чашами на одном уровне и приподнятым шамашем.',
    },
    {
      id: 'direction',
      title: 'Ставим справа налево, зажигаем слева направо',
      summary: 'Добавляйте новую свечу слева и зажигайте её первой',
      detail:
        'В 1-й вечер поставьте свечу справа. Каждый следующий вечер добавляйте свечу левее. Зажгите шамаш, произнесите благословения и зажигайте свечи начиная с самой новой (слева) направо.',
    },
    {
      id: 'oil-wax',
      title: 'Оливковое масло или восковые свечи',
      summary: 'Чистое оливковое масло с хлопковыми фитилями — лучший обычай',
      detail:
        'Поскольку чудо Хануки произошло с чистым оливковым маслом в Храме, оливковое масло — самый почётный выбор. Восковые свечи также полностью кошерны, если горят не менее 30 минут после выхода звёзд.',
    },
    {
      id: 'placement',
      title: 'У дверного проёма напротив мезузы',
      summary: 'Окружая дом заповедями (обычай Хабада)',
      detail:
        'По обычаю Хабада ханукию ставят внутри дома у дверного проёма слева при входе — прямо напротив мезузы справа, чтобы при входе человек был окружён заповедями.',
    },
    {
      id: 'timing',
      title: 'Время зажигания (будни, пятница и исход субботы)',
      summary: 'Сразу после заката в будни; до субботних свечей в пятницу',
      detail:
        'В будни зажигают сразу после захода солнца (масла должно хватить на 30 минут после темноты). В пятницу — ДО субботних свечей, а в субботу вечером — ПОСЛЕ Авдалы.',
    },
    {
      id: 'watching',
      title: 'Полчаса у огней и хануке-гелт',
      summary: 'Тридцать минут покоя, нигунов и щедрости',
      detail:
        'Первые 30 минут после зажигания принято не работать, посидеть рядом с огнями, спеть нигуны и подарить детям ханукальные деньги (гелт), приучая сразу откладывать часть на цдаку.',
    },
  ],
};

export function getLocalizedChabadLaws(lang: SiteLangId): LocalizedLaw[] {
  return LOCALIZED_LAWS[lang] ?? LOCALIZED_LAWS.en;
}

export interface LocalizedDailyExtra {
  hebrewDate: string;
  subtitle: string;
  openingParagraph: string;
  bodyParagraphs: string[];
  pullQuote: string;
  pullQuoteAttribution: string;
  dailyActionTitle: string;
  dailyActionDescription: string;
}

const DAILY_EXTRA: Partial<Record<SiteLangId, Record<number, LocalizedDailyExtra>>> = {
  he: {
    1: {
      hebrewDate: 'כ״ה בכסלו',
      subtitle: 'מדוע אין נלחמים בחושך במקלות — אלא מדליקים מעט אור',
      openingParagraph:
        'בלילה הראשון של חנוכה אנו מדליקים נר אחד קטן מול לילות החורף הארוכים. במבט ראשון נדמה שלהבה זעירה אחת אינה יכולה לעמוד מול חשכה כה גדולה — אך ברגע שהגפרור נוגע בפתילה, החדר כולו מתמלא אור בלי מאבק.',
      bodyParagraphs: [
        'תורת החסידות מלמדת כלל יסודי מתוך ספר התניא: ״מעט מן האור דוחה הרבה מן החושך״. החושך אינו ישות עצמאית שצריך להיאבק בה — הוא רק היעדר אור. ברגע שמכניסים נקודה אחת של אור אמיתי, החושך נסוג מאליו.',
        'זהו המסר הראשון של כ״ה בכסלו: במקום להתייאש מגודל האתגר, התחילו במעשה טוב אחד, במילה חמה אחת ובמצווה אחת מאירה.',
      ],
      pullQuote: 'אל תבזבז את כוחותיך במלחמה נגד החושך; הדלק להבה אחת בהירה, והצללים ייעלמו מאליהם.',
      pullQuoteAttribution: 'הארה חסידית ללילה הראשון של חנוכה',
      dailyActionTitle: 'האירו ניצוץ נוסף היום',
      dailyActionDescription: 'פנו לחבר, שכן או קרוב שאולי אין לו חנוכייה השנה והזמינו אותו להדליק או לחלוק רגע של אור.',
    },
    2: {
      hebrewDate: 'כ״ו בכסלו',
      subtitle: 'מחלוקת בית הלל ובית שמאי וסוד הצמיחה הרוחנית המתמדת',
      openingParagraph:
        'הערב אנו מוסיפים נר שני. ההלכה נפסקה כבית הלל — ״מוסיף והולך״ — מפני שבמעלין בקודש אין מסתפקים באור של אתמול.',
      bodyParagraphs: [
        'הנר של אתמול היה שלם ומאיר לזמנו, אך היום נדרש אור חדש. שלהבת חיה אינה עומדת במקום — היא תמיד עולה מעלה מעלה.',
        'כשאנו מדליקים תחילה את הנר החדש ביותר, אנו מכבדים את הצעד החדש של היום — דקה נוספת של לימוד, נתינה או חיוך.',
      ],
      pullQuote: 'האור של אתמול הספיק לאתמול; היום מבקש להבה חדשה.',
      pullQuoteAttribution: 'מעלין בקודש — תמיד עולים ומוסיפים באור',
      dailyActionTitle: 'הוסיפו צעד אחד של אור',
      dailyActionDescription: 'בחרו הרגל טוב שעשיתם אתמול — צדקה, לימוד או שיחת טלפון להורים — ושדרגו אותו מעט היום.',
    },
    3: {
      hebrewDate: 'כ״ז בכסלו',
      subtitle: 'הפך החתום בחותמו של כהן גדול — הטוהר הפנימי שבכל נשמה',
      openingParagraph:
        'כאשר נכנסו החשמונאים להיכל, הם מצאו פך שמן קטן אחד שנותר חתום בחותמו של כהן גדול — טהור ובלתי נגוע.',
      bodyParagraphs: [
        'הרבי מסביר כי פך השמן הזה נמצא בלב כל אדם: נקודה פנימית טהורה ששום סערה או בלבול אינם יכולים לטמא.',
        'כשמגלים את הניצוץ הפנימי הזה ומדליקים אותו, מעט שמן טהור מסוגל להאיר הרבה מעבר לכל היגיון טבעי.',
      ],
      pullQuote: 'במעמקי כל לב שמור פך שמן טהור אחד שנותר חתום וממתין להידלק.',
      pullQuoteAttribution: 'תורת החסידות על פך השמן',
      dailyActionTitle: 'מצאו רגע של כוונה טהורה',
      dailyActionDescription: 'עשו היום מעשה חסד שקט שאיש אינו יודע עליו — למען הטוב שבעצם הנתינה.',
    },
    4: {
      hebrewDate: 'כ״ח בכסלו',
      subtitle: 'להציב את האור בפתח הבית — להאיר גם את רשות הרבים',
      openingParagraph:
        'בניגוד למצוות רבות הנעשות בפנים הבית, נרות חנוכה מיועדים לפרסומי ניסא — להאיר החוצה אל החושך שבחוץ.',
      bodyParagraphs: [
        'במנהג חב״ד מניחים את החנוכייה בפתח מול המזוזה, כדי שהבית כולו יהיה מוקף בקדושה ובאור.',
        'אין שומרים את האור לעצמנו בלבד — תפקידה של השלהבת להקרין חום ותקווה אל כל עובר אורח.',
      ],
      pullQuote: 'אור חנוכה אינו נועד רק לחדר המואר — הוא נולד כדי להאיר את החוץ.',
      pullQuoteAttribution: 'פרסומי ניסא — להביא אור לעולם',
      dailyActionTitle: 'שתפו את האור עם הסביבה',
      dailyActionDescription: 'ברכו היום לשלום חבר לעבודה, שכן או מכר במילים חמות של חנוכה שמח.',
    },
    5: {
      hebrewDate: 'כ״ט בכסלו',
      subtitle: 'הלילה החמישי — כאשר האור עובר את מחצית הדרך ואינו חל בשבת',
      openingParagraph:
        'הלילה החמישי הוא נקודת המפנה של חנוכה: יותר ממחצית החנוכייה כבר מאירה, והאור גובר על החושך באופן מובהק.',
      bodyParagraphs: [
        'חז״ל מציינים שהלילה החמישי של חנוכה לעולם אינו חל בליל שבת — תזכורת שאור התורה והמצוות מאיר דווקא בתוך שגרת ימי החול.',
        'בימים אלה נוהגים להרבות בדמי חנוכה ובצדקה, ולהפוך את הגשמיות עצמה לכלי לאור.',
      ],
      pullQuote: 'דווקא באמצע ימי החול פורץ האור במלוא עוצמתו.',
      pullQuoteAttribution: 'שיחות קודש ללילה החמישי',
      dailyActionTitle: 'תנו דמי חנוכה וצדקה',
      dailyActionDescription: 'תנו היום צדקה בשמחה, ואם יש ילדים בבית — תנו להם דמי חנוכה ושימו יחד מטבע בקופת הצדקה.',
    },
    6: {
      hebrewDate: 'ל׳ בכסלו · א׳ דר״ח טבת',
      subtitle: 'ראש חודש טבת בתוך חנוכה — חיבור של התחדשות והודאה',
      openingParagraph:
        'ביום השישי אנו חוגגים את ראש חודש טבת בתוך ימי החנוכה, ומוסיפים את שירת ההלל והתחדשות הירח לאור הנרות.',
      bodyParagraphs: [
        'הירח מתמעט ומתחדש מדי חודש — בדיוק כמו כוח ההתחדשות של הנשמה היהודית בכל דור.',
        'כשאור החנוכה פוגש את ראש החודש, אנו מקבלים כוח לפתוח חודש חדש בשמחה ובביטחון.',
      ],
      pullQuote: 'כל חודש חדש הוא הזדמנות להתחיל מחדש באור גדול יותר.',
      pullQuoteAttribution: 'ראש חודש טבת בחנוכה',
      dailyActionTitle: 'קבלו החלטה טובה לחודש החדש',
      dailyActionDescription: 'קבעו לעצמכם צעד חיובי אחד ובר-ביצוע שתרצו להמשיך בו גם לאחר ימי החנוכה.',
    },
    7: {
      hebrewDate: 'א׳ בטבת · ב׳ דר״ח טבת',
      subtitle: 'שבעת הנרות — שלמות הטבע המתעלה אל הקדושה',
      openingParagraph:
        'שבעה נרות מאירים הערב, כמניין שבעת קני מנורת המקדש ושבעת ימי השבוע.',
      bodyParagraphs: [
        'המספר שבע מסמל את שלמות עולם הטבע — הבית, המשפחה, העבודה והזמן — כשהם מתקדשים באור של מעלה.',
        'לפני שנגיע מחר אל המספר שמונה שמעל הטבע, אנו מאירים כל פינה בשבעת ימי חיינו.',
      ],
      pullQuote: 'קדשו את שבעת ימי השגרה, והם עצמם יהפכו למשכן של אור.',
      pullQuoteAttribution: 'שבעת הנרות ושלמות העולם',
      dailyActionTitle: 'הביאו שמחה לשולחן הבית',
      dailyActionDescription: 'הקדישו הערב חצי שעה ללא מסכים ליד הנרות עם שיחה משפחתית, משחק סביבון או ניגון משותף.',
    },
    8: {
      hebrewDate: 'ב׳ בטבת · זֹאת חֲנֻכָּה',
      subtitle: 'זאת חנוכה — אור השמונה שלמעלה מן הטבע שנשאר איתנו כל השנה',
      openingParagraph:
        'כל שמונת הנרות דולקים הערב במלוא תפארתם! ״זאת חנוכה״ הוא שיא החג — חותם של אור שנשאר איתנו לאורך השנה כולה.',
      bodyParagraphs: [
        'שמונה מסמל את מה שמעבר לגבולות הטבע והרגיל. כל השבעה הביאו אותנו עד כאן, והנר השמיני פותח פתח לאינסוף.',
        'גם לאחר שהנרות כבים, האור של שמונת הימים מלווה אותנו אל תוך השנה החדשה בשמחה, באמונה ובאהבת ישראל.',
      ],
      pullQuote: 'הנרות נכבים בסוף הערב — אך האור של זאת חנוכה ממשיך להאיר כל השנה.',
      pullQuoteAttribution: 'זאת חנוכה · חותם האור',
      dailyActionTitle: 'קחו את אור חנוכה הלאה',
      dailyActionDescription: 'אמרו מילת תודה עמוקה לה׳ ולאנשים היקרים לכם, והמשיכו להוסיף מעשה של אור בכל יום.',
    },
  },
  fr: {
    1: {
      hebrewDate: '25 Kislev',
      subtitle: 'Pourquoi l’on ne chasse pas l’obscurité avec un bâton, mais avec une flamme',
      openingParagraph:
        'Le premier soir de Hanoucca, nous allumons une humble flamme face aux plus longues nuits d’hiver. Dès que la mèche s’embrase, toute la pièce se transforme sans combat.',
      bodyParagraphs: [
        'La Hassidout enseigne d’après le Tanya : « Un peu de lumière repousse beaucoup d’obscurité. » L’obscurité n’est que l’absence de lumière ; il suffit d’introduire un point lumineux pour qu’elle recule aussitôt.',
        'Tel est le message du 25 Kislev : commencez par un geste concret de bonté, une parole chaleureuse, une mitsva accomplie avec cœur.',
      ],
      pullQuote: 'Ne dépensez pas vos forces à combattre les ténèbres ; allumez une flamme claire et les ombres disparaîtront.',
      pullQuoteAttribution: 'Enseignement hassidique pour le 1er soir de Hanoucca',
      dailyActionTitle: 'Allumez une étincelle de plus aujourd’hui',
      dailyActionDescription: 'Contactez un ami, un voisin ou un proche qui n’a peut-être pas de ménorah cette année et partagez un moment de Hanoucca.',
    },
    2: {
      hebrewDate: '26 Kislev',
      subtitle: 'Le débat de Hillel et Chamaï et le secret de la croissance spirituelle',
      openingParagraph:
        'Ce soir nous ajoutons une deuxième bougie. La loi suit Hillel : nous augmentons la lumière chaque soir car en matière de sainteté, on s’élève toujours.',
      bodyParagraphs: [
        'La flamme d’hier était belle et complète pour hier, mais aujourd’hui appelle une lumière nouvelle.',
        'En allumant d’abord la bougie la plus récente, nous honorons chaque pas en avant dans le bien.',
      ],
      pullQuote: 'La lumière d’hier suffisait pour hier ; aujourd’hui demande une nouvelle flamme.',
      pullQuoteAttribution: 'Ma’aline Bakodech — Toujours croître en sainteté',
      dailyActionTitle: 'Ajoutez un petit pas de lumière',
      dailyActionDescription: 'Choisissez une bonne habitude d’hier — charité, étude ou appel à un proche — et rehaussez-la aujourd’hui.',
    },
    3: {
      hebrewDate: '27 Kislev',
      subtitle: 'La fiole scellée du Grand Prêtre — l’étincelle pure en chaque âme',
      openingParagraph:
        'Lorsque les Hasmonéens entrèrent dans le Temple, ils découvrirent une seule fiole d’huile demeurée intacte sous le sceau du Grand Prêtre.',
      bodyParagraphs: [
        'La Hassidout enseigne que cette fiole intacte existe en chacun de nous : un point intérieur pur qu’aucune épreuve ne peut altérer.',
        'Lorsqu’on allume cette étincelle authentique, sa lumière dépasse toutes les limites naturelles.',
      ],
      pullQuote: 'Au fond de chaque cœur repose une fiole d’huile pure qui n’attend qu’à briller.',
      pullQuoteAttribution: 'Enseignement sur la fiole d’huile pure',
      dailyActionTitle: 'Posez un geste d’une pure intention',
      dailyActionDescription: 'Accomplissez aujourd’hui un acte de bonté discret, uniquement pour la joie de faire le bien.',
    },
    4: {
      hebrewDate: '28 Kislev',
      subtitle: 'Placer la lumière au seuil — rayonner vers le monde extérieur',
      openingParagraph:
        'La ménorah est allumée pour « Pirsoumé Nissa » — proclamer le miracle et éclairer l’obscurité du dehors.',
      bodyParagraphs: [
        'Selon la coutume Habad, la ménorah fait face à la Mézouza à l’entrée du foyer, entourant la maison de mitsvot.',
        'La vraie lumière ne se garde pas enfermée : elle réchauffe et inspire tous ceux qui croisent notre chemin.',
      ],
      pullQuote: 'La lumière de Hanoucca n’est pas faite pour une pièce déjà éclairée ; elle est née pour illuminer le dehors.',
      pullQuoteAttribution: 'Pirsoumé Nissa — Partager la lumière',
      dailyActionTitle: 'Partagez un rayon de chaleur',
      dailyActionDescription: 'Adressez aujourd’hui un vœu chaleureux de Hanoucca Saméah à un voisin, un collègue ou un ami.',
    },
    5: {
      hebrewDate: '29 Kislev',
      subtitle: 'Le cinquième soir — quand la lumière franchit la majorité',
      openingParagraph:
        'Au cinquième soir, plus de la moitié de la ménorah rayonne : la lumière l’emporte clairement sur l’ombre.',
      bodyParagraphs: [
        'Les Sages notent que le 5e soir ne tombe jamais le vendredi soir — signe que la lumière de Hanoucca brille au cœur même de la semaine ordinaire.',
        'C’est aussi le moment privilégié pour donner les pièces de Hanoucca (Guélt) et accroître la Tsédaka.',
      ],
      pullQuote: 'C’est au cœur des jours ordinaires que la lumière révèle toute sa force.',
      pullQuoteAttribution: 'Enseignement pour le 5e soir',
      dailyActionTitle: 'Offrez la Tsédaka et le Guélt',
      dailyActionDescription: 'Donnez aujourd’hui à la charité avec joie et encouragez les enfants à partager une pièce.',
    },
    6: {
      hebrewDate: '30 Kislev · Roch Hodech Tévet',
      subtitle: 'Le nouveau mois au cœur de Hanoucca — renouveau et gratitude',
      openingParagraph:
        'Le sixième jour unit la lumière de Hanoucca au renouveau de Roch Hodech Tévet.',
      bodyParagraphs: [
        'Comme la lune qui se renouvelle chaque mois, notre âme possède une capacité infinie de recommencement.',
        'C’est le moment idéal pour choisir une résolution lumineuse qui durera au-delà de la fête.',
      ],
      pullQuote: 'Chaque nouveau mois est une invitation à recommencer avec une clarté plus grande.',
      pullQuoteAttribution: 'Roch Hodech Tévet pendant Hanoucca',
      dailyActionTitle: 'Prenez une belle résolution pour le mois',
      dailyActionDescription: 'Choisissez une action simple et positive à poursuivre durant tout le mois de Tévet.',
    },
    7: {
      hebrewDate: '1 Tévet · Roch Hodech',
      subtitle: 'Les sept lumières — élever le rythme entier de la semaine',
      openingParagraph:
        'Sept flammes brillent ce soir, rappelant les sept branches du Temple et les sept jours de la Création.',
      bodyParagraphs: [
        'Le chiffre sept représente la plénitude du monde naturel lorsqu’il est illuminé de sens et de paix.',
        'Avant d’atteindre demain le huit qui transcende la nature, sanctifions chaque instant de notre quotidien.',
      ],
      pullQuote: 'Illuminez les sept jours du quotidien et votre maison deviendra un sanctuaire de paix.',
      pullQuoteAttribution: 'Les sept lumières',
      dailyActionTitle: 'Offrez trente minutes de présence en famille',
      dailyActionDescription: 'Asseyez-vous ce soir près de la ménorah sans écrans pour chanter, jouer à la toupie et échanger.',
    },
    8: {
      hebrewDate: '2 Tévet · Zot Hanoucca',
      subtitle: 'Zot Hanoucca — la lumière du huit qui demeure toute l’année',
      openingParagraph:
        'Les huit flammes brillent ensemble dans toute leur splendeur ! Zot Hanoucca est le sommet de la fête et son sceau durable.',
      bodyParagraphs: [
        'Le chiffre huit symbolise ce qui dépasse les limites ordinaires de la nature.',
        'Même lorsque les bougies s’éteignent ce soir, la chaleur et la foi de ces huit nuits nous accompagnent toute l’année.',
      ],
      pullQuote: 'Les bougies s’éteignent en fin de soirée, mais la lumière de Zot Hanoucca éclaire toute l’année.',
      pullQuoteAttribution: 'Zot Hanoucca — Le sceau de lumière',
      dailyActionTitle: 'Prolongez la lumière toute l’année',
      dailyActionDescription: 'Exprimez votre gratitude à vos proches et choisissez un geste de lumière à garder chaque semaine.',
    },
  },
  es: {
    1: {
      hebrewDate: '25 de Kislev',
      subtitle: 'Por qué no combatimos las sombras con palos, sino con una sola llama',
      openingParagraph:
        'En la primera noche de Jánuca encendemos una modesta llama frente a las noches más largas del invierno. En cuanto el fuego toca la mecha, toda la habitación se transforma sin lucha.',
      bodyParagraphs: [
        'La Jasidut enseña según el Tanya: «Un poco de luz disipa mucha oscuridad.» La oscuridad no es una fuerza independiente, sino la ausencia de luz.',
        'Este es el primer mensaje del 25 de Kislev: comienza con un acto concreto de bondad, una palabra amable y una mitzvá hecha con cariño.',
      ],
      pullQuote: 'No gastes tus fuerzas luchando contra la oscuridad; enciende una llama clara y las sombras desaparecerán solas.',
      pullQuoteAttribution: 'Enseñanza jasídica para la 1.ª noche de Jánuca',
      dailyActionTitle: 'Enciende una chispa extra hoy',
      dailyActionDescription: 'Contacta a un amigo, vecino o familiar que quizá no tenga menorá este año e invítalo a compartir la luz.',
    },
    2: {
      hebrewDate: '26 de Kislev',
      subtitle: 'El debate de Hilel y Shamai y el secreto del crecimiento diario',
      openingParagraph:
        'Esta noche añadimos una segunda vela. La ley sigue a Hilel: aumentamos cada noche porque en santidad siempre ascendemos.',
      bodyParagraphs: [
        'La luz de ayer fue hermosa para ayer, pero hoy nos invita a dar un paso más.',
        'Al encender primero la vela más nueva, honramos cada nuevo comienzo en el bien.',
      ],
      pullQuote: 'La luz de ayer bastó para ayer; hoy pide una nueva llama.',
      pullQuoteAttribution: 'Maalín Bakódesh — Ascender siempre en santidad',
      dailyActionTitle: 'Añade un nuevo paso de luz',
      dailyActionDescription: 'Elige un buen hábito de ayer — caridad, estudio o llamar a un familiar — y elévalo hoy un poco más.',
    },
    3: {
      hebrewDate: '27 de Kislev',
      subtitle: 'La vasija sellada del Sumo Sacerdote — la pureza interior del alma',
      openingParagraph:
        'Cuando los Jashmonaím entraron al Templo, encontraron una sola vasija de aceite puro intacta con el sello del Sumo Sacerdote.',
      bodyParagraphs: [
        'La Jasidut enseña que esa vasija existe en el corazón de cada persona: una chispa pura que nada puede apagar.',
        'Cuando encendemos esa bondad auténtica, su luz supera cualquier cálculo natural.',
      ],
      pullQuote: 'En lo profundo de cada corazón aguarda una vasija de aceite puro lista para brillar.',
      pullQuoteAttribution: 'Enseñanza sobre la vasija de aceite',
      dailyActionTitle: 'Realiza un gesto de intención pura',
      dailyActionDescription: 'Haz hoy una obra de bondad silenciosa que nadie vea, solo por la alegría de dar.',
    },
    4: {
      hebrewDate: '28 de Kislev',
      subtitle: 'Colocar la luz en el umbral — iluminar hacia afuera',
      openingParagraph:
        'La menorá se enciende para «Pirsumei Nisa»: difundir el milagro e iluminar la noche exterior.',
      bodyParagraphs: [
        'Según la costumbre de Jabad, la menorá se coloca frente a la Mezuzá en la puerta, rodeando el hogar de mitzvot.',
        'La luz verdadera no se encierra: irradia esperanza a cada persona que pasa cerca.',
      ],
      pullQuote: 'La luz de Jánuca no es solo para el cuarto iluminado; nació para alumbrar el exterior.',
      pullQuoteAttribution: 'Pirsumei Nisa — Compartir la luz',
      dailyActionTitle: 'Comparte un rayo de calidez',
      dailyActionDescription: 'Saluda hoy con alegría y desea un feliz Jánuca a un vecino, colega o amigo.',
    },
    5: {
      hebrewDate: '29 de Kislev',
      subtitle: 'La quinta noche — cuando la luz supera la mitad del camino',
      openingParagraph:
        'En la quinta noche más de la mitad de la menorá brilla: la luz prevalece con claridad sobre la penumbra.',
      bodyParagraphs: [
        'Los sabios señalan que la 5.ª noche nunca cae en Shabat, recordándonos llevar la luz al centro mismo de los días laborables.',
        'Es también momento especial para dar monedas de Jánuca (Gelt) y aumentar la Tzedaká.',
      ],
      pullQuote: 'Precisamente en medio de la rutina semanal brilla la luz con mayor fuerza.',
      pullQuoteAttribution: 'Reflexión para la 5.ª noche',
      dailyActionTitle: 'Da Tzedaká y Gelt con alegría',
      dailyActionDescription: 'Aporta hoy a la caridad con alegría y enseña a los niños a apartar una moneda para ayudar.',
    },
    6: {
      hebrewDate: '30 de Kislev · Rosh Jódesh Tevet',
      subtitle: 'Mes nuevo dentro de Jánuca — renovación y gratitud',
      openingParagraph:
        'El sexto día une la luminosidad de Jánuca con la renovación de Rosh Jódesh Tevet.',
      bodyParagraphs: [
        'Como la luna que se renueva cada mes, nuestra alma tiene siempre la fuerza de volver a empezar.',
        'Aprovechemos hoy para tomar un propósito positivo que continúe todo el mes.',
      ],
      pullQuote: 'Cada mes nuevo es una puerta abierta para comenzar con mayor claridad.',
      pullQuoteAttribution: 'Rosh Jódesh Tevet en Jánuca',
      dailyActionTitle: 'Elige un buen propósito para el mes',
      dailyActionDescription: 'Decide un pequeño hábito luminoso para mantener vivo durante todo Tevet.',
    },
    7: {
      hebrewDate: '1 de Tevet · Rosh Jódesh',
      subtitle: 'Siete luces — elevar toda la semana hacia la armonía',
      openingParagraph:
        'Siete llamas brillan esta noche, evocando los siete brazos del Templo y los siete días de la Creación.',
      bodyParagraphs: [
        'El número siete simboliza la plenitud del mundo cotidiano cuando se llena de sentido y paz.',
        'Antes de alcanzar mañana el ocho que trasciende la naturaleza, iluminemos nuestro hogar hoy.',
      ],
      pullQuote: 'Ilumina los siete días cotidianos y tu hogar será un santuario de paz.',
      pullQuoteAttribution: 'Las siete luces',
      dailyActionTitle: 'Regala media hora de presencia familiar',
      dailyActionDescription: 'Siéntate esta noche junto a la menorá sin pantallas para conversar, cantar o girar el sevivón.',
    },
    8: {
      hebrewDate: '2 de Tevet · Zot Jánuca',
      subtitle: 'Zot Jánuca — la luz del ocho que permanece todo el año',
      openingParagraph:
        '¡Las ocho velas brillan juntas en todo su esplendor! Zot Jánuca es la cumbre de la festividad y su sello duradero.',
      bodyParagraphs: [
        'El número ocho representa lo que trasciende los límites habituales de la naturaleza.',
        'Aunque las velas se consuman al final de la noche, la alegría y la fe de estos ocho días nos acompañan todo el año.',
      ],
      pullQuote: 'Las velas se apagan al final de la noche, pero la luz de Zot Jánuca sigue brillando todo el año.',
      pullQuoteAttribution: 'Zot Jánuca — Sello de luz',
      dailyActionTitle: 'Lleva la luz de Jánuca adelante',
      dailyActionDescription: 'Agradece de corazón a quienes amas y mantén encendido un acto semanal de bondad.',
    },
  },
  ru: {
    1: {
      hebrewDate: '25 Кислева',
      subtitle: 'Почему с тьмой не борются палкой — а зажигают один огонёк',
      openingParagraph:
        'В первый вечер Хануки мы зажигаем один скромный огонёк навстречу длинным зимним сумеркам. Но едва пламя касается фитиля, вся комната преображается без борьбы.',
      bodyParagraphs: [
        'Хасидизм учит словами книги Тания: «Немного света рассеивает много тьмы». Тьма — это лишь отсутствие света; достаточно внести искру добра, и тьма отступает сама.',
        'В этом главный урок 25 Кислева: начните с одного доброго дела, тёплого слова и светлой заповеди.',
      ],
      pullQuote: 'Не трать силы на борьбу с тьмой — зажги ясный огонёк, и тени исчезнут сами.',
      pullQuoteAttribution: 'Хасидский урок первого вечера Хануки',
      dailyActionTitle: 'Зажгите ещё одну искру сегодня',
      dailyActionDescription: 'Позвоните другу или соседу, у которого, возможно, нет ханукии, и разделите с ним радость праздника.',
    },
    2: {
      hebrewDate: '26 Кислева',
      subtitle: 'Спор Гилеля и Шамая и секрет постоянного духовного роста',
      openingParagraph:
        'Сегодня мы добавляем вторую свечу. Закон установлен по Гилелю: каждый вечер мы прибавляем свет, ибо в святости всегда поднимаются вверх.',
      bodyParagraphs: [
        'Вчерашний огонёк был прекрасен для вчерашнего дня, но сегодняшний день просит нового шага.',
        'Зажигая первой самую новую свечу, мы приветствуем каждый новый шаг к добру.',
      ],
      pullQuote: 'Вчерашнего света хватило на вчера; сегодняшний день ждёт нового пламени.',
      pullQuoteAttribution: 'Маалин ба-кодеш — Всегда расти в святости',
      dailyActionTitle: 'Сделайте ещё один шаг к свету',
      dailyActionDescription: 'Выберите одно доброе дело, которое вы сделали вчера — цдаку, учёбу или звонок родным — и немного приумножьте его сегодня.',
    },
    3: {
      hebrewDate: '27 Кислева',
      subtitle: 'Кувшин с печатью Первосвященника — чистая искра в каждой душе',
      openingParagraph:
        'Войдя в Храм, Хасмонеи нашли единственный кувшин чистого масла, сохранивший печать Первосвященника нетронутой.',
      bodyParagraphs: [
        'Хасидизм учит, что такой чистый сосуд хранится в сердце каждого человека — внутренняя точка света, которую не могут омрачить никакие бури.',
        'Когда мы зажигаем эту искреннюю искру, её сияние превосходит все обычные расчёты.',
      ],
      pullQuote: 'В глубине каждого сердца хранится кувшин чистого масла, ждущий, чтобы его зажгли.',
      pullQuoteAttribution: 'Учение о кувшине чистого масла',
      dailyActionTitle: 'Совершите доброе дело тайно',
      dailyActionDescription: 'Сделайте сегодня тихий добрый поступок, о котором никто не узнает — просто ради самого добра.',
    },
    4: {
      hebrewDate: '28 Кислева',
      subtitle: 'Поставить свет у порога — согреть мир за стенами дома',
      openingParagraph:
        'Ханукальные огни зажигают для «Пирсумей ниса» — чтобы возвестить о чуде и осветить вечернюю темноту снаружи.',
      bodyParagraphs: [
        'По обычаю Хабада ханукию ставят у входа напротив мезузы, окружая дом заповедями.',
        'Подлинный свет не держат взаперти — он дарит тепло и надежду каждому прохожему.',
      ],
      pullQuote: 'Огонь Хануки нужен не только светлой комнате — он рождён, чтобы освещать улицу.',
      pullQuoteAttribution: 'Пирсумей ниса — Делиться светом',
      dailyActionTitle: 'Поделитесь теплом с окружающими',
      dailyActionDescription: 'Поздравьте сегодня с Ханукой соседа, коллегу или знакомого тёплыми словами.',
    },
    5: {
      hebrewDate: '29 Кислева',
      subtitle: 'Пятый вечер — когда свет преодолевает половину пути',
      openingParagraph:
        'В пятый вечер сияет уже больше половины ханукии: свет уверенно одерживает верх над тьмой.',
      bodyParagraphs: [
        'Мудрецы отмечают, что 5-й вечер никогда не выпадает на канун субботы — напоминание нести свет в самую гущу будней.',
        'В эти дни особенно принято дарить хануке-гелт и увеличивать цдаку.',
      ],
      pullQuote: 'Именно посреди обычных будней свет раскрывает всю свою силу.',
      pullQuoteAttribution: 'Урок пятого вечера Хануки',
      dailyActionTitle: 'Подарите цдаку и хануке-гелт',
      dailyActionDescription: 'Дайте сегодня цдаку с радостью и вместе с детьми опустите монетку в копилку.',
    },
    6: {
      hebrewDate: '30 Кислева · Рош Ходеш Тевет',
      subtitle: 'Новомесячье посреди Хануки — обновление и благодарность',
      openingParagraph:
        'Шестой день соединяет сияние Хануки с обновлением нового месяца Тевет.',
      bodyParagraphs: [
        'Подобно луне, обновляющейся каждый месяц, человеческая душа всегда способна начать заново.',
        'Сегодня прекрасный день принять доброе решение на весь новый месяц.',
      ],
      pullQuote: 'Каждый новый месяц — это приглашение начать заново с ещё большим светом.',
      pullQuoteAttribution: 'Рош Ходеш Тевет в дни Хануки',
      dailyActionTitle: 'Примите доброе решение на месяц',
      dailyActionDescription: 'Выберите одну простую и светлую привычку, которую сохраните на весь месяц Тевет.',
    },
    7: {
      hebrewDate: '1 Тевета · Рош Ходеш',
      subtitle: 'Семь огней — одухотворить всю неделю гармонией',
      openingParagraph:
        'Сегодня горят семь свечей — как семь ветвей Храмовой Меноры и семь дней Творения.',
      bodyParagraphs: [
        'Число семь символизирует полноту нашего земного мира, когда он наполнен смыслом и миром.',
        'Перед тем как завтра достичь «восьми» выше природы, освятим светом каждый день недели.',
      ],
      pullQuote: 'Осветите семь обычных дней, и ваш дом станет обителью мира.',
      pullQuoteAttribution: 'Семь огней',
      dailyActionTitle: 'Подарите полчаса тепла семье',
      dailyActionDescription: 'Посидите сегодня вечером у ханукии без экранов — пообщайтесь, спойте или покрутите дрейдл.',
    },
    8: {
      hebrewDate: '2 Тевета · Зот Ханука',
      subtitle: 'Зот Ханука — свет восьмёрки, остающийся на весь год',
      openingParagraph:
        'Сегодня сияют все восемь свечей во всём великолепии! «Зот Ханука» — вершина праздника и его светлая печать.',
      bodyParagraphs: [
        'Число восемь символизирует то, что выше привычных границ природы.',
        'Даже когда свечи догорят к концу вечера, тепло и вера этих восьми дней останутся с нами на весь год.',
      ],
      pullQuote: 'Свечи догорят к ночи, но свет Зот Ханука продолжает светить весь год.',
      pullQuoteAttribution: 'Зот Ханука — Печать света',
      dailyActionTitle: 'Пронесите свет Хануки дальше',
      dailyActionDescription: 'Поблагодарите от сердца близких и сохраните еженедельную традицию доброго дела.',
    },
  },
};

export function getLocalizedDailyInsight(day: number, lang: SiteLangId): LocalizedDailyExtra {
  const base = DAILY_INSIGHTS.find((d) => d.day === day) ?? DAILY_INSIGHTS[0];
  const localized = DAILY_EXTRA[lang]?.[day];
  if (localized) return localized;
  return {
    hebrewDate: base.hebrewDate,
    subtitle: base.subtitle,
    openingParagraph: base.openingParagraph,
    bodyParagraphs: base.bodyParagraphs,
    pullQuote: base.pullQuote,
    pullQuoteAttribution: base.pullQuoteAttribution,
    dailyActionTitle: base.dailyActionTitle,
    dailyActionDescription: base.dailyActionDescription,
  };
}
