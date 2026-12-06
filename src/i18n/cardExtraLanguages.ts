import { MAOZ_TZUR, NUSACH_CONFIGS, NusachId, PSALM_30 } from '../data/chanukahData';
import { SITE_LANGUAGES, SiteLangId } from './translations';
import {
  CardLanguageCopy,
  LocalizedBlessing,
  LocalizedHaneirot,
  LocalizedMaozTzur,
  LocalizedNusachInfo,
  LocalizedPsalm30,
  LocalizedStep,
  getLocalizedBlessings,
  getLocalizedCardCopy,
  getLocalizedHaneirot,
  getLocalizedLightingSteps,
  getLocalizedMaozTzur,
  getLocalizedNusachInfo,
  getLocalizedPsalm30,
} from './liturgyTranslations';

export type ExtraCardLangId = 'yi' | 'pt' | 'de' | 'it' | 'nl';
export type CardLangId = SiteLangId | ExtraCardLangId;

export interface CardLanguageMeta {
  id: CardLangId;
  nativeName: string;
  englishName: string;
  shortCode: string;
  dir: 'ltr' | 'rtl';
}

export const CARD_LANG_ORDER: CardLangId[] = [
  'en',
  'he',
  'yi',
  'fr',
  'es',
  'pt',
  'de',
  'it',
  'nl',
  'ru',
];

export const CARD_LANGUAGES: Record<CardLangId, CardLanguageMeta> = {
  en: SITE_LANGUAGES.en,
  he: SITE_LANGUAGES.he,
  yi: {
    id: 'yi',
    nativeName: 'ייִדיש',
    englishName: 'Yiddish',
    shortCode: 'YI',
    dir: 'rtl',
  },
  fr: SITE_LANGUAGES.fr,
  es: SITE_LANGUAGES.es,
  pt: {
    id: 'pt',
    nativeName: 'Português',
    englishName: 'Portuguese',
    shortCode: 'PT',
    dir: 'ltr',
  },
  de: {
    id: 'de',
    nativeName: 'Deutsch',
    englishName: 'German',
    shortCode: 'DE',
    dir: 'ltr',
  },
  it: {
    id: 'it',
    nativeName: 'Italiano',
    englishName: 'Italian',
    shortCode: 'IT',
    dir: 'ltr',
  },
  nl: {
    id: 'nl',
    nativeName: 'Nederlands',
    englishName: 'Dutch',
    shortCode: 'NL',
    dir: 'ltr',
  },
  ru: SITE_LANGUAGES.ru,
};

export function isSiteLangId(lang: CardLangId): lang is SiteLangId {
  return lang === 'en' || lang === 'he' || lang === 'fr' || lang === 'es' || lang === 'ru';
}

export function isRtlCardLang(lang: CardLangId): boolean {
  return lang === 'he' || lang === 'yi';
}

const EXTRA_CARD_COPY: Record<ExtraCardLangId, CardLanguageCopy> = {
  yi: {
    cardKicker: 'סדר הדלקת נרות חנוכה',
    cardMainTitle: 'חנוכה ברכות און וועגווײַזער',
    cardLangControlLabel: 'שפּראַך פֿון דער ברכות־קאַרטל',
    cardLangFollowSite: 'וועבזײַט שפּראַך',
    textStyleFull: 'לשון־קודש + אַרויסרעד + ייִדיש',
    textStyleBilingual: 'לשון־קודש + ייִדיש',
    textStyleHebrewOnly: 'נאָר לשון־קודש',
    instructionsHeading: 'ווי אַזוי צו צינדן די חנוכה־מנורה',
    householdCustomLabel: 'שטוב־מנהג',
    timingLabel: 'זמן הדלקה',
    afterLightingLabel: 'נאָכן צינדן',
    placeRightToLeft: 'לייגט די ליכטלעך פֿון רעכטס ← לינקס',
    lightLeftToRight: 'צינדט דאָס נײַסטע פֿון לינקס → רעכטס',
    blessingsHeading: 'ברכות אויף חנוכה־ליכט',
    blessingsSubheading: 'מען זאָגט די ברכות האַלטנדיק דעם אָנגעצונדענעם שמש איידער מען צינדט די חנוכה־ליכט',
    haneirotHeading: 'הנרות הללו — די דאָזיקע הייליקע ליכט',
    psalm30Heading: 'מזמור שיר חנוכת הבית (תהילים ל׳)',
    maozHeading: 'מעוז צור — שטאַרקער פֿעלז פֿון מײַן ישועה',
    maozFullHeading: 'גאַנצער מעוז צור — אַלע 6 פֿערזן',
    side1Title: 'זײַט 1 · פֿאָדערשטע',
    side2Title: 'זײַט 2 · הינטערשטע',
    turnOverNote: 'דרייט איבער פֿאַר הנרות הללו און מעוז צור ↻',
    frontFooterNote: 'זײַט 1 פֿון 2 · צו דרוקן אויף ביידע זײַטן',
    backFooterNote: 'זײַט 2 פֿון 2 · אַ פֿריילעכן חנוכה',
    blessingNum: (n) => `ברכה ${n}`,
    tabBlessings: '01. ברכות',
    tabHaneirot: '02. הנרות הללו',
    tabPsalm30: 'תהילים ל׳',
    tabMaoz: '03. מעוז צור',
    tabAll: 'ווײַז אַלץ',
    playMelody: 'שפּיל ניגון',
    playMaozTzur: 'שפּיל מעוז צור',
    firstBlessingPrefix: 'ערשטע ברכה',
    onlyNightOneBadge: 'נאָר ערשטע נאַכט',
  },
  pt: {
    cardKicker: 'CARTÃO DE ACENDIMENTO DE CHANUCÁ',
    cardMainTitle: 'Bênçãos e Guia de Chanucá',
    cardLangControlLabel: 'Idioma de tradução do cartão',
    cardLangFollowSite: 'Idioma do site',
    textStyleFull: 'Hebraico + Translit. + Português',
    textStyleBilingual: 'Hebraico + Português',
    textStyleHebrewOnly: 'Somente Hebraico',
    instructionsHeading: 'Como Acender a Chanukiá',
    householdCustomLabel: 'Costume familiar',
    timingLabel: 'Horário de acendimento',
    afterLightingLabel: 'Após o acendimento',
    placeRightToLeft: 'Coloque as velas da Direita → Esquerda',
    lightLeftToRight: 'Acenda a mais nova da Esquerda → Direita',
    blessingsHeading: 'Bênçãos do Acendimento',
    blessingsSubheading: 'Recitadas segurando o Shamash aceso antes de acender as luzes de Chanucá',
    haneirotHeading: 'Hanerot Halalu — Estas Luzes Sagradas',
    psalm30Heading: 'Mizmor Shir Chanucat HaBayit (Salmo 30)',
    maozHeading: 'Maoz Tzur — Rocha Poderosa da Minha Salvação',
    maozFullHeading: 'Maoz Tzur Completo — Todas as 6 Estrofes',
    side1Title: 'LADO 1 · FRENTE',
    side2Title: 'LADO 2 · VERSO',
    turnOverNote: 'Vire o cartão para Hanerot Halalu e Maoz Tzur ↻',
    frontFooterNote: 'Lado 1 de 2 · Imprimir frente e verso (borda longa)',
    backFooterNote: 'Lado 2 de 2 · Chanucá Samêach',
    blessingNum: (n) => `Bênção ${n}`,
    tabBlessings: '01. Bênçãos',
    tabHaneirot: '02. Hanerot Halalu',
    tabPsalm30: 'Salmo 30',
    tabMaoz: '03. Maoz Tzur',
    tabAll: 'Ver tudo',
    playMelody: 'Tocar melodia',
    playMaozTzur: 'Tocar Maoz Tzur',
    firstBlessingPrefix: 'Primeira bênção',
    onlyNightOneBadge: 'Somente 1.ª noite',
  },
  de: {
    cardKicker: 'CHANUKKA-LICHTERZÜNDEN KARTE',
    cardMainTitle: 'Chanukka-Segenssprüche & Anleitung',
    cardLangControlLabel: 'Sprache der Brachot-Karte',
    cardLangFollowSite: 'Website-Sprache',
    textStyleFull: 'Hebräisch + Lautschrift + Deutsch',
    textStyleBilingual: 'Hebräisch + Deutsch',
    textStyleHebrewOnly: 'Nur Hebräisch',
    instructionsHeading: 'So zündet man die Chanukkia an',
    householdCustomLabel: 'Hausbrauch',
    timingLabel: 'Zeitpunkt des Zündens',
    afterLightingLabel: 'Nach dem Anzünden',
    placeRightToLeft: 'Kerzen einsetzen von Rechts → Links',
    lightLeftToRight: 'Neueste Kerze anzünden von Links → Rechts',
    blessingsHeading: 'Segenssprüche zum Kerzenzünden',
    blessingsSubheading: 'Gesprochen mit dem brennenden Schamasch in der Hand vor dem Anzünden der Chanukka-Lichter',
    haneirotHeading: 'Hanerot Halalu — Diese heiligen Lichter',
    psalm30Heading: 'Mismor Schir Chanukkat HaBajit (Psalm 30)',
    maozHeading: 'Maos Zur — Starker Fels meiner Rettung',
    maozFullHeading: 'Vollständiges Maos Zur — Alle 6 Strophen',
    side1Title: 'SEITE 1 · VORDERSEITE',
    side2Title: 'SEITE 2 · RÜCKSEITE',
    turnOverNote: 'Wenden für Hanerot Halalu & Maos Zur ↻',
    frontFooterNote: 'Seite 1 von 2 · Beidseitig drucken (lange Kante)',
    backFooterNote: 'Seite 2 von 2 · Chanukka Sameach',
    blessingNum: (n) => `Segensspruch ${n}`,
    tabBlessings: '01. Segen',
    tabHaneirot: '02. Hanerot Halalu',
    tabPsalm30: 'Psalm 30',
    tabMaoz: '03. Maos Zur',
    tabAll: 'Alle anzeigen',
    playMelody: 'Melodie abspielen',
    playMaozTzur: 'Maos Zur abspielen',
    firstBlessingPrefix: 'Erster Segensspruch',
    onlyNightOneBadge: 'Nur 1. Abend',
  },
  it: {
    cardKicker: 'SCHEDA PER L’ACCENSIONE DI CHANUKKÀ',
    cardMainTitle: 'Benedizioni e Guida di Chanukkà',
    cardLangControlLabel: 'Lingua di traduzione della scheda',
    cardLangFollowSite: 'Lingua del sito',
    textStyleFull: 'Ebraico + Traslitterazione + Italiano',
    textStyleBilingual: 'Ebraico + Italiano',
    textStyleHebrewOnly: 'Solo Ebraico',
    instructionsHeading: 'Come Accendere la Chanukkià',
    householdCustomLabel: 'Usanza familiare',
    timingLabel: 'Orario di accensione',
    afterLightingLabel: 'Dopo l’accensione',
    placeRightToLeft: 'Disporre le candele da Destra → Sinistra',
    lightLeftToRight: 'Accendere la più nuova da Sinistra → Destra',
    blessingsHeading: 'Benedizioni dell’Accensione',
    blessingsSubheading: 'Recitate tenendo in mano lo Shamash acceso prima di accendere i lumi di Chanukkà',
    haneirotHeading: 'Hanerot Halalu — Queste Luci Sacre',
    psalm30Heading: 'Mizmor Shir Chanukat HaBayit (Salmo 30)',
    maozHeading: 'Maoz Tzur — Roccia Possente della Mia Salvezza',
    maozFullHeading: 'Maoz Tzur Completo — Tutte le 6 Strofe',
    side1Title: 'LATO 1 · FRONTE',
    side2Title: 'LATO 2 · RETRO',
    turnOverNote: 'Girare per Hanerot Halalu e Maoz Tzur ↻',
    frontFooterNote: 'Lato 1 di 2 · Stampare fronte-retro (lato lungo)',
    backFooterNote: 'Lato 2 di 2 · Chanukkà Sameach',
    blessingNum: (n) => `Benedizione ${n}`,
    tabBlessings: '01. Benedizioni',
    tabHaneirot: '02. Hanerot Halalu',
    tabPsalm30: 'Salmo 30',
    tabMaoz: '03. Maoz Tzur',
    tabAll: 'Mostra tutto',
    playMelody: 'Ascolta melodia',
    playMaozTzur: 'Ascolta Maoz Tzur',
    firstBlessingPrefix: 'Prima benedizione',
    onlyNightOneBadge: 'Solo 1ª sera',
  },
  nl: {
    cardKicker: 'CHANOEKA-LICHTJES KAART',
    cardMainTitle: 'Chanoeka Zegenspreuken & Gids',
    cardLangControlLabel: 'Vertaaltaal van de kaart',
    cardLangFollowSite: 'Taal van de site',
    textStyleFull: 'Hebreeuws + Fonetisch + Nederlands',
    textStyleBilingual: 'Hebreeuws + Nederlands',
    textStyleHebrewOnly: 'Alleen Hebreeuws',
    instructionsHeading: 'Hoe de Chanoekia aan te steken',
    householdCustomLabel: 'Huisgebruik',
    timingLabel: 'Tijdstip van aansteken',
    afterLightingLabel: 'Na het aansteken',
    placeRightToLeft: 'Plaats kaarsjes van Rechts → Links',
    lightLeftToRight: 'Steek nieuwste aan van Links → Rechts',
    blessingsHeading: 'Zegenspreuken bij het Aansteken',
    blessingsSubheading: 'Uitgesproken met de brandende Sjamasj in de hand vóór het aansteken van de Chanoekalichtjes',
    haneirotHeading: 'Hanerot Halalu — Deze Heilige Lichtjes',
    psalm30Heading: 'Mizmor Sjier Chanoekat HaBajiet (Psalm 30)',
    maozHeading: 'Maoz Tsoer — Sterke Rots van Mijn Heil',
    maozFullHeading: 'Volledige Maoz Tsoer — Alle 6 Couplet­ten',
    side1Title: 'ZIJDE 1 · VOORKANT',
    side2Title: 'ZIJDE 2 · ACHTERKANT',
    turnOverNote: 'Draai om voor Hanerot Halalu & Maoz Tsoer ↻',
    frontFooterNote: 'Zijde 1 van 2 · Dubbelzijdig printen (lange zijde)',
    backFooterNote: 'Zijde 2 van 2 · Chanoeka Sameach',
    blessingNum: (n) => `Zegenspreuk ${n}`,
    tabBlessings: '01. Zegenspreuken',
    tabHaneirot: '02. Hanerot Halalu',
    tabPsalm30: 'Psalm 30',
    tabMaoz: '03. Maoz Tsoer',
    tabAll: 'Alles tonen',
    playMelody: 'Speel melodie',
    playMaozTzur: 'Speel Maoz Tsoer',
    firstBlessingPrefix: 'Eerste zegenspreuk',
    onlyNightOneBadge: 'Alleen 1e avond',
  },
};

