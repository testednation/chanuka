export type NusachId = 'chabad' | 'ashkenaz' | 'sephardi' | 'yemenite';

export type SiteFontId = 'editorial' | 'classic' | 'archival' | 'modern' | 'ceremonial';

export type FontScaleId = 'standard' | 'comfortable' | 'large';

export interface SiteFontOption {
  id: SiteFontId;
  label: string;
  pairingLabel: string;
  styleNote: string;
  className: string;
  displayFamily: string;
  bodyFamily: string;
  googleSpec: string;
}

export const SITE_FONTS: Record<SiteFontId, SiteFontOption> = {
  editorial: {
    id: 'editorial',
    label: 'Warm Editorial',
    pairingLabel: 'Fraunces + Plus Jakarta Sans',
    styleNote: 'Default · Expressive serif & clean sans',
    className: 'site-font-editorial',
    displayFamily: '"Fraunces", "Lora", Georgia, serif',
    bodyFamily: '"Plus Jakarta Sans", "Manrope", system-ui, -apple-system, sans-serif',
    googleSpec:
      'family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400',
  },
  classic: {
    id: 'classic',
    label: 'Heritage Book',
    pairingLabel: 'Playfair Display + Lora',
    styleNote: 'Refined all-serif book typography',
    className: 'site-font-classic',
    displayFamily: '"Playfair Display", Georgia, serif',
    bodyFamily: '"Lora", Georgia, serif',
    googleSpec:
      'family=Playfair+Display:wght@500;600;700&family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400',
  },
  archival: {
    id: 'archival',
    label: 'Archival Print',
    pairingLabel: 'Cormorant Garamond + Source Serif 4',
    styleNote: 'Museum monograph & graceful reading',
    className: 'site-font-archival',
    displayFamily: '"Cormorant Garamond", Georgia, serif',
    bodyFamily: '"Source Serif 4", Georgia, serif',
    googleSpec:
      'family=Cormorant+Garamond:wght@500;600;700&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;0,8..60,700;1,8..60,400',
  },
  modern: {
    id: 'modern',
    label: 'Crisp Modern',
    pairingLabel: 'Bricolage Grotesque + DM Sans',
    styleNote: 'Friendly geometric contemporary clarity',
    className: 'site-font-modern',
    displayFamily: '"Bricolage Grotesque", system-ui, sans-serif',
    bodyFamily: '"DM Sans", system-ui, sans-serif',
    googleSpec:
      'family=Bricolage+Grotesque:wght@500;600;700&family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400',
  },
  ceremonial: {
    id: 'ceremonial',
    label: 'Ceremonial Classic',
    pairingLabel: 'Cinzel + Manrope',
    styleNote: 'Inscribed display titles & crisp body',
    className: 'site-font-ceremonial',
    displayFamily: '"Cinzel", Georgia, serif',
    bodyFamily: '"Manrope", system-ui, sans-serif',
    googleSpec:
      'family=Cinzel:wght@500;600;700&family=Manrope:wght@400;500;600;700',
  },
};

export const SITE_FONT_ORDER: SiteFontId[] = [
  'editorial',
  'classic',
  'archival',
  'modern',
  'ceremonial',
];

export const FONT_SCALES: Record<
  FontScaleId,
  { id: FontScaleId; label: string; percent: number }
> = {
  standard: { id: 'standard', label: 'Standard', percent: 100 },
  comfortable: { id: 'comfortable', label: 'Comfortable', percent: 106 },
  large: { id: 'large', label: 'Large', percent: 112 },
};

export const FONT_SCALE_ORDER: FontScaleId[] = ['standard', 'comfortable', 'large'];

export type HebrewFontId = 'frank' | 'david' | 'bellefair' | 'rashi' | 'suez' | 'heebo';

export interface HebrewFontOption {
  id: HebrewFontId;
  label: string;
  styleNote: string;
  className: string;
  canvasFamily: string;
  cssFamily: string;
  googleSpec: string;
}

export const HEBREW_FONTS: Record<HebrewFontId, HebrewFontOption> = {
  frank: {
    id: 'frank',
    label: 'Frank Ruhl',
    styleNote: 'Classic Siddur',
    className: 'heb-font-frank',
    canvasFamily: '"Frank Ruhl Libre", Georgia, serif',
    cssFamily: '"Frank Ruhl Libre", Georgia, serif',
    googleSpec: 'Frank+Ruhl+Libre:wght@400;500;700',
  },
  david: {
    id: 'david',
    label: 'David Libre',
    styleNote: 'Traditional Chumash',
    className: 'heb-font-david',
    canvasFamily: '"David Libre", Georgia, serif',
    cssFamily: '"David Libre", Georgia, serif',
    googleSpec: 'David+Libre:wght@400;500;700',
  },
  bellefair: {
    id: 'bellefair',
    label: 'Bellefair',
    styleNote: 'Ceremonial Serif',
    className: 'heb-font-bellefair',
    canvasFamily: '"Bellefair", Georgia, serif',
    cssFamily: '"Bellefair", Georgia, serif',
    googleSpec: 'Bellefair',
  },
  rashi: {
    id: 'rashi',
    label: 'Rashi Script',
    styleNote: 'Heritage Commentary',
    className: 'heb-font-rashi',
    canvasFamily: '"Noto Rashi Hebrew", Georgia, serif',
    cssFamily: '"Noto Rashi Hebrew", Georgia, serif',
    googleSpec: 'Noto+Rashi+Hebrew:wght@400;500;700',
  },
  suez: {
    id: 'suez',
    label: 'Suez One',
    styleNote: 'Bold Festive Display',
    className: 'heb-font-suez',
    canvasFamily: '"Suez One", Georgia, serif',
    cssFamily: '"Suez One", Georgia, serif',
    googleSpec: 'Suez+One',
  },
  heebo: {
    id: 'heebo',
    label: 'Heebo',
    styleNote: 'Modern Clean',
    className: 'heb-font-heebo',
    canvasFamily: '"Heebo", system-ui, sans-serif',
    cssFamily: '"Heebo", system-ui, sans-serif',
    googleSpec: 'Heebo:wght@400;500;700',
  },
};

export const HEBREW_FONT_ORDER: HebrewFontId[] = [
  'frank',
  'david',
  'bellefair',
  'rashi',
  'suez',
  'heebo',
];

export interface Blessing {
  id: string;
  title: string;
  subtitle: string;
  nightRule: string;
  hebrew: string;
  transliteration: string;
  english: string;
  onlyNightOne?: boolean;
}

export interface HaneirotText {
  title: string;
  subtitle: string;
  hebrew: string;
  transliteration: string;
  english: string;
}

export interface NusachConfig {
  id: NusachId;
  label: string;
  shortLabel: string;
  hebrewLabel: string;
  tagline: string;
  customSummary: string;
  householdRule: string;
  lightingTimeNote: string;
  postLightingNote: string;
  blessings: Blessing[];
  haneirotHalalu: HaneirotText;
  showPsalm30?: boolean;
}

export interface DailyInsight {
  day: number;
  hebrewDate: string;
  title: string;
  subtitle: string;
  source: string;
  openingParagraph: string;
  bodyParagraphs: string[];
  pullQuote: string;
  pullQuoteAttribution: string;
  dailyActionTitle: string;
  dailyActionDescription: string;
  figureImage: string;
  figureCaption: string;
}