const EXTRA_STEPS: Record<ExtraCardLangId, LocalizedStep[]> = {
  yi: [
    {
      num: '1',
      title: 'גרייט אָן די מנורה (רעכטס ← לינקס)',
      text: 'שטעלט אַרײַן די הײַנטיקע צאָל ליכטלעך אָדער איילבערט־אויל פֿון דער רעכטער זײַט צו לינקס, מיט גענוג פֿאַר 30+ מינוט נאָך צאת הכוכבים.',
    },
    {
      num: '2',
      title: 'צינדט דעם שמש און זאָגט די ברכות',
      text: 'צינדט אָן דעם שמש (העלפֿער־ליכט). האַלטנדיק אים אין האַנט, זאָגט די 2 ברכות (און שהחיינו אין דער ערשטער נאַכט).',
    },
    {
      num: '3',
      title: 'צינדט אָן פֿון לינקס → רעכטס',
      text: 'צינדט אָן דאָס נײַסטע ליכטל אויף לינקס צוערשט, און גייט צו רעכטס. נאָך דעם ערשטן ליכטל הייבט אָן צו זאָגן הנרות הללו.',
    },
    {
      num: '4',
      title: 'זיצט לעבן די ליכט און זינגט',
      text: 'שטעלט צוריק דעם שמש אויף זײַן פּלאַץ, זיצט אַ האַלבע שעה לעבן די ליכטלעך, זינגט מעוז צור און טיילט חנוכה־געלט.',
    },
  ],
  pt: [
    {
      num: '1',
      title: 'Prepare as velas (Direita → Esquerda)',
      text: 'Coloque o número de velas ou copos de azeite da noite começando da extremidade direita para a esquerda, com combustível para 30+ min.',
    },
    {
      num: '2',
      title: 'Acenda o Shamash e recite as bênçãos',
      text: 'Acenda primeiro o Shamash (vela auxiliar). Segurando-o aceso, recite as 2 bênçãos (mais Shehecheyanu na 1.ª noite).',
    },
    {
      num: '3',
      title: 'Acenda da Esquerda → Direita',
      text: 'Acenda primeiro a vela mais nova (à esquerda) e siga para a direita. Após a primeira chama, comece a recitar Hanerot Halalu.',
    },
    {
      num: '4',
      title: 'Permaneça junto às luzes e cante',
      text: 'Recoloque o Shamash em seu lugar, desfrute das luzes por 30 minutos (sem usá-las para trabalho), cante Maoz Tzur e celebre.',
    },
  ],
  de: [
    {
      num: '1',
      title: 'Kerzen einsetzen (Rechts → Links)',
      text: 'Setzen Sie die Kerzen oder Ölgläschen für den jeweiligen Abend von ganz rechts nach links ein (Brenndauer mind. 30 Min. nach Nachteinbruch).',
    },
    {
      num: '2',
      title: 'Schamasch zünden & Segen sprechen',
      text: 'Zünden Sie zuerst den Schamasch (Dienerlicht) an. Mit ihm in der Hand sprechen Sie die 2 Segenssprüche (am 1. Abend auch Schehechejanu).',
    },
    {
      num: '3',
      title: 'Anzünden von Links → Rechts',
      text: 'Zünden Sie zuerst die neueste Kerze ganz links an und gehen Sie nach rechts. Nach dem ersten Licht beginnen Sie mit Hanerot Halalu.',
    },
    {
      num: '4',
      title: 'Bei den Lichtern verweilen & singen',
      text: 'Stellen Sie den Schamasch an seinen Platz, verweilen Sie 30 Minuten bei den Lichtern, singen Sie Maos Zur und freuen Sie sich gemeinsam.',
    },
  ],
  it: [
    {
      num: '1',
      title: 'Prepara i lumi (Destra → Sinistra)',
      text: 'Inserisci le candele o l’olio di oliva per la sera corrente partendo da destra verso sinistra, sufficienti per ardere almeno 30 minuti.',
    },
    {
      num: '2',
      title: 'Accendi lo Shamash e recita le benedizioni',
      text: 'Accendi per primo lo Shamash. Tenendolo acceso in mano, recita le 2 benedizioni (più Shehecheyanu la prima sera).',
    },
    {
      num: '3',
      title: 'Accendi da Sinistra → Destra',
      text: 'Accendi prima la candela più nuova a sinistra e procedi verso destra. Dopo il primo lume, inizia a recitare Hanerot Halalu.',
    },
    {
      num: '4',
      title: 'Sosta vicino alle luci e canta',
      text: 'Riponi lo Shamash al suo posto, contempla i lumi per 30 minuti senza usarli per scopi profani, canta Maoz Tzur e festeggia.',
    },
  ],
  nl: [
    {
      num: '1',
      title: 'Zet de kaarsjes klaar (Rechts → Links)',
      text: 'Plaats het aantal kaarsjes of olieglaasjes voor deze avond van uiterst rechts naar links, met genoeg brandduur voor minstens 30 minuten.',
    },
    {
      num: '2',
      title: 'Steek de Sjamasj aan & zeg de brachot',
      text: 'Steek eerst de Sjamasj (hulpkaars) aan. Houd deze vast en spreek de 2 zegenspreuken uit (en Sjehechejanoe op de 1e avond).',
    },
    {
      num: '3',
      title: 'Steek aan van Links → Rechts',
      text: 'Steek eerst het nieuwste kaarsje links aan en werk naar rechts. Begin na het eerste vlammetje met het zeggen van Hanerot Halalu.',
    },
    {
      num: '4',
      title: 'Blijf bij de lichtjes en zing samen',
      text: 'Zet de Sjamasj terug op zijn plek, blijf 30 minuten bij de lichtjes, zing Maoz Tsoer en geniet van een feestelijke avond.',
    },
  ],
};

const EXTRA_NUSACH_INFO: Record<ExtraCardLangId, Record<NusachId, LocalizedNusachInfo>> = {
  yi: {
    chabad: {
      label: 'חב״ד (נוסח האריז״ל)',
      shortLabel: 'חב״ד',
      customSummary: 'ערשטע ברכה זאָגט „להדליק נר חנוכה“ (אָן „של“). הנרות הללו לויט נוסח האריז״ל (36 ווערטער).',
      householdRule: 'יעדער מאַנספּאַרשוין אין שטוב (און אַ פֿרוי וואָס וווינט אַליין) צינדט אַן אייגענע מנורה.',
      lightingTimeNote: 'אין דער וואָך בײַ שקיעה; פֿרײַטיק פֿאַר שבת־ליכט; מוצאי שבת נאָך הבדלה.',
      postLightingNote: 'זאָגט הנרות הללו נאָכן ערשטן ליכטל, זיצט אַ האַלבע שעה און זינגט ניגונים.',
    },
    ashkenaz: {
      label: 'אַשכּנז',
      shortLabel: 'אַשכּנז',
      customSummary: 'ערשטע ברכה זאָגט „להדליק נר של חנוכה“. קלאַסישער אַשכּנזישער נוסח פֿון הנרות הללו.',
      householdRule: 'לויטן רמ״א צינדט יעדער מיטגליד פֿון דער משפּחה אַן אייגענע מנורה יעדע נאַכט.',
      lightingTimeNote: 'מען צינדט בײַ שקיעה אָדער צאת הכוכבים לויטן משפּחה־מנהג (30+ מינוט ברענען).',
      postLightingNote: 'זאָגט הנרות הללו נאָכן ערשטן ליכטל און זינגט דעם גאַנצן מעוז צור.',
    },
    sephardi: {
      label: 'ספֿרדי (עדות המזרח)',
      shortLabel: 'ספֿרדי',
      customSummary: 'ערשטע ברכה זאָגט „להדליק נר חנוכה“. נאָך הנרות הללו זאָגט מען תהילים ל׳.',
      householdRule: 'לויטן שולחן ערוך צינדט דער בעל־הבית איין הויפּט־מנורה פֿאַר דער גאַנצער שטוב.',
      lightingTimeNote: 'מען צינדט בײַ צאת הכוכבים (~15–20 מינוט נאָך שקיעה) מיט אויל אָדער ליכט (30+ מינוט).',
      postLightingNote: 'זאָגט הנרות הללו, מזמור שיר חנוכת הבית (תהילים ל׳) און מעוז צור.',
    },
    yemenite: {
      label: 'תימני (בלדי · רמב״ם)',
      shortLabel: 'תימני',
      customSummary: 'לויטן רמב״ם זאָגט מען „נר של חנוכה“ און הנרות הללו לויטן אַלטן תכלאל.',
      householdRule: 'לויטן רמב״ם צינדט מען איין מנורה פֿאַר דער שטוב און מען לייגט צו איין ליכט יעדע נאַכט.',
      lightingTimeNote: 'מען צינדט גלײַך בײַ שקיעה, טראַדיציאָנעל מיט ריינעם איילבערט־אויל.',
      postLightingNote: 'זאָגט הנרות הללו (בלדי) און מזמור שיר חנוכת הבית (תהילים ל׳).',
    },
  },
  pt: {
    chabad: {
      label: 'Chabad (Ari)',
      shortLabel: 'Chabad',
      customSummary: 'A 1.ª bênção diz “lehadlik ner Chanucá” (sem “shel”). Hanerot Halalu segue o texto do Ari (36 palavras).',
      householdRule: 'Cada homem ou menino da casa (e toda mulher que mora só) acende sua própria Chanukiá.',
      lightingTimeNote: 'Acenda ao pôr do sol nos dias úteis; antes do Shabat na sexta; após a Havdalá no sábado à noite.',
      postLightingNote: 'Recite Hanerot Halalu após a primeira chama, permaneça 30 minutos junto às luzes e cante nigunim.',
    },
    ashkenaz: {
      label: 'Ashkenazi',
      shortLabel: 'Ashkenazi',
      customSummary: 'A 1.ª bênção inclui “shel” (“lehadlik ner shel Chanucá”). Hanerot Halalu no rito ashkenazi tradicional.',
      householdRule: 'Segundo o Remá, cada membro da família acende sua própria Chanukiá todas as noites.',
      lightingTimeNote: 'Acende-se ao pôr do sol ou ao sair das estrelas, conforme o costume familiar (30+ min).',
      postLightingNote: 'Recite Hanerot Halalu após o primeiro pavio e cante Maoz Tzur completo.',
    },
    sephardi: {
      label: 'Sefaradi (Edot HaMizrach)',
      shortLabel: 'Sefaradi',
      customSummary: 'A 1.ª bênção diz “lehadlik ner Chanucá”. Após Hanerot Halalu, recita-se o Salmo 30.',
      householdRule: 'Segundo o Shulchan Aruch, o chefe da família acende uma Chanukiá central para todo o lar.',
      lightingTimeNote: 'Acende-se ao anoitecer (~15–20 min após o pôr do sol) com azeite ou velas para 30+ min.',
      postLightingNote: 'Recite Hanerot Halalu, o Salmo 30 (Mizmor Shir) e Maoz Tzur.',
    },
    yemenite: {
      label: 'Iemenita (Baladi · Rambam)',
      shortLabel: 'Iemenita',
      customSummary: 'Seguindo o Rambam, a 1.ª bênção diz “ner shel Chanucá”, com o texto antigo do Tiklal.',
      householdRule: 'Segundo o Rambam, acende-se uma Chanukiá central para a casa, acrescentando uma luz a cada noite.',
      lightingTimeNote: 'Acende-se ao pôr do sol, tradicionalmente com azeite de oliva puro e pavios de algodão.',
      postLightingNote: 'Recite Hanerot Halalu (Baladi) e o Salmo 30.',
    },
  },
  de: {
    chabad: {
      label: 'Chabad (Ari)',
      shortLabel: 'Chabad',
      customSummary: 'Der 1. Segen lautet „lehadlik ner Chanukka“ (ohne „schel“). Hanerot Halalu nach dem Ari (36 Wörter).',
      householdRule: 'Jedes männliche Haushaltsmitglied (sowie eine allein lebende Frau) zündet eine eigene Chanukkia.',
      lightingTimeNote: 'Werktags bei Sonnenuntergang; freitags vor den Schabbatkerzen; samstags nach der Hawdala.',
      postLightingNote: 'Sprechen Sie Hanerot Halalu nach dem ersten Licht, verweilen Sie 30 Minuten und singen Sie Niggunim.',
    },
    ashkenaz: {
      label: 'Aschkenas',
      shortLabel: 'Aschkenas',
      customSummary: 'Der 1. Segen enthält „schel“ („lehadlik ner schel Chanukka“). Klassischer aschkenasischer Wortlaut.',
      householdRule: 'Nach dem Rema zündet jedes Familienmitglied jeden Abend eine eigene Chanukkia.',
      lightingTimeNote: 'Anzünden bei Sonnenuntergang oder nach Einbruch der Dunkelheit gemäß Familienbrauch (30+ Min.).',
      postLightingNote: 'Sprechen Sie Hanerot Halalu nach dem ersten Licht und singen Sie das volle Maos Zur.',
    },
    sephardi: {
      label: 'Sefardisch (Edot HaMisrach)',
      shortLabel: 'Sefardisch',
      customSummary: 'Der 1. Segen lautet „lehadlik ner Chanukka“. Auf Hanerot Halalu folgt Psalm 30.',
      householdRule: 'Nach dem Schulchan Aruch zündet das Familienoberhaupt eine zentrale Chanukkia für das ganze Haus.',
      lightingTimeNote: 'Anzünden bei Nachteinbruch (~15–20 Min. nach Sonnenuntergang) für mind. 30 Min. Brenndauer.',
      postLightingNote: 'Sprechen Sie Hanerot Halalu, Psalm 30 (Mismor Schir) und Maos Zur.',
    },
    yemenite: {
      label: 'Jemenitisch (Baladi · Rambam)',
      shortLabel: 'Jemenitisch',
      customSummary: 'Nach dem Rambam lautet der 1. Segen „ner schel Chanukka“, mit der alten Tiklal-Fassung.',
      householdRule: 'Nach dem Rambam wird eine zentrale Chanukkia für das ganze Haus jeden Abend um ein Licht vermehrt.',
      lightingTimeNote: 'Anzünden direkt bei Sonnenuntergang, traditionell mit reinem Olivenöl und Baumwolldochten.',
      postLightingNote: 'Sprechen Sie Hanerot Halalu (Baladi) und Psalm 30.',
    },
  },
  it: {
    chabad: {
      label: 'Chabad (Ari)',
      shortLabel: 'Chabad',
      customSummary: 'La 1ª benedizione dice “lehadlik ner Chanukkà” (senza “shel”). Hanerot Halalu secondo l’Ari (36 parole).',
      householdRule: 'Ogni uomo o ragazzo di casa (e ogni donna che vive sola) accende la propria Chanukkià.',
      lightingTimeNote: 'Nei giorni feriali al tramonto; venerdì prima delle candele di Shabbat; sabato sera dopo l’Havdalà.',
      postLightingNote: 'Recita Hanerot Halalu dopo la prima fiamma, resta 30 minuti presso le luci e canta niggunim.',
    },
    ashkenaz: {
      label: 'Ashkenazita',
      shortLabel: 'Ashkenazita',
      customSummary: 'La 1ª benedizione include “shel” (“lehadlik ner shel Chanukkà”). Testo tradizionale ashkenazita.',
      householdRule: 'Secondo il Remà, ogni membro della famiglia accende la propria Chanukkià ogni sera.',
      lightingTimeNote: 'Si accende al tramonto o all’uscita delle stelle secondo l’usanza familiare (30+ minuti).',
      postLightingNote: 'Recita Hanerot Halalu dopo il primo lume e canta Maoz Tzur per intero.',
    },
    sephardi: {
      label: 'Sefardita (Edot HaMizrach)',
      shortLabel: 'Sefardita',
      customSummary: 'La 1ª benedizione dice “lehadlik ner Chanukkà”. Dopo Hanerot Halalu si recita il Salmo 30.',
      householdRule: 'Secondo lo Shulchan Aruch, il capofamiglia accende una Chanukkià centrale per tutta la casa.',
      lightingTimeNote: 'Si accende all’uscita delle stelle (~15–20 min dopo il tramonto) con olio o candele per 30+ min.',
      postLightingNote: 'Recita Hanerot Halalu, il Salmo 30 (Mizmor Shir) e Maoz Tzur.',
    },
    yemenite: {
      label: 'Yemenita (Baladi · Rambam)',
      shortLabel: 'Yemenita',
      customSummary: 'Seguendo il Rambam, la 1ª benedizione dice “ner shel Chanukkà”, con il testo antico del Tiklal.',
      householdRule: 'Secondo il Rambam, si accende una Chanukkià centrale per la casa aggiungendo un lume ogni sera.',
      lightingTimeNote: 'Si accende al tramonto, tradizionalmente con olio puro d’oliva e stoppini di cotone.',
      postLightingNote: 'Recita Hanerot Halalu (Baladi) e il Salmo 30.',
    },
  },
  nl: {
    chabad: {
      label: 'Chabad (Ari)',
      shortLabel: 'Chabad',
      customSummary: 'De 1e bracha luidt “lehadliek ner Chanoeka” (zonder “sjel”). Hanerot Halalu volgens de Ari (36 woorden).',
      householdRule: 'Elke man of jongen in huis (en elke alleenstaande vrouw) steekt een eigen Chanoekia aan.',
      lightingTimeNote: 'Doordeweeks bij zonsondergang; vrijdag vóór Sjabbatkaarsen; zaterdagavond na Havdala.',
      postLightingNote: 'Zeg Hanerot Halalu na het eerste lichtje, blijf 30 minuten bij de lichtjes en zing nigoeniem.',
    },
    ashkenaz: {
      label: 'Asjkenazisch',
      shortLabel: 'Asjkenaz',
      customSummary: 'De 1e bracha bevat “sjel” (“lehadliek ner sjel Chanoeka”). Traditionele Asjkenazische tekst.',
      householdRule: 'Volgens de Rema steekt ieder gezinslid elke avond een eigen Chanoekia aan.',
      lightingTimeNote: 'Aansteken bij zonsondergang of bij het verschijnen van de sterren volgens familiegebruik (30+ min).',
      postLightingNote: 'Zeg Hanerot Halalu na het eerste vlammetje en zing het volledige Maoz Tsoer.',
    },
    sephardi: {
      label: 'Sefardisch (Edot HaMizrach)',
      shortLabel: 'Sefardisch',
      customSummary: 'De 1e bracha luidt “lehadliek ner Chanoeka”. Na Hanerot Halalu wordt Psalm 30 gelezen.',
      householdRule: 'Volgens de Sjoelchan Aroech steekt het hoofd van het gezin één centrale Chanoekia voor het huis aan.',
      lightingTimeNote: 'Aansteken bij nachtval (~15–20 min na zonsondergang) met olijfolie of kaarsjes voor 30+ min.',
      postLightingNote: 'Zeg Hanerot Halalu, Psalm 30 (Mizmor Sjier) en Maoz Tsoer.',
    },
    yemenite: {
      label: 'Jemenitisch (Baladi · Rambam)',
      shortLabel: 'Jemenitisch',
      customSummary: 'Volgens de Rambam luidt de 1e bracha “ner sjel Chanoeka”, met de oude Tiklal-tekst.',
      householdRule: 'Volgens de Rambam steekt het huishouden één centrale Chanoekia aan met elke avond een lichtje extra.',
      lightingTimeNote: 'Aansteken direct bij zonsondergang, traditioneel met zuivere olijfolie en katoenen pitten.',
      postLightingNote: 'Zeg Hanerot Halalu (Baladi) en Psalm 30.',
    },
  },
};