export interface ChabadLaw {
  id: string;
  title: string;
  summary: string;
  detail: string;
}

export const SITE_IMAGES = {
  heroMenorah: '/src/assets/images/hero_rambam_menorah_1795820329115.jpg',
  oliveOil: '/src/assets/images/editorial_olive_oil_1795820328946.jpg',
  chanukahFeast: '/src/assets/images/editorial_chanukah_feast_1795820330945.jpg',
  chabadMusic: '/src/assets/images/editorial_chabad_music_1795820331445.jpg',
} as const;

export const PSALM_30 = {
  title: 'Mizmor Shir Chanukat HaBayit (Psalm 30)',
  subtitle: 'Customarily recited after candle lighting in Sephardi & Yemenite traditions',
  hebrew:
    'מִזְמוֹר שִׁיר חֲנֻכַּת הַבַּיִת לְדָוִד. אֲרוֹמִמְךָ יְיָ כִּי דִלִּיתָנִי וְלֹא שִׂמַּחְתָּ אֹיְבַי לִי. יְיָ אֱלֹהָי שִׁוַּעְתִּי אֵלֶיךָ וַתִּרְפָּאֵנִי... הָפַכְתָּ מִסְפְּדִי לְמָחוֹל לִי, פִּתַּחְתָּ שַׂקִּי וַתְּאַזְּרֵנִי שִׂמְחָה. לְמַעַן יְזַמֶּרְךָ כָבוֹד וְלֹא יִדֹּם, יְיָ אֱלֹהַי לְעוֹלָם אוֹדֶךָּ.',
  transliteration:
    'Miz-mor shir cha-nu-kat ha-ba-yit le-Da-vid. A-ro-mim-cha Ado-nai ki di-li-ta-ni ve-lo si-mach-ta o-ye-vai li. Ado-nai Elo-hai shi-va-ti ei-le-cha va-tir-pa-ei-ni... Ha-fach-ta mis-pe-di le-ma-chol li, pi-tach-ta sa-ki va-te-a-ze-rei-ni sim-chah. Le-ma-an ye-za-mer-cha cha-vod ve-lo yi-dom, Ado-nai Elo-hai le-o-lam o-de-ka.',
  english:
    'A Psalm, a song for the dedication of the House, by David. I will extol You, O L-rd, for You have lifted me up and did not let my foes rejoice over me. O L-rd my G-d, I cried out to You and You healed me... You turned my mourning into dancing; You undid my sackcloth and girded me with joy, so that my soul may sing praise to You and never be silent. O L-rd my G-d, I will thank You forever.',
};