const EXTRA_BLESSINGS: Record<
  ExtraCardLangId,
  {
    lehadlik: {
      title: string;
      subtitle: string;
      nightRule: string;
      nerChanukah: string;
      nerShel: string;
      translitNoShel: string;
      translitShel: string;
    };
    sheasah: {
      title: string;
      subtitle: string;
      nightRule: string;
      text: string;
      translit: string;
    };
    shehecheyanu: {
      title: string;
      subtitle: string;
      nightRule: string;
      text: string;
      translit: string;
    };
  }
> = {
  yi: {
    lehadlik: {
      title: 'ערשטע ברכה',
      subtitle: 'להדליק נר חנוכה',
      nightRule: 'מען זאָגט יעדע נאַכט פֿאַרן צינדן',
      nerChanukah:
        'געלויבט ביסטו, גאָט אונדזער האַר, קעניג פֿון דער וועלט, וואָס האָט אונדז געהייליקט מיט זײַנע מצוות און אונדז אָנגעזאָגט אָנצוצינדן אַ חנוכה־ליכט.',
      nerShel:
        'געלויבט ביסטו, גאָט אונדזער האַר, קעניג פֿון דער וועלט, וואָס האָט אונדז געהייליקט מיט זײַנע מצוות און אונדז אָנגעזאָגט אָנצוצינדן דאָס ליכט פֿון חנוכה.',
      translitNoShel:
        'Bo-ruch A-toh A-do-noi E-lo-hei-nu Me-lech ho-o-lom, a-sher ki-de-sho-nu be-mitz-vo-sov ve-tzi-vo-nu le-had-lik ner Cha-nu-koh.',
      translitShel:
        'Bo-ruch A-toh A-do-noi E-lo-hei-nu Me-lech ho-o-lom, a-sher ki-de-sho-nu be-mitz-vo-sov ve-tzi-vo-nu le-had-lik ner shel Cha-nu-koh.',
    },
    sheasah: {
      title: 'צווייטע ברכה',
      subtitle: 'שעשה ניסים לאבותינו',
      nightRule: 'מען זאָגט יעדע נאַכט פֿאַרן צינדן',
      text: 'געלויבט ביסטו, גאָט אונדזער האַר, קעניג פֿון דער וועלט, וואָס האָט געטאָן ניסים פֿאַר אונדזערע אָבֿות אין יענע טעג אין דער דאָזיקער צײַט.',
      translit:
        'Bo-ruch A-toh A-do-noi E-lo-hei-nu Me-lech ho-o-lom, she-o-soh ni-sim la-a-vo-sei-nu ba-yo-mim ho-heim biz-man ha-zeh.',
    },
    shehecheyanu: {
      title: 'דריטע ברכה',
      subtitle: 'שהחיינו',
      nightRule: 'מען זאָגט נאָר אין דער ערשטער נאַכט (אָדער דאָס ערשטע מאָל הײַיאָר)',
      text: 'געלויבט ביסטו, גאָט אונדזער האַר, קעניג פֿון דער וועלט, וואָס האָט אונדז דערלעבט, דערהאַלטן און דערבראַכט צו דער דאָזיקער צײַט.',
      translit:
        'Bo-ruch A-toh A-do-noi E-lo-hei-nu Me-lech ho-o-lom, she-he-che-yo-nu ve-ki-ye-mo-nu ve-hi-gi-o-nu liz-man ha-zeh.',
    },
  },
  pt: {
    lehadlik: {
      title: 'Primeira Bênção',
      subtitle: 'Acendimento da Luz de Chanucá',
      nightRule: 'Recitada todas as noites antes de acender',
      nerChanukah:
        'Bendito sejas Tu, Eterno nosso D’us, Rei do universo, que nos santificou com Seus mandamentos e nos ordenou acender a luz de Chanucá.',
      nerShel:
        'Bendito sejas Tu, Eterno nosso D’us, Rei do universo, que nos santificou com Seus mandamentos e nos ordenou acender a vela de Chanucá.',
      translitNoShel:
        'Ba-ruch A-tá A-do-nai E-lo-hê-nu Mê-lech ha-o-lam, a-sher ki-de-shá-nu be-mits-vo-tav ve-tsi-vá-nu le-had-lik ner Cha-nu-cá.',
      translitShel:
        'Ba-ruch A-tá A-do-nai E-lo-hê-nu Mê-lech ha-o-lam, a-sher ki-de-shá-nu be-mits-vo-tav ve-tsi-vá-nu le-had-lik ner shel Cha-nu-cá.',
    },
    sheasah: {
      title: 'Segunda Bênção',
      subtitle: 'Milagres para Nossos Antepassados',
      nightRule: 'Recitada todas as noites antes de acender',
      text: 'Bendito sejas Tu, Eterno nosso D’us, Rei do universo, que realizou milagres para nossos antepassados naqueles dias, nesta época.',
      translit:
        'Ba-ruch A-tá A-do-nai E-lo-hê-nu Mê-lech ha-o-lam, she-a-sá ni-sim la-a-vo-tê-nu ba-ya-mim ha-hem bi-ze-man ha-zê.',
    },
    shehecheyanu: {
      title: 'Terceira Bênção',
      subtitle: 'Shehecheyanu (Gratidão por Alcançar Esta Ocasião)',
      nightRule: 'Recitada somente na 1.ª noite (ou na primeira vez neste ano)',
      text: 'Bendito sejas Tu, Eterno nosso D’us, Rei do universo, que nos concedeu vida, nos sustentou e nos permitiu alcançar esta época.',
      translit:
        'Ba-ruch A-tá A-do-nai E-lo-hê-nu Mê-lech ha-o-lam, she-he-che-yá-nu ve-ki-ye-má-nu ve-hi-gui-á-nu li-ze-man ha-zê.',
    },
  },
  de: {
    lehadlik: {
      title: 'Erster Segensspruch',
      subtitle: 'Anzünden des Chanukka-Lichtes',
      nightRule: 'Jeden Abend vor dem Anzünden gesprochen',
      nerChanukah:
        'Gelobt seist Du, Ewiger, unser G-tt, König der Welt, der uns durch Seine Gebote geheiligt und uns befohlen hat, das Chanukka-Licht anzuzünden.',
      nerShel:
        'Gelobt seist Du, Ewiger, unser G-tt, König der Welt, der uns durch Seine Gebote geheiligt und uns befohlen hat, das Licht von Chanukka anzuzünden.',
      translitNoShel:
        'Ba-ruch A-ta A-do-naj E-lo-he-nu Me-lech ha-o-lam, a-scher ki-de-scha-nu be-miz-wo-taw we-zi-wa-nu le-had-lik ner Cha-nu-ka.',
      translitShel:
        'Ba-ruch A-ta A-do-naj E-lo-he-nu Me-lech ha-o-lam, a-scher ki-de-scha-nu be-miz-wo-taw we-zi-wa-nu le-had-lik ner schel Cha-nu-ka.',
    },
    sheasah: {
      title: 'Zweiter Segensspruch',
      subtitle: 'Wunder für unsere Vorfahren',
      nightRule: 'Jeden Abend vor dem Anzünden gesprochen',
      text: 'Gelobt seist Du, Ewiger, unser G-tt, König der Welt, der Wunder tat für unsere Vorfahren in jenen Tagen, zu dieser Zeit.',
      translit:
        'Ba-ruch A-ta A-do-naj E-lo-he-nu Me-lech ha-o-lam, sche-a-sa ni-sim la-a-wo-te-nu ba-ja-mim ha-hem bis-man ha-se.',
    },
    shehecheyanu: {
      title: 'Dritter Segensspruch',
      subtitle: 'Schehechejanu (Dank für das Erreichen dieser Festzeit)',
      nightRule: 'Nur am 1. Abend gesprochen (oder beim ersten Zünden in diesem Jahr)',
      text: 'Gelobt seist Du, Ewiger, unser G-tt, König der Welt, der uns am Leben erhielt, uns bewahrte und uns diese Zeit erreichen ließ.',
      translit:
        'Ba-ruch A-ta A-do-naj E-lo-he-nu Me-lech ha-o-lam, sche-he-che-ja-nu we-ki-je-ma-nu we-hi-gi-a-nu lis-man ha-se.',
    },
  },
  it: {
    lehadlik: {
      title: 'Prima Benedizione',
      subtitle: 'Accensione del Lume di Chanukkà',
      nightRule: 'Recitata ogni sera prima di accendere',
      nerChanukah:
        'Benedetto sii Tu, Signore nostro D-o, Re dell’universo, che ci hai santificato con i Tuoi precetti e ci hai comandato di accendere il lume di Chanukkà.',
      nerShel:
        'Benedetto sii Tu, Signore nostro D-o, Re dell’universo, che ci hai santificato con i Tuoi precetti e ci hai comandato di accendere la luce di Chanukkà.',
      translitNoShel:
        'Ba-ruch A-tà A-do-nai E-lo-hè-nu Mè-lech ha-o-lam, a-sher ki-de-shà-nu be-mitz-vo-tav ve-tzi-và-nu le-had-lik ner Cha-nu-kà.',
      translitShel:
        'Ba-ruch A-tà A-do-nai E-lo-hè-nu Mè-lech ha-o-lam, a-sher ki-de-shà-nu be-mitz-vo-tav ve-tzi-và-nu le-had-lik ner shel Cha-nu-kà.',
    },
    sheasah: {
      title: 'Seconda Benedizione',
      subtitle: 'Miracoli per i Nostri Padri',
      nightRule: 'Recitata ogni sera prima di accendere',
      text: 'Benedetto sii Tu, Signore nostro D-o, Re dell’universo, che hai compiuto miracoli per i nostri padri in quei giorni, in questa stagione.',
      translit:
        'Ba-ruch A-tà A-do-nai E-lo-hè-nu Mè-lech ha-o-lam, she-a-sà ni-sim la-a-vo-tè-nu ba-ya-mim ha-hem biz-man ha-zè.',
    },
    shehecheyanu: {
      title: 'Terza Benedizione',
      subtitle: 'Shehecheyanu (Gratitudine per Aver Raggiunto Questa Ricorrenza)',
      nightRule: 'Recitata solo la 1ª sera (o la prima volta quest’anno)',
      text: 'Benedetto sii Tu, Signore nostro D-o, Re dell’universo, che ci hai conservato in vita, ci hai sostenuto e ci hai fatto giungere a questo momento.',
      translit:
        'Ba-ruch A-tà A-do-nai E-lo-hè-nu Mè-lech ha-o-lam, she-he-che-yà-nu ve-ki-ye-mà-nu ve-hi-ghi-à-nu liz-man ha-zè.',
    },
  },
  nl: {
    lehadlik: {
      title: 'Eerste Zegenspreuk',
      subtitle: 'Het aansteken van het Chanoekalicht',
      nightRule: 'Elke avond vóór het aansteken uitgesproken',
      nerChanukah:
        'Geprezen bent U, Eeuwige, onze G-d, Koning van het heelal, Die ons heeft geheiligd met Zijn geboden en ons heeft geboden het Chanoekalicht aan te steken.',
      nerShel:
        'Geprezen bent U, Eeuwige, onze G-d, Koning van het heelal, Die ons heeft geheiligd met Zijn geboden en ons heeft geboden het licht van Chanoeka aan te steken.',
      translitNoShel:
        'Ba-roech A-ta A-do-naj E-lo-hee-noe Mee-lech ha-o-lam, a-sjer kie-de-sja-noe be-mits-wo-tav we-tsie-wa-noe le-had-liek ner Cha-noe-ka.',
      translitShel:
        'Ba-roech A-ta A-do-naj E-lo-hee-noe Mee-lech ha-o-lam, a-sjer kie-de-sja-noe be-mits-wo-tav we-tsie-wa-noe le-had-liek ner sjel Cha-noe-ka.',
    },
    sheasah: {
      title: 'Tweede Zegenspreuk',
      subtitle: 'Wonderen voor Onze Voorouders',
      nightRule: 'Elke avond vóór het aansteken uitgesproken',
      text: 'Geprezen bent U, Eeuwige, onze G-d, Koning van het heelal, Die wonderen verrichtte voor onze voorouders in die dagen, in deze tijd.',
      translit:
        'Ba-roech A-ta A-do-naj E-lo-hee-noe Mee-lech ha-o-lam, sje-a-sa nie-siem la-a-wo-tee-noe ba-ja-miem ha-heem biez-man ha-zee.',
    },
    shehecheyanu: {
      title: 'Derde Zegenspreuk',
      subtitle: 'Sjehechejanoe (Dankbaarheid voor het Bereiken van Deze Tijd)',
      nightRule: 'Alleen op de 1e avond uitgesproken (of de eerste keer dit jaar)',
      text: 'Geprezen bent U, Eeuwige, onze G-d, Koning van het heelal, Die ons in leven heeft gehouden, ons heeft gesteund en ons deze tijd heeft laten bereiken.',
      translit:
        'Ba-roech A-ta A-do-naj E-lo-hee-noe Mee-lech ha-o-lam, sje-he-che-ja-noe we-kie-je-ma-noe we-hie-gie-a-noe liez-man ha-zee.',
    },
  },
};

const EXTRA_HANEIROT: Record<
  ExtraCardLangId,
  { title: string; subtitle: string; translation: string }
> = {
  yi: {
    title: 'הנרות הללו',
    subtitle: 'מען זאָגט גלײַך נאָכן אָנצינדן דאָס ערשטע ליכטל',
    translation:
      'די דאָזיקע ליכט צינדן מיר אָן צוליב די ניסים, וווּנדער, ישועות און מלחמות וואָס דו האָסט געטאָן פֿאַר אונדזערע אָבֿות אין יענע טעג אין דער דאָזיקער צײַט דורך דײַנע הייליקע כּהנים. אַלע אַכט טעג פֿון חנוכה זענען די דאָזיקע ליכט הייליק, און מיר האָבן נישט קיין רשות זיי צו באַניצן, נאָר זיי אָנצוקוקן אַליין, כּדי צו דאַנקען און לויבן דײַן גרויסן נאָמען פֿאַר דײַנע ניסים, דײַנע וווּנדער און דײַן ישועה.',
  },
  pt: {
    title: 'Hanerot Halalu',
    subtitle: 'Recitado imediatamente após acender a primeira vela',
    translation:
      'Acendemos estas luzes pelos milagres, maravilhas, salvações e vitórias que realizaste para nossos antepassados naqueles dias, nesta época, por meio de Teus santos sacerdotes. Durante todos os oito dias de Chanucá, estas luzes são sagradas, e não nos é permitido fazer uso delas, mas apenas contemplá-las, para agradecer e louvar o Teu grande Nome por Teus milagres, Tuas maravilhas e Tua salvação.',
  },
  de: {
    title: 'Hanerot Halalu',
    subtitle: 'Sofort nach dem Anzünden der ersten Kerze gesprochen',
    translation:
      'Diese Lichter zünden wir an wegen der Wunder, Großtaten, Rettungen und Kämpfe, die Du für unsere Vorfahren in jenen Tagen zu dieser Zeit durch Deine heiligen Priester vollbracht hast. Alle acht Tage von Chanukka sind diese Lichter heilig, und wir dürfen sie nicht zu weltlichem Gebrauch nutzen, sondern sie nur betrachten, um Deinem großen Namen zu danken und ihn zu preisen für Deine Wunder, Deine Großtaten und Deine Rettung.',
  },
  it: {
    title: 'Hanerot Halalu',
    subtitle: 'Recitato subito dopo aver acceso il primo lume',
    translation:
      'Accendiamo queste luci per i miracoli, i prodigi, le salvezze e le vittorie che hai compiuto per i nostri padri in quei giorni, in questa stagione, per mezzo dei Tuoi santi sacerdoti. Per tutti gli otto giorni di Chanukkà queste luci sono sacre, e non ci è permesso farne alcun uso, ma soltanto guardarle, per ringraziare e lodare il Tuo grande Nome per i Tuoi miracoli, i Tuoi prodigi e la Tua salvezza.',
  },
  nl: {
    title: 'Hanerot Halalu',
    subtitle: 'Direct na het aansteken van het eerste kaarsje uitgesproken',
    translation:
      'Deze lichtjes steken wij aan ter gedachtenis aan de wonderen, reddingen, heldendaden en overwinningen die U voor onze voorouders hebt verricht in die dagen, in deze tijd, door Uw heilige priesters. Alle acht dagen van Chanoeka zijn deze lichtjes heilig en wij mogen er geen gebruik van maken, maar er slechts naar kijken, om Uw grote Naam te danken en te prijzen voor Uw wonderen, Uw grootse daden en Uw verlossing.',
  },
};