export const NUSACH_CONFIGS: Record<NusachId, NusachConfig> = {
  chabad: {
    id: 'chabad',
    label: 'Chabad (Ari)',
    shortLabel: 'Chabad',
    hebrewLabel: 'נוּסַח חַבַּ״ד (אֲרִ״י)',
    tagline: 'Nusach Ari · Straight-branch Rambam Menorah & 36-word Haneirot Halalu',
    customSummary:
      'First blessing says "l’hadlik ner Chanukah" (without "shel"). Haneirot Halalu follows the 36-word Ari text.',
    householdRule:
      'Each male member of the household (and unmarried women living independently) lights their own menorah.',
    lightingTimeNote:
      'Light immediately after sunset (shkiah) on weeknights; before Shabbat candles on Friday; after Havdalah on Saturday night.',
    postLightingNote:
      'Recite Haneirot Halalu right after kindling the first flame, sit beside the lights for 30 minutes, and sing Chabad niggunim.',
    blessings: [
      {
        id: 'lehadlik',
        title: 'First Blessing',
        subtitle: 'Kindling the Chanukah Light (Chabad Nusach)',
        nightRule: 'Recited every night before lighting',
        hebrew:
          'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לְהַדְלִיק נֵר חֲנֻכָּה.',
        transliteration:
          'Ba-ruch a-tah Ado-nai Elo-hei-nu me-lech ha-o-lam, a-sher ki-de-sha-nu be-mitz-vo-tav ve-tzi-va-nu le-had-lik ner Cha-nu-kah.',
        english:
          'Blessed are You, L-rd our G-d, King of the universe, Who has sanctified us with His commandments, and commanded us to kindle the Chanukah light.',
      },
      {
        id: 'sheasah',
        title: 'Second Blessing',
        subtitle: 'Miracles for Our Ancestors',
        nightRule: 'Recited every night before lighting',
        hebrew:
          'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, שֶׁעָשָׂה נִסִּים לַאֲבוֹתֵינוּ בַּיָּמִים הָהֵם בִּזְמַן הַזֶּה.',
        transliteration:
          'Ba-ruch a-tah Ado-nai Elo-hei-nu me-lech ha-o-lam, she-a-sah ni-sim la-a-vo-tei-nu ba-ya-mim ha-hem bi-ze-man ha-zeh.',
        english:
          'Blessed are You, L-rd our G-d, King of the universe, Who performed miracles for our forefathers in those days, at this time.',
      },
      {
        id: 'shehecheyanu',
        title: 'Third Blessing',
        subtitle: 'Shehecheyanu (Gratitude for Reaching This Season)',
        nightRule: 'Recited on the 1st night only (or first time lighting this year)',
        hebrew:
          'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, שֶׁהֶחֱיָנוּ וְקִיְּמָנוּ וְהִגִּיעָנוּ לִזְמַן הַזֶּה.',
        transliteration:
          'Ba-ruch a-tah Ado-nai Elo-hei-nu me-lech ha-o-lam, she-he-che-ya-nu ve-ki-ye-ma-nu ve-hi-gi-a-nu li-ze-man ha-zeh.',
        english:
          'Blessed are You, L-rd our G-d, King of the universe, Who has granted us life, sustained us, and enabled us to reach this occasion.',
        onlyNightOne: true,
      },
    ],
    haneirotHalalu: {
      title: 'Haneirot Halalu',
      subtitle: 'Recited after kindling the first candle (Chabad / Ari Nusach)',
      hebrew:
        'הַנֵּרוֹת הַלָּלוּ אָנוּ מַדְלִיקִין עַל הַנִּסִּים וְעַל הַפֻּרְקָן וְעַל הַגְּבוּרוֹת וְעַל הַתְּשׁוּעוֹת וְעַל הַנִּפְלָאוֹת וְעַל הַנֶּחָמוֹת, שֶׁעָשִׂיתָ לַאֲבוֹתֵינוּ בַּיָּמִים הָהֵם בִּזְמַן הַזֶּה, עַל יְדֵי כֹּהֲנֶיךָ הַקְּדוֹשִׁים. וְכָל שְׁמוֹנַת יְמֵי חֲנֻכָּה הַנֵּרוֹת הַלָּלוּ קֹדֶשׁ הֵם, וְאֵין לָנוּ רְשׁוּת לְהִשְׁתַּמֵּשׁ בָּהֶם אֶלָּא לִרְאוֹתָם בִּלְבַד, כְּדֵי לְהוֹדוֹת לִשְׁמֶךָ עַל נִסֶּיךָ וְעַל נִפְלְאוֹתֶיךָ וְעַל יְשׁוּעָתֶךָ.',
      transliteration:
        'Ha-nei-rot ha-la-lu a-nu mad-li-kin al ha-ni-sim ve-al ha-pur-kan ve-al ha-ge-vu-rot ve-al ha-te-shu-ot ve-al ha-nif-la-ot ve-al ha-ne-cha-mot, she-a-si-ta la-a-vo-tei-nu ba-ya-mim ha-hem bi-ze-man ha-zeh, al ye-dei ko-ha-nei-cha ha-ke-do-shim. Ve-chol she-mo-nat ye-mei Cha-nu-kah ha-nei-rot ha-la-lu ko-desh hem, ve-ein la-nu re-shut le-hish-ta-mesh ba-hem e-la li-re-o-tam bil-vad, ke-dei le-ho-dot li-she-me-cha al ni-sei-cha ve-al nif-le-o-tei-cha ve-al ye-shu-a-te-cha.',
      english:
        'We kindle these lights for the miracles, the deliverances, the mighty deeds, the salvations, the wonders, and the consolations which You performed for our ancestors in those days, at this time, through Your holy priests. Throughout all eight days of Chanukah, these lights are sacred, and we are not permitted to make ordinary use of them, but only to behold them, in order to give thanks to Your Name for Your miracles, Your wonders, and Your salvations.',
    },
  },
  ashkenaz: {
    id: 'ashkenaz',
    label: 'Ashkenaz',
    shortLabel: 'Ashkenaz',
    hebrewLabel: 'נוּסַח אַשְׁכְּנַז',
    tagline: 'Nusach Ashkenaz · "Ner Shel Chanukah" & Classic Ashkenazi Liturgy',
    customSummary:
      'First blessing includes the word "shel" ("l’hadlik ner shel Chanukah"). Haneirot Halalu follows the traditional Ashkenazi wording.',
    householdRule:
      'Following the Rema, every member of the household customarily lights their own menorah each evening.',
    lightingTimeNote:
      'Many light at sunset (shkiah) or at nightfall (tzeit hakochavim) depending on family custom, with fuel to burn 30+ minutes past nightfall.',
    postLightingNote:
      'Recite Haneirot Halalu after lighting the first candle, then sing Maoz Tzur together in full.',
    blessings: [
      {
        id: 'lehadlik',
        title: 'First Blessing',
        subtitle: 'Kindling the Chanukah Light (Nusach Ashkenaz)',
        nightRule: 'Recited every night before lighting',
        hebrew:
          'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לְהַדְלִיק נֵר שֶׁל חֲנֻכָּה.',
        transliteration:
          'Ba-ruch a-tah Ado-nai Elo-hei-nu me-lech ha-o-lam, a-sher ki-de-sha-nu be-mitz-vo-tav ve-tzi-va-nu le-had-lik ner shel Cha-nu-kah.',
        english:
          'Blessed are You, L-rd our G-d, King of the universe, Who has sanctified us with His commandments, and commanded us to kindle the light of Chanukah.',
      },
      {
        id: 'sheasah',
        title: 'Second Blessing',
        subtitle: 'Miracles for Our Ancestors',
        nightRule: 'Recited every night before lighting',
        hebrew:
          'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, שֶׁעָשָׂה נִסִּים לַאֲבוֹתֵינוּ בַּיָּמִים הָהֵם בַּזְּמַן הַזֶּה.',
        transliteration:
          'Ba-ruch a-tah Ado-nai Elo-hei-nu me-lech ha-o-lam, she-a-sah ni-sim la-a-vo-tei-nu ba-ya-mim ha-hem ba-ze-man ha-zeh.',
        english:
          'Blessed are You, L-rd our G-d, King of the universe, Who performed miracles for our forefathers in those days, at this time.',
      },
      {
        id: 'shehecheyanu',
        title: 'Third Blessing',
        subtitle: 'Shehecheyanu (Gratitude for Reaching This Season)',
        nightRule: 'Recited on the 1st night only (or first time lighting this year)',
        hebrew:
          'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, שֶׁהֶחֱיָנוּ וְקִיְּמָנוּ וְהִגִּיעָנוּ לַזְּמַן הַזֶּה.',
        transliteration:
          'Ba-ruch a-tah Ado-nai Elo-hei-nu me-lech ha-o-lam, she-he-che-ya-nu ve-ki-ye-ma-nu ve-hi-gi-a-nu la-ze-man ha-zeh.',
        english:
          'Blessed are You, L-rd our G-d, King of the universe, Who has kept us alive, sustained us, and brought us to this season.',
        onlyNightOne: true,
      },
    ],
    haneirotHalalu: {
      title: 'Haneirot Halalu',
      subtitle: 'Recited after kindling the first candle (Nusach Ashkenaz)',
      hebrew:
        'הַנֵּרוֹת הַלָּלוּ אֲנַחְנוּ מַדְלִיקִין עַל הַנִּסִּים וְעַל הַנִּפְלָאוֹת וְעַל הַתְּשׁוּעוֹת וְעַל הַמִּלְחָמוֹת שֶׁעָשִׂיתָ לַאֲבוֹתֵינוּ בַּיָּמִים הָהֵם בַּזְּמַן הַזֶּה, עַל יְדֵי כֹּהֲנֶיךָ הַקְּדוֹשִׁים. וְכָל שְׁמוֹנַת יְמֵי חֲנֻכָּה הַנֵּרוֹת הַלָּלוּ קֹדֶשׁ הֵם, וְאֵין לָנוּ רְשׁוּת לְהִשְׁתַּמֵּשׁ בָּהֶם אֶלָּא לִרְאוֹתָם בִּלְבַד, כְּדֵי לְהוֹדוֹת וּלְהַלֵּל לְשִׁמְךָ הַגָּדוֹל עַל נִסֶּיךָ וְעַל נִפְלְאוֹתֶיךָ וְעַל יְשׁוּעָתֶךָ.',
      transliteration:
        'Ha-nei-rot ha-la-lu a-nach-nu mad-li-kin al ha-ni-sim ve-al ha-nif-la-ot ve-al ha-te-shu-ot ve-al ha-mil-cha-mot she-a-si-ta la-a-vo-tei-nu ba-ya-mim ha-hem ba-ze-man ha-zeh, al ye-dei ko-ha-nei-cha ha-ke-do-shim. Ve-chol she-mo-nat ye-mei Cha-nu-kah ha-nei-rot ha-la-lu ko-desh hem, ve-ein la-nu re-shut le-hish-ta-mesh ba-hem e-la li-re-o-tam bil-vad, ke-dei le-ho-dot u-le-ha-leil le-shim-cha ha-ga-dol al ni-sei-cha ve-al nif-le-o-tei-cha ve-al ye-shu-a-te-cha.',
      english:
        'We kindle these lights for the miracles, the wonders, the salvations, and the battles which You performed for our ancestors in those days, at this time, through Your holy priests. Throughout all eight days of Chanukah, these lights are sacred, and we are not permitted to make ordinary use of them, but only to behold them, in order to give thanks and praise to Your great Name for Your miracles, Your wonders, and Your salvations.',
    },
  },
  sephardi: {
    id: 'sephardi',
    label: 'Sephardi (Edot HaMizrach)',
    shortLabel: 'Sephardi',
    hebrewLabel: 'נוּסַח סְפָרַדִּי · עֲדוֹת הַמִּזְרָח',
    tagline: 'Edot HaMizrach · Shulchan Aruch & Psalm 30 (Mizmor Shir)',
    customSummary:
      'First blessing says "l’hadlik ner Chanukah" (without "shel"). Haneirot Halalu uses feminine pronouns ("hen / bahen / lirotan") and is followed by Psalm 30.',
    householdRule:
      'Following the Shulchan Aruch (Maran), one central menorah is lit for the entire household by the head of the home while everyone answers Amen.',
    lightingTimeNote:
      'Customarily lit at Tzeit HaKochavim (nightfall, ~15–20 minutes after sunset) with olive oil or candles burning at least 30 minutes.',
    postLightingNote:
      'Recite Haneirot Halalu, Mizmor Shir Chanukat HaBayit (Psalm 30), and Maoz Tzur.',
    showPsalm30: true,
    blessings: [
      {
        id: 'lehadlik',
        title: 'First Blessing',
        subtitle: 'Kindling the Chanukah Light (Sephardi · Edot HaMizrach)',
        nightRule: 'Recited every night before lighting',
        hebrew:
          'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לְהַדְלִיק נֵר חֲנֻכָּה.',
        transliteration:
          'Ba-ruch a-tah Ado-nai Elo-hei-nu me-lech ha-o-lam, a-sher ki-de-sha-nu be-mitz-vo-tav ve-tzi-va-nu le-had-lik ner Cha-nu-kah.',
        english:
          'Blessed are You, L-rd our G-d, King of the universe, Who has sanctified us with His commandments, and commanded us to kindle the Chanukah light.',
      },
      {
        id: 'sheasah',
        title: 'Second Blessing',
        subtitle: 'Miracles for Our Ancestors',
        nightRule: 'Recited every night before lighting',
        hebrew:
          'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, שֶׁעָשָׂה נִסִּים לַאֲבוֹתֵינוּ בַּיָּמִים הָהֵם בַּזְּמַן הַזֶּה.',
        transliteration:
          'Ba-ruch a-tah Ado-nai Elo-hei-nu me-lech ha-o-lam, she-a-sah ni-sim la-a-vo-tei-nu ba-ya-mim ha-hem ba-ze-man ha-zeh.',
        english:
          'Blessed are You, L-rd our G-d, King of the universe, Who performed miracles for our forefathers in those days, at this time.',
      },
      {
        id: 'shehecheyanu',
        title: 'Third Blessing',
        subtitle: 'Shehecheyanu (Gratitude for Reaching This Season)',
        nightRule: 'Recited on the 1st night only (or first time lighting this year)',
        hebrew:
          'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, שֶׁהֶחֱיָנוּ וְקִיְּמָנוּ וְהִגִּיעָנוּ לַזְּמַן הַזֶּה.',
        transliteration:
          'Ba-ruch a-tah Ado-nai Elo-hei-nu me-lech ha-o-lam, she-he-che-ya-nu ve-ki-ye-ma-nu ve-hi-gi-a-nu la-ze-man ha-zeh.',
        english:
          'Blessed are You, L-rd our G-d, King of the universe, Who has granted us life, sustained us, and enabled us to reach this season.',
        onlyNightOne: true,
      },
    ],
    haneirotHalalu: {
      title: 'Haneirot Halalu',
      subtitle: 'Recited after kindling the first candle (Sephardi · Edot HaMizrach)',
      hebrew:
        'הַנֵּרוֹת הַלָּלוּ אָנוּ מַדְלִיקִין עַל הַנִּסִּים וְעַל הַפֻּרְקָן וְעַל הַגְּבוּרוֹת וְעַל הַתְּשׁוּעוֹת וְעַל הַנִּפְלָאוֹת וְעַל הַנֶּחָמוֹת, שֶׁעָשִׂיתָ לַאֲבוֹתֵינוּ בַּיָּמִים הָהֵם בַּזְּמַן הַזֶּה, עַל יְדֵי כֹּהֲנֶיךָ הַקְּדוֹשִׁים. וְכָל שְׁמוֹנַת יְמֵי חֲנֻכָּה הַנֵּרוֹת הַלָּלוּ קֹדֶשׁ הֵן, וְאֵין לָנוּ רְשׁוּת לְהִשְׁתַּמֵּשׁ בָּהֶן אֶלָּא לִרְאוֹתָן בִּלְבַד, כְּדֵי לְהוֹדוֹת לִשְׁמֶךָ עַל נִסֶּיךָ וְעַל יְשׁוּעָתֶךָ וְעַל נִפְלְאוֹתֶיךָ.',
      transliteration:
        'Ha-nei-rot ha-la-lu a-nu mad-li-kin al ha-ni-sim ve-al ha-pur-kan ve-al ha-ge-vu-rot ve-al ha-te-shu-ot ve-al ha-nif-la-ot ve-al ha-ne-cha-mot, she-a-si-ta la-a-vo-tei-nu ba-ya-mim ha-hem ba-ze-man ha-zeh, al ye-dei ko-ha-nei-cha ha-ke-do-shim. Ve-chol she-mo-nat ye-mei Cha-nu-kah ha-nei-rot ha-la-lu ko-desh hein, ve-ein la-nu re-shut le-hish-ta-mesh ba-hein e-la li-re-o-tan bil-vad, ke-dei le-ho-dot li-she-me-cha al ni-sei-cha ve-al ye-shu-a-te-cha ve-al nif-le-o-tei-cha.',
      english:
        'We kindle these lights for the miracles, the deliverances, the mighty deeds, the salvations, the wonders, and the consolations which You performed for our ancestors in those days, at this time, through Your holy priests. Throughout all eight days of Chanukah, these lights are sacred, and we are not permitted to make ordinary use of them, but only to behold them, in order to give thanks to Your Name for Your miracles, Your salvations, and Your wonders.',
    },
  },
  yemenite: {
    id: 'yemenite',
    label: 'Yemenite (Temani · Baladi)',
    shortLabel: 'Yemenite',
    hebrewLabel: 'נוּסַח תֵּימָן (בַּלַדִּי · רַמְבַּ״ם)',
    tagline: 'Temani Baladi · Direct Ruling of the Rambam (Mishneh Torah) & Tiklal',
    customSummary:
      'Following the Rambam (Hilchot Chanukah 3:4), the first blessing includes "shel" ("l’hadlik ner shel Chanukah"), and Haneirot Halalu follows the ancient Baladi Tiklal wording.',
    householdRule:
      'Following the Rambam (Hilchot Chanukah 4:1), one central menorah is lit for the entire household each evening, increasing by one light nightly (Mehadrin min haMehadrin).',
    lightingTimeNote:
      'Lit right at sunset (shkiah) as dusk begins, traditionally using pure olive oil and cotton wicks.',
    postLightingNote:
      'Recite the Baladi Haneirot Halalu and Mizmor Shir Chanukat HaBayit (Psalm 30).',
    showPsalm30: true,
    blessings: [
      {
        id: 'lehadlik',
        title: 'First Blessing',
        subtitle: 'Kindling the Chanukah Light (Yemenite · Rambam Nusach)',
        nightRule: 'Recited every night before lighting',
        hebrew:
          'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לְהַדְלִיק נֵר שֶׁל חֲנֻכָּה.',
        transliteration:
          'Ba-ruch a-tah Ado-nai Elo-hei-nu me-lech ha-o-lam, a-sher ki-de-sha-nu be-mitz-vo-tav ve-tzi-va-nu le-had-lik ner shel Cha-nu-kah.',
        english:
          'Blessed are You, L-rd our G-d, King of the universe, Who has sanctified us with His commandments, and commanded us to kindle the light of Chanukah.',
      },
      {
        id: 'sheasah',
        title: 'Second Blessing',
        subtitle: 'Miracles for Our Ancestors',
        nightRule: 'Recited every night before lighting',
        hebrew:
          'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, שֶׁעָשָׂה נִסִּים לַאֲבוֹתֵינוּ בַּיָּמִים הָהֵם בַּזְּמַן הַזֶּה.',
        transliteration:
          'Ba-ruch a-tah Ado-nai Elo-hei-nu me-lech ha-o-lam, she-a-sah ni-sim la-a-vo-tei-nu ba-ya-mim ha-hem ba-ze-man ha-zeh.',
        english:
          'Blessed are You, L-rd our G-d, King of the universe, Who performed miracles for our forefathers in those days, at this time.',
      },
      {
        id: 'shehecheyanu',
        title: 'Third Blessing',
        subtitle: 'Shehecheyanu (Gratitude for Reaching This Season)',
        nightRule: 'Recited on the 1st night only (or first time lighting this year)',
        hebrew:
          'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, שֶׁהֶחֱיָנוּ וְקִיְּמָנוּ וְהִגִּיעָנוּ לַזְּמַן הַזֶּה.',
        transliteration:
          'Ba-ruch a-tah Ado-nai Elo-hei-nu me-lech ha-o-lam, she-he-che-ya-nu ve-ki-ye-ma-nu ve-hi-gi-a-nu la-ze-man ha-zeh.',
        english:
          'Blessed are You, L-rd our G-d, King of the universe, Who has kept us alive, sustained us, and enabled us to reach this season.',
        onlyNightOne: true,
      },
    ],
    haneirotHalalu: {
      title: 'Haneirot Halalu',
      subtitle: 'Recited after kindling the first candle (Yemenite Baladi Tiklal)',
      hebrew:
        'הַנֵּרוֹת הַלָּלוּ אָנוּ מַדְלִיקִין עַל הַתְּשׁוּעוֹת וְעַל הַנִּסִּים וְעַל הַנִּפְלָאוֹת וְעַל הַמִּלְחָמוֹת, שֶׁעָשִׂיתָ לַאֲבוֹתֵינוּ בַּיָּמִים הָהֵם בַּזְּמַן הַזֶּה, עַל יְדֵי כֹּהֲנֶיךָ הַקְּדוֹשִׁים. וְכָל שְׁמוֹנַת יְמֵי הַחֲנֻכָּה הַנֵּרוֹת הַלָּלוּ קֹדֶשׁ הֵם, וְאֵין לָנוּ רְשׁוּת לְהִשְׁתַּמֵּשׁ בָּהֶם אֶלָּא לִרְאוֹתָן בִּלְבַד, כְּדֵי לְהוֹדוֹת וּלְהַלֵּל לְשִׁמְךָ הַגָּדוֹל עַל נִסֶּיךָ וְעַל נִפְלְאוֹתֶיךָ וְעַל יְשׁוּעוֹתֶיךָ.',
      transliteration:
        'Ha-nei-rot ha-la-lu a-nu mad-li-kin al ha-te-shu-ot ve-al ha-ni-sim ve-al ha-nif-la-ot ve-al ha-mil-cha-mot, she-a-si-ta la-a-vo-tei-nu ba-ya-mim ha-hem ba-ze-man ha-zeh, al ye-dei ko-ha-nei-cha ha-ke-do-shim. Ve-chol she-mo-nat ye-mei ha-Cha-nu-kah ha-nei-rot ha-la-lu ko-desh hem, ve-ein la-nu re-shut le-hish-ta-mesh ba-hem e-la li-re-o-tan bil-vad, ke-dei le-ho-dot u-le-ha-leil le-shim-cha ha-ga-dol al ni-sei-cha ve-al nif-le-o-tei-cha ve-al ye-shu-o-tei-cha.',
      english:
        'We kindle these lights for the salvations, the miracles, the wonders, and the battles which You performed for our ancestors in those days, at this time, through Your holy priests. Throughout all eight days of Chanukah, these lights are sacred, and we are not permitted to make ordinary use of them, but only to behold them, in order to give thanks and praise to Your great Name for Your miracles, Your wonders, and Your salvations.',
    },
  },
};