const EXTRA_PSALM30: Record<
  ExtraCardLangId,
  { title: string; subtitle: string; translation: string }
> = {
  yi: {
    title: 'מזמור שיר חנוכת הבית (תהילים ל׳)',
    subtitle: 'געזאָגט נאָך הנרות הללו לויטן ספֿרדישן, תימנישן און פֿיל שטוב־מנהגים',
    translation:
      'אַ מזמור, אַ געזאַנג צו דער חנוכה פֿון בית־המקדש, פֿון דודן. איך וועל דיך דערהייבן, גאָט, ווײַל דו האָסט מיך אַרויסגעצויגן און נישט געלאָזט מײַנע שונאים זיך פֿרייען איבער מיר... דו האָסט פֿאַרוואַנדלט מײַן טרויער אין אַ טאַנץ, דו האָסט אָפּגעבונדן מײַן זאַק און מיך אָנגעגאַרט מיט פֿרייד; כּדי מײַן נשמה זאָל דיר זינגען און נישט שווײַגן; גאָט מײַן האַר, אויף אייביק וועל איך דיר דאַנקען.',
  },
  pt: {
    title: 'Mizmor Shir Chanucat HaBayit (Salmo 30)',
    subtitle: 'Recitado após Hanerot Halalu nos costumes Sefaradi, Iemenita e diversos lares',
    translation:
      'Salmo, cântico para a dedicação do Templo, de Davi. Eu Te exaltarei, ó Eterno, pois me ergueste e não permitiste que meus inimigos se alegrassem sobre mim... Transformaste o meu pranto em dança; desataste meu pano de saco e me cingiste de alegria; para que minha alma Te cante louvores e não se cale. Ó Eterno, meu D’us, para sempre Te darei graças.',
  },
  de: {
    title: 'Mismor Schir Chanukkat HaBajit (Psalm 30)',
    subtitle: 'Gesprochen nach Hanerot Halalu im sefardischen, jemenitischen und vielen Hausbräuchen',
    translation:
      'Ein Psalm, ein Lied zur Einweihung des Hauses, von David. Ich erhebe Dich, Ewiger, denn Du hast mich emporgezogen und meine Feinde sich nicht über mich freuen lassen... Du hast meine Klage in Reigentanz verwandelt, mein Trauergewand gelöst und mich mit Freude umgürtet; damit meine Seele Dir lobsinge und nicht schweige. Ewiger, mein G-tt, in Ewigkeit will ich Dir danken.',
  },
  it: {
    title: 'Mizmor Shir Chanukat HaBayit (Salmo 30)',
    subtitle: 'Recitato dopo Hanerot Halalu nelle tradizioni Sefardita, Yemenita e familiari',
    translation:
      'Salmo, canto per la dedicazione del Tempio, di Davide. Ti esalterò, Signore, perché mi hai sollevato e non hai lasciato che i miei nemici gioissero di me... Hai mutato il mio lutto in danza, hai sciolto il mio sacco e mi hai cinto di gioia; affinché la mia anima canti a Te senza tacere. Signore mio D-o, Ti renderò grazie per sempre.',
  },
  nl: {
    title: 'Mizmor Sjier Chanoekat HaBajiet (Psalm 30)',
    subtitle: 'Gelezen na Hanerot Halalu in de Sefardische, Jemenitische en vele huisgebruiken',
    translation:
      'Een psalm, een lied bij de inwijding van het Huis, van David. Ik zal U verhogen, Eeuwige, want U hebt mij opgeheven en mijn vijanden niet over mij laten juichen... U hebt mijn rouw veranderd in een reidans, mijn rouwgewaad losgemaakt en mij met vreugde omgord; opdat mijn ziel U zal bezingen en niet zal zwijgen. Eeuwige, mijn G-d, voor eeuwig zal ik U danken.',
  },
};