export const NUSACH_ORDER: NusachId[] = ['chabad', 'ashkenaz', 'sephardi', 'yemenite'];

export const BLESSINGS: Blessing[] = NUSACH_CONFIGS.chabad.blessings;
export const HANEIROT_HALALU: HaneirotText = NUSACH_CONFIGS.chabad.haneirotHalalu;

export const MAOZ_TZUR = {
  title: 'Maoz Tzur',
  subtitle: 'Complete Traditional Chanukah Hymn — All Six Stanzas',
  stanzas: [
    {
      label: 'Stanza 1 · Dedication of the Altar',
      hebrew:
        'מָעוֹז צוּר יְשׁוּעָתִי לְךָ נָאֶה לְשַׁבֵּחַ, תִּכּוֹן בֵּית תְּפִלָּתִי וְשָׁם תּוֹדָה נְזַבֵּחַ. לְעֵת תָּכִין מַטְבֵּחַ מִצָּר הַמְנַבֵּחַ, אָז אֶגְמוֹר בְּשִׁיר מִזְמוֹר חֲנֻכַּת הַמִּזְבֵּחַ.',
      transliteration:
        'Ma-oz tzur ye-shu-a-ti le-cha na-eh le-sha-bei-ach, ti-kon beit te-fi-la-ti ve-sham to-dah ne-za-bei-ach. Le-eit ta-chin mat-bei-ach mi-tzar ha-me-na-bei-ach, az eg-mor be-shir miz-mor cha-nu-kat ha-miz-bei-ach.',
      english:
        'Mighty Rock of my salvation, to praise You is a delight. Restore my House of Prayer, and there we will bring a thanksgiving offering. When You prepare the downfall of the barking foe, then I shall complete with a song of hymn the dedication of the Altar.',
    },
    {
      label: 'Stanza 2 · Deliverance from Egypt',
      hebrew:
        'רָעוֹת שָׂבְעָה נַפְשִׁי בְּיָגוֹן כֹּחִי כָּלָה, חַיַּי מֵרְרוּ בְקֹשִׁי בְּשִׁעְבּוּד מַלְכוּת עֶגְלָה. וּבְיָדוֹ הַגְּדוֹלָה הוֹצִיא אֶת הַסְּגֻלָּה, חֵיל פַּרְעֹה וְכָל זַרְעוֹ יָרְדוּ כְּאֶבֶן בִּמְצוּלָה.',
      transliteration:
        'Ra-ot sav-ah naf-shi be-ya-gon ko-chi ka-lah, cha-yai me-re-ru ve-ko-shi be-shi-bud mal-chut eg-lah. U-ve-ya-do ha-ge-do-lah ho-tzi et ha-se-gu-lah, cheil Par-oh ve-chol zar-o ya-re-du ke-e-ven bi-me-tzu-lah.',
      english:
        'My soul was sated with troubles, my strength was spent in grief; they embittered my life with hardship in the bondage of Egypt. Yet with His great hand He brought forth His treasured people, while Pharaoh’s host and all his offspring sank like a stone into the deep.',
    },
    {
      label: 'Stanza 3 · Return from Babylon',
      hebrew:
        'דְּבִיר קָדְשׁוֹ הֱבִיאַנִי וְגַם שָׁם לֹא שָׁקַטְתִּי, וּבָא נוֹגֵשׂ וְהִגְלַנִי כִּי זָרִים עָבַדְתִּי. וְיֵין רַעַל מָסַכְתִּי כִּמְעַט שֶׁעָבַרְתִּי, קֵץ בָּבֶל זְרֻבָּבֶל לְקֵץ שִׁבְעִים נוֹשָׁעְתִּי.',
      transliteration:
        'De-vir kod-sho he-vi-a-ni ve-gam sham lo sha-kat-ti, u-va no-geis ve-hig-la-ni ki za-rim a-vad-ti. Ve-yein ra-al ma-sach-ti ki-me-at she-a-var-ti, keitz Ba-vel Ze-ru-ba-vel le-keitz shiv-im no-sha-ti.',
      english:
        'He brought me to His holy sanctuary, yet even there I did not find rest; an oppressor came and exiled me because I had strayed. I drank the cup of bitter poison and nearly perished—then Babylon fell, Zerubbabel rose, and at the end of seventy years I was saved.',
    },
    {
      label: 'Stanza 4 · The Miracle of Purim',
      hebrew:
        'כְּרוֹת קוֹמַת בְּרוֹשׁ בִּקֵּשׁ אֲגָגִי בֶּן הַמְּדָתָא, וְנִהְיָתָה לוֹ לְפַח וּלְמוֹקֵשׁ וְגַאֲוָתוֹ נִשְׁבָּתָה. רֹאשׁ יְמִינִי נִשֵּׂאתָ וְאוֹיֵב שְׁמוֹ מָחִיתָ, רֹב בָּנָיו וְקִנְיָנָיו עַל הָעֵץ תָּלִיתָ.',
      transliteration:
        'Ke-rot ko-mat be-rosh bi-keish A-ga-gi ben Ha-me-da-ta, ve-nih-ya-tah lo le-fach u-le-mo-keish ve-ga-a-va-to nish-ba-tah. Rosh ye-mi-ni ni-sei-ta ve-o-yeiv she-mo ma-chi-ta, rov ba-nav ve-kin-ya-nav al ha-eitz ta-li-ta.',
      english:
        'The Agagite son of Hammedatha sought to fell the lofty cypress Mordechai, yet his plot became his own snare and his pride was silenced. You raised the head of the Benjamite and blotted out the enemy’s name; his many sons and possessions were undone.',
    },
    {
      label: 'Stanza 5 · The Maccabees & the Oil Miracle (Yevanim)',
      hebrew:
        'יְוָנִים נִקְבְּצוּ עָלַי אֲזַי בִּימֵי חַשְׁמַנִּים, וּפָרְצוּ חוֹמוֹת מִגְדָּלַי וְטִמְּאוּ כָּל הַשְּׁמָנִים. וּמִנּוֹתַר קַנְקַנִּים נַעֲשָׂה נֵס לַשּׁוֹשַׁנִּים, בְּנֵי בִינָה יְמֵי שְׁמוֹנָה קָבְעוּ שִׁיר וּרְנָנִים.',
      transliteration:
        'Ye-va-nim nik-be-tzu a-lai a-zai bi-mei Chash-ma-nim, u-far-tzu cho-mot mig-da-lai ve-tim-u kol ha-she-ma-nim. U-mi-no-tar kan-ka-nim na-a-sah nes la-sho-sha-nim, be-nei vi-nah ye-mei she-mo-nah kav-u shir u-re-na-nim.',
      english:
        'Greeks gathered against me then in the days of the Hasmoneans; they breached the walls of my towers and defiled all the oils. From the one remaining flask a miracle was wrought for the roses; people of insight established eight days for song and jubilation.',
    },
    {
      label: 'Stanza 6 · Prayer for Complete Redemption',
      hebrew:
        'חֲשׂוֹף זְרוֹעַ קָדְשֶׁךָ וְקָרֵב קֵץ הַיְשׁוּעָה, נְקֹם נִקְמַת דַּם עֲבָדֶיךָ מֵאֻמָּה הָרְשָׁעָה. כִּי אָרְכָה לָנוּ הַיְשׁוּעָה וְאֵין קֵץ לִימֵי הָרָעָה, דְּחֵה אַדְמוֹן בְּצֵל צַלְמוֹן הָקֵם לָנוּ רוֹעִים שִׁבְעָה.',
      transliteration:
        'Cha-sof ze-ro-a kod-she-cha ve-ka-reiv keitz ha-ye-shu-ah, ne-kom nik-mat dam a-va-de-cha mei-u-mah ha-re-sha-ah. Ki a-re-chah la-nu ha-ye-shu-ah ve-ein keitz li-mei ha-ra-ah, de-chei ad-mon be-tzeil tzal-mon ha-keim la-nu ro-im shiv-ah.',
      english:
        'Reveal Your holy arm and bring near the time of salvation; vindicate Your faithful servants from oppression. For deliverance has tarried long and hardship seems endless—banish the shadow and raise up for us the seven shepherds of peace.',
    },
  ],
};

export const CHABAD_LAWS: ChabadLaw[] = [
  {
    id: 'rambam-shape',
    title: 'The Straight-Branched Rambam Menorah',
    summary: 'Straight diagonal lines rising from the center stem',
    detail:
      'Following the Lubavitcher Rebbe’s research into Maimonides’ (Rambam’s) own hand-drawn illustration of the Temple Menorah, Chabad custom favors a menorah with straight diagonal branches rather than curved semicircles. All eight Chanukah cups stand in a single straight, even row, with the Shamash set distinctly higher.',
  },
  {
    id: 'direction',
    title: 'Place Right-to-Left, Light Left-to-Right',
    summary: 'Add each new candle toward the left; kindle the newest flame first',
    detail:
      'On Night 1, place a single candle on the far right. Each subsequent night, add one more candle immediately to the left of the previous night’s position. When lighting, ignite the Shamash first, recite the blessings, and kindle the newest (leftmost) candle first, moving from left to right.',
  },
  {
    id: 'oil-wax',
    title: 'Olive Oil or Beeswax Candles',
    summary: 'Pure olive oil with cotton wicks is the choicest custom',
    detail:
      'Because the original Chanukah miracle happened with pure olive oil in the Holy Temple, lighting with olive oil and cotton wicks is considered the most beautiful fulfillment of the mitzvah. Beeswax or standard Chanukah candles are also completely valid, provided they burn cleanly for at least 30 minutes after nightfall.',
  },
  {
    id: 'placement',
    title: 'Doorway Opposite the Mezuzah',
    summary: 'Surrounding the home with mitzvot (Chabad minhag)',
    detail:
      'Chabad custom is to light the menorah inside the home at a main doorway, on the left side as you enter—directly opposite the Mezuzah on the right—below ten handbreadths (approx. 32 inches) if possible, or on a small table beside the door. Many also place a menorah near a street-facing window to publicize the miracle (Pirsumei Nisa).',
  },
  {
    id: 'timing',
    title: 'When to Light (Weeknights, Friday & Saturday)',
    summary: 'Right after sunset on weeknights; before Shabbat on Friday',
    detail:
      'On weeknights, Chabad custom is to light right after sunset (shkiah) with enough fuel to burn at least 30 minutes past nightfall. On Friday afternoon, light the Chanukah menorah BEFORE Shabbat candles using extra oil or larger candles so they stay lit past nightfall. On Saturday night, recite Havdalah first and then light the menorah.',
  },
  {
    id: 'watching',
    title: 'Sitting by the Lights & Giving Gelt',
    summary: 'Half an hour of stillness, song, and joyous generosity',
    detail:
      'During the first 30 minutes that the flames burn, Chabad custom is to refrain from work, sit near the menorah, listen to its quiet story, sing niggunim, and give Chanukah Gelt to children—teaching them to set aside a portion for Tzedakah (charity) right away.',
  },
];