const EXTRA_MAOZ: Record<
  ExtraCardLangId,
  {
    title: string;
    subtitle: string;
    stanzas: Array<{ label: string; translation: string }>;
  }
> = {
  yi: {
    title: 'מעוז צור ישועתי',
    subtitle: 'טראַדיציאָנעלער חנוכה־געזאַנג נאָכן אָנצינדן די מנורה',
    stanzas: [
      {
        label: 'פֿערז 1 · מעוז צור',
        translation:
          'שטאַרקער פֿעלז פֿון מײַן ישועה, דיר פּאַסט צו לויבן; בוי ווידער אויף מײַן תּפֿילה־הויז און דאָרטן וועלן מיר ברענגען אַ דאַנק־קרבן. ווען דו וועסט צוגרייטן דעם סוף פֿונעם בילנדיקן שונא, דעמאָלט וועל איך ענדיקן מיט אַ שירה־ליד די חנוכה פֿונעם מזבח.',
      },
      {
        label: 'פֿערז 2 · רעות שבעה (מצרים)',
        translation:
          'מיט שלעכטס איז מײַן נשמה זאַט געוואָרן, מײַן כּוח איז פֿאַרלאָשן פֿון צער; מײַן לעבן האָבן זיי פֿאַרביטערט מיט שווערער אַרבעט אין קנעכטשאַפֿט פֿון מצרים. נאָר מיט זײַן גרויסער האַנט האָט ער אַרויסגעפֿירט זײַן אויסדערוויילט פֿאָלק, און פּרעהס חיל איז אַראָפּ ווי אַ שטיין אין ים.',
      },
      {
        label: 'פֿערז 3 · דביר קדשו (בבל)',
        translation:
          'צו זײַן הייליקן פּאַלאַץ האָט ער מיך געבראַכט, נאָר אויך דאָרטן האָב איך נישט געהאַט קיין רו; דער פֿײַנט איז געקומען און מיך פֿאַרטריבן אין גלות. נאָך זיבעציק יאָר איז זרובבֿל געקומען און אין זײַן סוף בין איך געהאָלפֿן געוואָרן.',
      },
      {
        label: 'פֿערז 4 · כרות קומת ברוש (פּורים)',
        translation:
          'אָפּצוהאַקן דעם הויכן צעדערבוים האָט דער אַגגיט המן געזוכט, נאָר עס איז אים געוואָרן אַ נעץ און זײַן שטאָלץ איז פֿאַרשוויגן געוואָרן. דעם קאָפּ פֿון מרדכי האָסטו דערהויבן, און דעם שונאס נאָמען האָסטו אויסגעמעקט.',
      },
      {
        label: 'פֿערז 5 · יונים נקבצו עלי (חנוכה)',
        translation:
          'די יוונים האָבן זיך פֿאַרזאַמלט קעגן מיר אין די טעג פֿון די חשמונאים, זיי האָבן דורכגעבראָכן די מויערן פֿון מײַנע טורעמס און פֿאַראומרייניקט אַלע אוילן. פֿון די איבערגעבליבענע קרוגן איז געשען אַ נס פֿאַרן פֿאָלק; דעריבער האָבן די חכמים באַשטימט אַכט טעג פֿון געזאַנג און פֿרייד.',
      },
      {
        label: 'פֿערז 6 · חשוף זרוע קדשך (גאולה)',
        translation:
          'אַנטפּלעק דײַן הייליקן אָרעם און ברענג נאָענט די צײַט פֿון ישועה; נעם נקמה פֿאַר דײַנע קנעכט. ווײַל די ישועה פֿאַרלענגערט זיך שוין צו לאַנג; פֿאַרטרײַב די פֿינצטערניש און שטעל אונדז אויף די זיבן פּאַסטעכער.',
      },
    ],
  },
  pt: {
    title: 'Maoz Tzur Yeshuati',
    subtitle: 'Hino tradicional de Chanucá cantado após acender a Chanukiá',
    stanzas: [
      {
        label: 'Estrofe 1 · Maoz Tzur',
        translation:
          'Rocha poderosa da minha salvação, a Ti convém louvar; restaura minha casa de oração e ali ofereceremos ação de graças. Quando preparares a derrota do inimigo, então celebrarei com cântico a dedicação do altar.',
      },
      {
        label: 'Estrofe 2 · Ra’ot Sav’ah (Egito)',
        translation:
          'De males saciou-se minha alma e pela tristeza esgotou-se minha força; amargaram minha vida com dura servidão no reino do Egito. Mas com Sua mão poderosa Ele libertou Seu povo escolhido, enquanto o exército do Faraó afundou como pedra no mar.',
      },
      {
        label: 'Estrofe 3 · Devir Kodsho (Babilônia)',
        translation:
          'Ao Seu santuário sagrado Ele me trouxe, mas também ali não tive paz; o opressor me exilou por servir deuses estranhos. Ao fim de setenta anos veio a redenção por meio de Zerubavel.',
      },
      {
        label: 'Estrofe 4 · Kerot Komat Berosh (Purim)',
        translation:
          'O agaguita Hamã buscou derrubar o alto cipreste, mas isso tornou-se armadilha para ele e sua arrogância foi silenciada. Ergueste a cabeça do benjaminita Mordechai e apagaste o nome do inimigo.',
      },
      {
        label: 'Estrofe 5 · Yevanim Nikbetzu Alai (Chanucá)',
        translation:
          'Os gregos reuniram-se contra mim nos dias dos Hasmoneus, romperam os muros das minhas torres e impurificaram todos os azeites. Porém, do último frasco restante fez-se um milagre para Teu povo; por isso os sábios estabeleceram oito dias de cântico e júbilo.',
      },
      {
        label: 'Estrofe 6 · Chasof Zero’a Kodshecha (Redenção)',
        translation:
          'Desvenda Teu braço sagrado e aproxima o tempo da salvação; vinga Teus servos, pois a espera prolongou-se demais. Rejeita a opressão e estabelece para nós os sete pastores.',
      },
    ],
  },
  de: {
    title: 'Maos Zur Jeschuati',
    subtitle: 'Traditionelles Chanukka-Lied nach dem Zünden der Chanukkia',
    stanzas: [
      {
        label: 'Strophe 1 · Maos Zur',
        translation:
          'Starker Fels meiner Rettung, Dir gebührt Lobgesang; richte wieder mein Bethaus auf, dort wollen wir Dank darbringen. Wenn Du dem lästernden Feind ein Ende bereitest, dann vollende ich mit Gesang die Einweihung des Altars.',
      },
      {
        label: 'Strophe 2 · Ra’ot Saw’a (Ägypten)',
        translation:
          'Von Leiden war meine Seele satt, vor Kummer schwand meine Kraft; sie verbitterten mein Leben mit harter Fron in Ägypten. Doch mit starker Hand führte Er Sein auserwähltes Volk hinaus, und Pharaos Heer sank wie ein Stein ins Meer.',
      },
      {
        label: 'Strophe 3 · Dewir Kodscho (Babylon)',
        translation:
          'In Sein heiliges Heiligtum brachte Er mich, doch auch dort fand ich keine Ruhe; der Bedränger kam und führte mich ins Exil. Nach siebzig Jahren kam die Erlösung durch Serubbabel.',
      },
      {
        label: 'Strophe 4 · Kerot Komat Berosch (Purim)',
        translation:
          'Die hohe Zypresse fällen wollte der Agagiter Haman, doch wurde es ihm selbst zum Fallstrick und sein Hochmut verstummte. Das Haupt Mordechais hast Du erhoben und den Namen des Feindes getilgt.',
      },
      {
        label: 'Strophe 5 · Jewanim Nikbezu Alaj (Chanukka)',
        translation:
          'Griechen versammelten sich wider mich in den Tagen der Hasmonäer, durchbrachen die Mauern meiner Türme und verunreinigten alle Öle. Aus dem letzten verbliebenen Krug geschah ein Wunder für Dein Volk; darum setzten die Weisen acht Tage des Liedes und Jubels ein.',
      },
      {
        label: 'Strophe 6 · Chasof Seroa Kodschecha (Erlösung)',
        translation:
          'Enthülle Deinen heiligen Arm und bringe nahe das Ende der Rettung; denn zu lang wurde uns das Warten. Vertreibe die Finsternis und richte uns auf die sieben Hirten.',
      },
    ],
  },
  it: {
    title: 'Maoz Tzur Yeshuati',
    subtitle: 'Inno tradizionale di Chanukkà cantato dopo l’accensione della Chanukkià',
    stanzas: [
      {
        label: 'Strofa 1 · Maoz Tzur',
        translation:
          'Roccia possente della mia salvezza, a Te si addice la lode; ricostruisci la mia casa di preghiera e lì offriremo ringraziamento. Quando porrai fine al nemico, allora completerò con il canto la dedicazione dell’altare.',
      },
      {
        label: 'Strofa 2 · Ra’ot Sav’ah (Egitto)',
        translation:
          'Di mali si saziò la mia anima e dal dolore si spense la mia forza; amareggiarono la mia vita con dura schiavitù in Egitto. Ma con la Sua mano potente Egli liberò il Suo popolo eletto, mentre l’esercito del Faraone affondò come pietra.',
      },
      {
        label: 'Strofa 3 · Devir Kodsho (Babilonia)',
        translation:
          'Nel Suo santo santuario mi condusse, ma neppure lì trovai riposo; venne l’oppressore e mi esiliò. Alla fine di settant’anni giunse la salvezza per mezzo di Zerubavel.',
      },
      {
        label: 'Strofa 4 · Kerot Komat Berosh (Purim)',
        translation:
          'L’agaghita Haman volle abbattere l’alto cipresso, ma ciò divenne una trappola per lui e la sua arroganza fu messa a tacere. Sollevasti il capo di Mordechai e cancellasti il nome del nemico.',
      },
      {
        label: 'Strofa 5 · Yevanim Nikbetzu Alai (Chanukkà)',
        translation:
          'I greci si radunarono contro di me ai giorni degli Asmonei, sfondarono le mura delle mie torri e contaminarono tutti gli oli. Ma dall’ultima ampolla rimasta si compì un miracolo; per questo i saggi stabilirono otto giorni di canti e di gioia.',
      },
      {
        label: 'Strofa 6 · Chasof Zero’a Kodshecha (Redenzione)',
        translation:
          'Svela il Tuo braccio santo e avvicina il tempo della redenzione; vendica i Tuoi servi poiché la salvezza tarda a giungere. Respingi le tenebre e suscita per noi i sette pastori.',
      },
    ],
  },
  nl: {
    title: 'Maoz Tsoer Jesjoeati',
    subtitle: 'Traditioneel Chanoekalied gezongen na het aansteken van de Chanoekia',
    stanzas: [
      {
        label: 'Couplet 1 · Maoz Tsoer',
        translation:
          'Sterke rots van mijn heil, U past het te prijzen; herstel mijn bedehuis en daar zullen wij dankoffers brengen. Wanneer U de vijand tot zwijgen brengt, dan zal ik met liederen de inwijding van het altaar voltooien.',
      },
      {
        label: 'Couplet 2 · Ra’ot Sav’a (Egypte)',
        translation:
          'Mijn ziel was verzadigd van leed en door verdriet verging mijn kracht; zij verbitterden mijn leven met zware slavernij in Egypte. Maar met Zijn machtige hand leidde Hij Zijn uitverkoren volk uit, terwijl Farao’s leger als een steen in zee zonk.',
      },
      {
        label: 'Couplet 3 · Devier Kodsjo (Babylon)',
        translation:
          'Hij bracht mij naar Zijn heilige tempel, maar ook daar vond ik geen rust; de verdrukker kwam en voerde mij in ballingschap. Na zeventig jaar kwam de verlossing door Zeroebbavel.',
      },
      {
        label: 'Couplet 4 · Kerot Komat Berosj (Poeriem)',
        translation:
          'De Agagiet Haman wilde de hoge cipres omhakken, maar het werd voor hemzelf een valstrik en zijn hoogmoed verstomde. U verhief het hoofd van Mordechai en wiste de naam van de vijand uit.',
      },
      {
        label: 'Couplet 5 · Jewaniem Nikbetsoe Alaj (Chanoeka)',
        translation:
          'De Grieken verzamelden zich tegen mij in de dagen van de Chasmoneeën, braken door de muren van mijn torens en verontreinigden alle oliën. Uit het laatste overgebleven kruikje geschiedde een wonder; daarom stelden de wijzen acht dagen van zang en vreugde in.',
      },
      {
        label: 'Couplet 6 · Chasof Zeroa Kodsjecha (Verlossing)',
        translation:
          'Ontbloot Uw heilige arm en breng het einde van de verlossing nabij; want het wachten duurt ons te lang. Verdrijf de duisternis en richt voor ons de zeven herders op.',
      },
    ],
  },
};