export const DAILY_INSIGHTS: DailyInsight[] = [
  {
    day: 1,
    hebrewDate: '25 Kislev',
    title: 'A Little Light Dispels Much Darkness',
    subtitle: 'Why we do not fight shadows with brooms, but with a single flame',
    source: 'Tanya, Chapter 12 · Likkutei Sichot, Vol. 2',
    openingParagraph:
      'On the first night of Chanukah, we kindle a single modest flame against the longest, darkest stretch of winter. At first glance, one tiny wick seems hopelessly outnumbered by the vast darkness of a December evening. Yet the moment the match touches the wick, the entire room transforms without a struggle.',
    bodyParagraphs: [
      'Chassidic philosophy teaches a foundational truth quoted often by the Alter Rebbe in Tanya: "A little bit of light dispels a great deal of darkness." Darkness is not a rival substance that needs to be battled on its own terms; it is merely the absence of light. You cannot push darkness out of a room with a stick, nor argue with it, nor legislate against it. Introduce even a pinpoint of genuine light, and darkness retreats instantly.',
      'This is the first message of the 25th of Kislev. When facing doubt, weariness, or confusion in the world around us, the Chabad approach is never to despair over the size of the shadow. Start with one concrete act of goodness, one warm word, one mitzvah done with care. Light does not negotiate with darkness—it simply shines.',
    ],
    pullQuote:
      'Do not spend your strength fighting the darkness; kindle one clear flame, and the shadows will vanish on their own.',
    pullQuoteAttribution: 'Chassidic Teaching on the First Night of Chanukah',
    dailyActionTitle: 'Kindle One Extra Spark Today',
    dailyActionDescription:
      'Reach out to one friend, neighbor, or family member who might not have a menorah or candles this year, and invite them to light or share a Chanukah moment.',
    figureImage: SITE_IMAGES.heroMenorah,
    figureCaption:
      'Fig. 1 — Straight-branched brass Rambam menorah illuminating a winter window at dusk.',
  },
  {
    day: 2,
    hebrewDate: '26 Kislev',
    title: 'Increasing in Holiness Every Single Day',
    subtitle: 'The debate of Hillel and Shammai and the secret of spiritual growth',
    source: 'Talmud Shabbat 21b · Torat Menachem',
    openingParagraph:
      'Tonight we add a second candle. In the Talmud, the House of Shammai proposed starting with eight flames on the first night and decreasing by one each evening, reflecting the dwindling days ahead. The House of Hillel disagreed: we begin with one and increase nightly, because "in matters of holiness, we always ascend and never descend."',
    bodyParagraphs: [
      'Jewish law follows Hillel, turning the menorah into a living lesson in momentum. Yesterday’s candle was beautiful, complete, and meaningful for yesterday—yet it is not enough for today. A living flame never stands still; it reaches upward continuously.',
      'When we light the second candle first, moving from left to right, we honor what is new. The Rebbe explained that each morning gives us fresh capacity that did not exist yesterday. Even a small step forward—an extra minute of study, a calmer response, a quieter moment of gratitude—honors the law of ascending light.',
    ],
    pullQuote:
      'Yesterday’s light was sufficient for yesterday; today asks for a new flame.',
    pullQuoteAttribution: 'Ma’alin Bakodesh — Ascending in Holiness',
    dailyActionTitle: 'Add One New Habit of Light',
    dailyActionDescription:
      'Choose one small positive habit you did yesterday—like charity, study, or calling a parent—and elevate it slightly today.',
    figureImage: SITE_IMAGES.oliveOil,
    figureCaption:
      'Fig. 2 — Freshly pressed olive oil and glass cups prepared for the second evening’s lighting.',
  },
  {
    day: 3,
    hebrewDate: '27 Kislev',
    title: 'The Pure Olive Oil Sealed Within',
    subtitle: 'Discovering the untouched spark that no pressure can defile',
    source: 'Maamarei Admur HaZaken · Sefer HaSichot',
    openingParagraph:
      'When the Maccabees re-entered the desecrated Holy Temple, they found nearly every vessel compromised. Yet hidden beneath the rubble lay a single small cruse of olive oil, still bearing the unbroken seal of the High Priest—pure, untouched, and waiting to be found.',
    bodyParagraphs: [
      'Chassidus teaches that this hidden cruse is a mirror of the human soul. No matter how noisy, distracting, or bruising everyday life becomes, deep inside every person remains a sealed chamber of pure olive oil—the Pintele Yid, an inner core of faith, dignity, and love that external pressures can never touch or contaminate.',
      'Notice also how olive oil is produced: only when the olive is pressed does its finest, clearest oil emerge. Challenges are never meant to crush us; they reveal the luminous reserve we did not know we carried inside.',
    ],
    pullQuote:
      'Deep within every soul rests a single sealed flask of pure oil, untouched by any storm outside.',
    pullQuoteAttribution: 'Chassidic Discourse on the Miracle of the Oil',
    dailyActionTitle: 'Five Minutes of Quiet Reflection',
    dailyActionDescription:
      'Sit beside your lit menorah tonight without checking your phone for five full minutes. Listen to a Chabad niggun and reconnect with what matters most.',
    figureImage: SITE_IMAGES.oliveOil,
    figureCaption:
      'Fig. 3 — Artisanal earthenware pitcher beside an olive branch, recalling the sealed Temple cruse.',
  },
  {
    day: 4,
    hebrewDate: '28 Kislev',
    title: 'Illuminating the Public Square',
    subtitle: 'Why the Chanukah menorah shines at the doorway facing outward',
    source: 'Shulchan Aruch Orach Chaim 671 · The Rebbe’s Chanukah Campaign',
    openingParagraph:
      'Unlike Shabbat candles, which illuminate the warmth of the inner family table, the Chanukah menorah is uniquely positioned at the threshold—at the doorway or facing the street—specifically when night falls and travelers walk home in the cold.',
    bodyParagraphs: [
      'This simple halachic detail carries a bold worldview. Holiness is not meant to be locked safely behind velvet curtains while the outside world grows dim. The menorah stands at the boundary between home and street, declaring that warmth, dignity, and purpose belong in the public square too.',
      'That is why the Rebbe pioneered public menorahs on city corners, town halls, and campuses worldwide—not as a display of pride, but as an open invitation: wherever a person walks in the winter dark, they should feel welcomed by a steadfast, warm light.',
    ],
    pullQuote:
      'The lamp is placed at the threshold so that the warmth inside the home reaches the passerby in the night.',
    pullQuoteAttribution: 'On the Mitzvah of Pirsumei Nisa (Publicizing the Miracle)',
    dailyActionTitle: 'Bring Warmth Outside Your Circle',
    dailyActionDescription:
      'Do an unexpected act of kindness for someone outside your immediate family—leave a generous tip, share Chanukah treats with a coworker, or thank a local worker.',
    figureImage: SITE_IMAGES.heroMenorah,
    figureCaption:
      'Fig. 4 — Candlelight projected through winter glass onto the twilight street below.',
  },
  {
    day: 5,
    hebrewDate: '29 Kislev',
    title: 'The Fifth Night: Turning the Tide',
    subtitle: 'Crossing the halfway point from minority to majority of light',
    source: 'Likkutei Sichot, Vol. 20 · Custom of Chanukah Gelt',
    openingParagraph:
      'On the fifth night of Chanukah, something subtle and decisive happens on the menorah: for the first time, more than half of the eight branches are burning. Light is no longer a fragile minority—it has become the majority.',
    bodyParagraphs: [
      'In Chabad tradition, the fifth night holds special prominence for giving Chanukah Gelt (money gifts) to children—even more generously than on other nights. Why? Because the fifth night never falls on Shabbat, allowing parents and grandparents to place real coins in a child’s hand right beside the glowing menorah.',
      'Giving Chanukah Gelt is far more than a sweet treat. It empowers children to become givers themselves. When a child drops a coin from their own Chanukah Gelt into a Tzedakah box, they discover early that true wealth is measured by how much light we can share.',
    ],
    pullQuote:
      'On the fifth night, light crosses the threshold into majority—and generosity turns children into builders of a brighter world.',
    pullQuoteAttribution: 'Chabad Custom of the Fifth Night & Chanukah Gelt',
    dailyActionTitle: 'Give Chanukah Gelt & Tzedakah',
    dailyActionDescription:
      'Give Chanukah coins or a small gift to a child (or donate to a children’s charity) and place extra coins into your Tzedakah box before sunset.',
    figureImage: SITE_IMAGES.chanukahFeast,
    figureCaption:
      'Fig. 5 — Family Chanukah table with golden latkes, sufganiyot, and wooden dreidels.',
  },
  {
    day: 6,
    hebrewDate: '30 Kislev · Rosh Chodesh Tevet',
    title: 'Rosh Chodesh: The Courage to Begin Again',
    subtitle: 'When the new moon meets the sixth light of Chanukah',
    source: 'Rosh Chodesh Tevet · Chabad Calendar Reflections',
    openingParagraph:
      'The sixth day of Chanukah always coincides with Rosh Chodesh—the renewal of the lunar month of Tevet. Just when the moon seems to vanish completely from the night sky, a razor-thin silver crescent reappears and begins growing toward fullness.',
    bodyParagraphs: [
      'Our ancestors compared the Jewish people to the moon rather than the sun. The sun shines with unchanging predictability, but the moon knows waning, eclipse, and quiet renewal. Its beauty lies in its unbreakable promise to begin again.',
      'Pairing Rosh Chodesh with six burning Chanukah flames reminds us that renewal is always within reach. Even if past resolutions faded or momentum slowed, the calendar itself invites us to reset with joy, recite Hallel in full, and step into the new month with fresh clarity.',
    ],
    pullQuote:
      'Like the new moon of Tevet, renewal begins precisely in the moment you choose to start again.',
    pullQuoteAttribution: 'Reflection for Rosh Chodesh Tevet during Chanukah',
    dailyActionTitle: 'Sing a Joyful Niggun Together',
    dailyActionDescription:
      'Gather family or friends, play a lively Chabad niggun from the music player below, and celebrate the joy of a fresh new month.',
    figureImage: SITE_IMAGES.chabadMusic,
    figureCaption:
      'Fig. 6 — Violin, clarinet, and aged niggun manuscripts lit by a single beeswax taper.',
  },
  {
    day: 7,
    hebrewDate: '1 Tevet',
    title: 'Standing Straight Like the Rambam Menorah',
    subtitle: 'Clarity, integrity, and why diagonal lines matter',
    source: 'Rambam, Commentary on Exodus 25 · Likkutei Sichot, Vol. 21',
    openingParagraph:
      'Seven flames now illuminate the menorah—matching the seven branches of the golden Menorah that stood inside the Holy Temple in Jerusalem. In his own manuscript commentary, Maimonides (the Rambam) drew the Menorah with crisp, straight diagonal branches extending cleanly upward from the central shaft.',
    bodyParagraphs: [
      'The Lubavitcher Rebbe highlighted the deep spiritual symbolism of those straight lines. Curves bend and waver; straight diagonal lines rise directly from the base toward heaven without hesitation. Even though the seven branches represent seven distinct human temperaments—kindness, discipline, harmony, endurance, humility, connection, and leadership—every single branch aims upward toward the same even height of light.',
      'True unity does not erase our differences. Each branch keeps its own angle and identity, yet all of them draw nourishment from one central stem and shine together at the exact same level.',
    ],
    pullQuote:
      'Distinct branches, one central stem, rising in straight lines to illuminate the same horizon.',
    pullQuoteAttribution: 'Lesson of the Straight-Branched Rambam Menorah',
    dailyActionTitle: 'Learn One Law or Story with a Child',
    dailyActionDescription:
      'Print the Rambam Menorah coloring sheet below and explain why its branches are straight diagonal lines rising equally toward the light.',
    figureImage: SITE_IMAGES.heroMenorah,
    figureCaption:
      'Fig. 7 — Straight diagonal branches of the Rambam Menorah reflecting unity in diversity.',
  },
  {
    day: 8,
    hebrewDate: '2 Tevet · Zot Chanukah',
    title: 'Zot Chanukah: Stepping Beyond Nature',
    subtitle: 'The eighth flame and carrying Chanukah’s warmth into the entire year',
    source: 'Likkutei Torah · Zot Chanukah Teachings',
    openingParagraph:
      'On the eighth night, every single cup on the menorah is ablaze. In Jewish mysticism, the number seven represents the complete cycle of the natural world—seven days of creation, seven notes in a musical scale. The number eight transcends nature altogether.',
    bodyParagraphs: [
      'The eighth day is called "Zot Chanukah"—"This is the Dedication"—named after the Torah reading describing the grand completion of the Tabernacle’s altar. Yet the word "Chanukah" shares its root with "Chinuch," meaning education and inauguration. The eighth night is not the end of the holiday; it is the launchpad.',
      'As all eight flames dance side by side tonight, we gather their warmth to carry into the ordinary winter weeks ahead. When the candles finish burning, their light lives on in every home we welcome, every child we inspire, and every corner of the world we brighten.',
    ],
    pullQuote:
      'Eight flames do not mark an ending—they inaugurate a year lived beyond our old limits.',
    pullQuoteAttribution: 'Teaching for Zot Chanukah, the Eighth Day',
    dailyActionTitle: 'Write One Light Intention for the Winter',
    dailyActionDescription:
      'Before the eighth night’s flames fade, choose one warm tradition from this Chanukah—weekly Shabbat candles, a daily Tzedakah coin, or learning—to carry forward all year.',
    figureImage: SITE_IMAGES.chanukahFeast,
    figureCaption:
      'Fig. 8 — All lights blazing beside the final evening’s Chanukah celebration.',
  },
];