export function getCardCopy(lang: CardLangId): CardLanguageCopy {
  if (isSiteLangId(lang)) return getLocalizedCardCopy(lang);
  return EXTRA_CARD_COPY[lang];
}

export function getCardLightingSteps(lang: CardLangId): LocalizedStep[] {
  if (isSiteLangId(lang)) return getLocalizedLightingSteps(lang);
  return EXTRA_STEPS[lang];
}

export function getCardNusachInfo(nusachId: NusachId, lang: CardLangId): LocalizedNusachInfo {
  if (isSiteLangId(lang)) return getLocalizedNusachInfo(nusachId, lang);
  return EXTRA_NUSACH_INFO[lang][nusachId];
}

export function getCardBlessings(nusachId: NusachId, lang: CardLangId): LocalizedBlessing[] {
  if (isSiteLangId(lang)) return getLocalizedBlessings(nusachId, lang);
  const cfg = NUSACH_CONFIGS[nusachId];
  const tr = EXTRA_BLESSINGS[lang];
  const usesShel = nusachId === 'ashkenaz' || nusachId === 'yemenite';

  return cfg.blessings.map((b) => {
    if (b.id === 'lehadlik') {
      return {
        id: b.id,
        title: tr.lehadlik.title,
        subtitle: tr.lehadlik.subtitle,
        nightRule: tr.lehadlik.nightRule,
        hebrew: b.hebrew,
        transliteration: usesShel ? tr.lehadlik.translitShel : tr.lehadlik.translitNoShel,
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
        transliteration: tr.sheasah.translit,
        translation: tr.sheasah.text,
      };
    }
    return {
      id: b.id,
      title: tr.shehecheyanu.title,
      subtitle: tr.shehecheyanu.subtitle,
      nightRule: tr.shehecheyanu.nightRule,
      hebrew: b.hebrew,
      transliteration: tr.shehecheyanu.translit,
      translation: tr.shehecheyanu.text,
      onlyNightOne: true,
    };
  });
}

export function getCardHaneirot(nusachId: NusachId, lang: CardLangId): LocalizedHaneirot {
  if (isSiteLangId(lang)) return getLocalizedHaneirot(nusachId, lang);
  const base = NUSACH_CONFIGS[nusachId].haneirotHalalu;
  const tr = EXTRA_HANEIROT[lang];
  return {
    title: tr.title,
    subtitle: tr.subtitle,
    hebrew: base.hebrew,
    transliteration: base.transliteration,
    translation: tr.translation,
  };
}

export function getCardPsalm30(lang: CardLangId): LocalizedPsalm30 {
  if (isSiteLangId(lang)) return getLocalizedPsalm30(lang);
  const tr = EXTRA_PSALM30[lang];
  return {
    title: tr.title,
    subtitle: tr.subtitle,
    hebrew: PSALM_30.hebrew,
    transliteration: PSALM_30.transliteration,
    translation: tr.translation,
  };
}

export function getCardMaozTzur(lang: CardLangId): LocalizedMaozTzur {
  if (isSiteLangId(lang)) return getLocalizedMaozTzur(lang);
  const tr = EXTRA_MAOZ[lang];
  return {
    title: tr.title,
    subtitle: tr.subtitle,
    stanzas: MAOZ_TZUR.stanzas.map((s, idx) => ({
      label: tr.stanzas[idx]?.label ?? s.label,
      hebrew: s.hebrew,
      transliteration: s.transliteration,
      translation: tr.stanzas[idx]?.translation ?? s.english,
    })),
  };
}
