export type SiteLangId = 'en' | 'he' | 'fr' | 'es' | 'ru';

export interface SiteLangMeta {
  id: SiteLangId;
  shortCode: string;
  nativeName: string;
  englishName: string;
  dir: 'ltr' | 'rtl';
}

export const SITE_LANGUAGES: Record<SiteLangId, SiteLangMeta> = {
  en: {
    id: 'en',
    shortCode: 'EN',
    nativeName: 'English',
    englishName: 'English',
    dir: 'ltr',
  },
  he: {
    id: 'he',
    shortCode: 'עב',
    nativeName: 'עברית',
    englishName: 'Hebrew',
    dir: 'rtl',
  },
  fr: {
    id: 'fr',
    shortCode: 'FR',
    nativeName: 'Français',
    englishName: 'French',
    dir: 'ltr',
  },
  es: {
    id: 'es',
    shortCode: 'ES',
    nativeName: 'Español',
    englishName: 'Spanish',
    dir: 'ltr',
  },
  ru: {
    id: 'ru',
    shortCode: 'RU',
    nativeName: 'Русский',
    englishName: 'Russian',
    dir: 'ltr',
  },
};

export const SITE_LANG_ORDER: SiteLangId[] = ['en', 'he', 'fr', 'es', 'ru'];

export interface SiteTranslations {
  brandName: string;
  nav: {
    candleGuide: string;
    chabadMusic: string;
    dailyLight: string;
    kidsColoring: string;
    contact: string;
    lightTonight: string;
    mobileMenorah: string;
    mobileMusic: string;
    mobileLight: string;
    mobileColor: string;
    mobileContact: string;
  };
  hero: {
    kicker: string;
    headline: string;
    description: string;
    openGuide: string;
    listenMusic: string;
    fontsLabel: string;
    changeFonts: string;
    figureCaption: string;
    cards: Array<{ num: string; title: string; desc: string; href: string }>;
  };
  menorah: {
    kickerPrefix: string;
    heading: string;
    description: string;
    selectNusach: string;
    selectNight: string;
    nightOf8: (n: number) => string;
    candlesLit: (lit: number, total: number) => string;
    hideNumbers: string;
    showNumbers: string;
    step1Prompt: string;
    clickNextPrompt: (slot: number, orderNum: number) => string;
    allLitMessage: (night: number) => string;
    lightShamash: string;
    lightCandleOf: (next: number, total: number) => string;
    lightAll: string;
    resetNight: string;
    playHaneirot: string;
    playMaoz: string;
    placementLabel: string;
    placementText: string;
    lightingLabel: string;
    lightingText: string;
    tabSteps: string;
    tabStepsMobile: string;
    tabBlessings: string;
    tabBlessingsMobile: string;
    tabLaws: string;
    tabLawsMobile: string;
    checklistLabel: (n: number) => string;
    blessingsTonight: (count: number) => string;
    viewAllBlessings: string;
    firstTimeCheckbox: string;
    siddurKicker: string;
    siddurHeading: string;
    siddurDesc: string;
    downloadBlessingCard: string;
    fontBarTitle: string;
    fontBarHoverHint: string;
    tryCustomStudio: string;
    hebrewScript: string;
    siteEnglish: string;
    livePreview: string;
    activeTypography: string;
    displayAll: string;
    displayHebrew: string;
    displayEnglish: string;
  };
  cardStudio: {
    kicker: string;
    heading: string;
    description: string;
    mobileCustomize: string;
    mobilePreview: string;
    cardFormat: string;
    doubleSided: string;
    singleSided: string;
    nusachLabel: string;
    fontsLabel: string;
    hoverToPreview: string;
    livePreviewing: string;
    cardStyle: string;
    languagesIncluded: string;
    pickItems: string;
    dedicationLabel: string;
    dedicationPlaceholder: string;
    downloadBothPng: string;
    downloadSinglePng: string;
    printDouble: string;
    printSingle: string;
    saveHtml: string;
    copyText: string;
    copied: string;
  };
  music: {
    kicker: string;
    heading: string;
    description: string;
    tabYoutube: string;
    tabYoutubeMobile: string;
    tabSoundcloud: string;
    tabSoundcloudMobile: string;
    tabInstrumental: string;
    tabInstrumentalMobile: string;
    playlistTitle: string;
    filterAll: string;
    filterYeshivish: string;
    filterChabad: string;
    filterUpmix: string;
    previous: string;
    nextTrack: string;
    openYoutube: string;
    switchOffline: string;
    shortcutsLabel: string;
    shortcutPlayPause: string;
    shortcutSkip: string;
    shortcutSeek: string;
    shortcutMute: string;
    shortcutVolume: string;
    spaceKey: string;
  };
  daily: {
    kicker: string;
    heading: string;
    description: string;
    actionsCompleted: string;
    of8: string;
    dayLabel: (d: number) => string;
    dayOf8: (d: number) => string;
    dayActionKicker: (d: number) => string;
    markComplete: string;
    completed: string;
    dayTitles: Record<number, string>;
  };
  coloring: {
    kicker: string;
    heading: string;
    description: string;
    printBlank: string;
    printAll: (count: number) => string;
    blankPng: string;
    coloringTool: string;
    tapFill: string;
    crayon: string;
    eraser: string;
    undo: string;
    clear: string;
    tapFillHint: string;
  };
  contact: {
    kicker: string;
    heading: string;
    description: string;
    directEmail: string;
    copy: string;
    copied: string;
    emailHelper: string;
    selfHostLabel: string;
    downloadZip: string;
    preparingZip: string;
    selfHostHelper: string;
    yourName: string;
    yourEmail: string;
    topic: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendsDirectly: string;
    sendFeedback: string;
    validationError: string;
    readyToSend: string;
    openEmailApp: string;
    copyMessage: string;
    messageCopied: string;
    sendAnother: string;
  };
  fontStudio: {
    title: string;
    subtitle: string;
    livePreviewing: string;
    liveActive: string;
    siteTypography: string;
    headingsAndBody: string;
    hebrewScript: string;
    siddurSongsCards: string;
    readingSize: string;
    resetDefaults: string;
    applyClose: string;
    floatingLabel: string;
    siteFontsLink: string;
  };
  footer: {
    greeting: string;
    downloadApp: string;
  };
}

export const TRANSLATIONS: Record<SiteLangId, SiteTranslations> = {
  en: {
    brandName: 'Ohr Chanukah',
    nav: {
      candleGuide: 'Candle Guide',
      chabadMusic: 'Chabad Music',
      dailyLight: 'Daily Light',
      kidsColoring: 'Kids Coloring',
      contact: 'Contact',
      lightTonight: 'Light Tonight',
      mobileMenorah: 'Menorah',
      mobileMusic: 'Music',
      mobileLight: 'Light',
      mobileColor: 'Color',
      mobileContact: 'Contact',
    },
    hero: {
      kicker: '25 Kislev – 2 Tevet · Festival of Lights · Chabad Tradition',
      headline: 'Add a Little Light, Dispel Much Darkness',
      description:
        'A warm family companion for the eight nights of Chanukah. Follow an interactive straight-branched Rambam Menorah guide, play classic Chabad niggunim, read daily Chassidic reflections, and print coloring worksheets for children.',
      openGuide: 'Open Lighting Guide',
      listenMusic: 'Listen to Chanukah Music',
      fontsLabel: 'Fonts:',
      changeFonts: 'Change & Live Preview Fonts',
      figureCaption:
        'Inspired by the straight-branched golden Menorah illustrated by Maimonides (the Rambam).',
      cards: [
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
      ],
    },
    menorah: {
      kickerPrefix: 'Interactive Rambam Menorah',
      heading: 'Interactive Candle Lighting Guide',
      description:
        'Choose your Nusach (Chabad, Ashkenaz, Sephardi, or Yemenite) and night of Chanukah, ignite the raised center Shamash, recite the blessings, and kindle each candle from left to right.',
      selectNusach: 'Select Nusach (Tradition)',
      selectNight: 'Select Chanukah Night',
      nightOf8: (n) => `Night ${n} of 8`,
      candlesLit: (lit, total) => `${lit}/${total} ${total === 1 ? 'candle' : 'candles'} lit`,
      hideNumbers: 'Hide Numbers',
      showNumbers: 'Show Numbers',
      step1Prompt:
        'Step 1: Click the raised center Shamash candle (or press “Light Shamash”) to begin.',
      clickNextPrompt: (slot, orderNum) =>
        `Click Candle #${slot} (labeled ${orderNum}) — moving from left to right.`,
      allLitMessage: (night) =>
        `Chanukah Sameach! All ${night} ${night === 1 ? 'light is' : 'lights are'} kindled. Sing Haneirot Halalu and Maoz Tzur together.`,
      lightShamash: 'Light Shamash',
      lightCandleOf: (next, total) => `Light Candle ${next} of ${total}`,
      lightAll: 'Light All',
      resetNight: 'Reset Night',
      playHaneirot: 'Play Haneirot Halalu',
      playMaoz: 'Play Maoz Tzur',
      placementLabel: 'Placement:',
      placementText: 'Add candles right to left',
      lightingLabel: 'Lighting:',
      lightingText: 'Kindle newest (leftmost) first, moving right',
      tabSteps: 'Lighting Steps',
      tabStepsMobile: 'Steps',
      tabBlessings: 'Blessings & Songs',
      tabBlessingsMobile: 'Blessings',
      tabLaws: 'Customs & Laws',
      tabLawsMobile: 'Customs',
      checklistLabel: (n) => `Night ${n} Checklist`,
      blessingsTonight: (count) => `${count} Blessings Tonight`,
      viewAllBlessings: 'View all blessings',
      firstTimeCheckbox:
        'This is my first time lighting Chanukah candles this year (include Shehecheyanu)',
      siddurKicker: 'Complete Chanukah Siddur',
      siddurHeading: 'Blessings, Haneirot Halalu & Maoz Tzur',
      siddurDesc:
        'Switch between Chabad, Ashkenaz, Sephardi, and Yemenite traditions with full Hebrew vowels, transliteration, and English.',
      downloadBlessingCard: 'Download Blessing Card',
      fontBarTitle: 'Live Font Preview & Switcher',
      fontBarHoverHint: 'Hover any font for instant live preview across the entire site & card',
      tryCustomStudio: 'Try Custom Text Studio',
      hebrewScript: 'Hebrew Script',
      siteEnglish: 'Site Typography',
      livePreview: 'Live Preview',
      activeTypography: 'Active Typography',
      displayAll: 'Hebrew + English',
      displayHebrew: 'Hebrew Only',
      displayEnglish: 'English Only',
    },
    cardStudio: {
      kicker: 'Printable & Shareable Chanukah Guide Card',
      heading: 'Generate & Download Your Blessing Card',
      description:
        'Design a single-sided or double-sided Chanukah card. Choose your Nusach, pick from six Hebrew typefaces and five site typography pairings, select which blessings and songs to include, and export print-ready PNGs or duplex PDF sheets.',
      mobileCustomize: '1. Customize Card',
      mobilePreview: '2. Live Preview & Save',
      cardFormat: 'Card Format',
      doubleSided: 'Double-Sided',
      singleSided: 'Single-Sided',
      nusachLabel: 'Nusach (Tradition)',
      fontsLabel: 'Fonts (Site & Card)',
      hoverToPreview: 'Hover to preview',
      livePreviewing: 'Live previewing',
      cardStyle: 'Card Style',
      languagesIncluded: 'Languages Included',
      pickItems: 'Pick What to Add to Card',
      dedicationLabel: 'Family or Community Dedication (Optional)',
      dedicationPlaceholder: 'e.g., With warm wishes from the Cohen Family',
      downloadBothPng: 'Download Front & Back PNGs',
      downloadSinglePng: 'Download Blessing Card (PNG)',
      printDouble: 'Print Double-Sided / Save 2-Page PDF',
      printSingle: 'Print Card / Save as PDF',
      saveHtml: 'Save HTML',
      copyText: 'Copy Text',
      copied: 'Copied',
    },
    music: {
      kicker: 'Chabad · Yeshivish Classics · Chanukah Upmix · SoundCloud',
      heading: 'Chabad, Yeshivish & Chanukah Music',
      description:
        'Stream the Chanukah Upmix, beloved Yeshivish songs, authentic Chabad niggunim, SoundCloud sets, and 5+ minute offline instrumental suites.',
      tabYoutube: 'YouTube Upmix',
      tabYoutubeMobile: 'YouTube',
      tabSoundcloud: 'SoundCloud Set',
      tabSoundcloudMobile: 'SoundCloud',
      tabInstrumental: '5+ Min Instrumentals',
      tabInstrumentalMobile: '5+ Min',
      playlistTitle: 'Yeshivish, Chabad & Upmix Playlist',
      filterAll: 'All',
      filterYeshivish: 'Yeshivish',
      filterChabad: 'Chabad',
      filterUpmix: 'Upmix',
      previous: 'Previous',
      nextTrack: 'Next Track',
      openYoutube: 'Open on YouTube',
      switchOffline: 'Switch to offline 5+ min instrumentals',
      shortcutsLabel: 'Keyboard',
      shortcutPlayPause: 'Play / Pause',
      shortcutSkip: 'Prev / Next',
      shortcutSeek: 'Seek ±10s',
      shortcutMute: 'Mute',
      shortcutVolume: 'Volume',
      spaceKey: 'Space',
    },
    daily: {
      kicker: '25 Kislev – 2 Tevet · Daily Chassidic Reflections',
      heading: 'Eight Days of Daily Light',
      description:
        'Each evening of Chanukah brings its own spiritual theme from Chabad Chassidus, paired with one practical act of light to brighten your home and community.',
      actionsCompleted: 'Daily Actions Completed:',
      of8: 'of 8',
      dayLabel: (d) => `Day ${d}`,
      dayOf8: (d) => `Day ${d} of 8`,
      dayActionKicker: (d) => `Day ${d} Action · Bring Light Into Practice`,
      markComplete: 'Mark Action Complete',
      completed: 'Action Completed',
      dayTitles: {
        1: 'A Little Light Dispels Much Darkness',
        2: 'Increasing in Holiness Every Single Day',
        3: 'The Pure Olive Oil Sealed Within',
        4: 'Illuminating the Public Square',
        5: 'The Fifth Night: Turning the Tide',
        6: 'Rosh Chodesh: The Courage to Begin Again',
        7: 'The Seventh Light: Beauty in the Everyday',
        8: 'Zot Chanukah: Beyond All Boundaries',
      },
    },
    coloring: {
      kicker: 'Kids Activity Studio · Printable Worksheets',
      heading: 'Chanukah Coloring Book Worksheets',
      description:
        'Color right on screen with tap-to-fill or freehand crayons, or print crisp black-and-white worksheets featuring the straight-branched Rambam Menorah, Holy Temple, dreidel, and Chanukah treats.',
      printBlank: 'Print Blank Worksheet',
      printAll: (count) => `Print All ${count}`,
      blankPng: 'Blank PNG',
      coloringTool: 'Coloring Tool',
      tapFill: 'Tap Fill',
      crayon: 'Crayon',
      eraser: 'Eraser',
      undo: 'Undo',
      clear: 'Clear',
      tapFillHint: 'Tap any shape inside the drawing to fill it cleanly.',
    },
    contact: {
      kicker: 'Contact & Feedback',
      heading: 'Share Feedback or Request a Song',
      description:
        'Have a favorite Chabad niggun you would like added, a coloring worksheet idea for your Hebrew school class, or a question about lighting the Menorah? Write to us directly.',
      directEmail: 'Direct Email Address',
      copy: 'Copy',
      copied: 'Copied',
      emailHelper:
        'Submitting the form opens your email app pre-addressed to ishapacha770@gmail.com, or you can copy your formatted note in one click.',
      selfHostLabel: 'Download & Self-Host (Vercel-Ready)',
      downloadZip: 'Download App as ZIP',
      preparingZip: 'Preparing ZIP...',
      selfHostHelper:
        'Exports the complete source code, artwork, and vercel.json ready to upload to GitHub or deploy directly on Vercel.',
      yourName: 'Your Name',
      yourEmail: 'Your Email (Optional)',
      topic: 'Topic',
      messageLabel: 'Message or Feedback',
      messagePlaceholder: 'Share your feedback, song suggestion, or coloring page request...',
      sendsDirectly: 'Sends directly to ishapacha770@gmail.com',
      sendFeedback: 'Send Feedback',
      validationError: 'Please enter your name and message before sending.',
      readyToSend: 'Ready to Send',
      openEmailApp: 'Open in Email App',
      copyMessage: 'Copy Message',
      messageCopied: 'Message Copied',
      sendAnother: 'Send Another Note',
    },
    fontStudio: {
      title: 'Site & Hebrew Typography',
      subtitle: 'Hover or tap any font for instant live site preview',
      livePreviewing: 'Live Previewing',
      liveActive: 'Live Active Specimen',
      siteTypography: 'Site & Card Typography',
      headingsAndBody: 'Headings + Body',
      hebrewScript: 'Hebrew Script',
      siddurSongsCards: 'Siddur, Songs & Cards',
      readingSize: 'Reading Text Size',
      resetDefaults: 'Reset Defaults',
      applyClose: 'Apply & Close',
      floatingLabel: 'Fonts',
      siteFontsLink: 'Site Fonts',
    },
    footer: {
      greeting: 'Wishing you and your family a bright and joyous Chanukah',
      downloadApp: 'Download App (.zip)',
    },
  },

  he: {
    brandName: 'אור חנוכה',
    nav: {
      candleGuide: 'הדלקת נרות',
      chabadMusic: 'מוזיקת חב״ד',
      dailyLight: 'אור יומי',
      kidsColoring: 'דפי צביעה',
      contact: 'צור קשר',
      lightTonight: 'הדליקו הערב',
      mobileMenorah: 'מנורה',
      mobileMusic: 'מוזיקה',
      mobileLight: 'אור יומי',
      mobileColor: 'צביעה',
      mobileContact: 'קשר',
    },
    hero: {
      kicker: 'כ״ה כסלו – ב׳ טבת · חג האורים · מסורת חב״ד',
      headline: 'מעט מן האור דוחה הרבה מן החושך',
      description:
        'מדריך משפחתי מאיר לשמונת ימי החנוכה. עקבו אחר מנורת הרמב״ם האינטראקטיבית, האזינו לניגוני חב״ד ושירי חנוכה, קראו תובנות חסידיות יומיות והדפיסו דפי צביעה לילדים.',
      openGuide: 'למדריך הדלקת הנרות',
      listenMusic: 'להאזנה לשירי חנוכה',
      fontsLabel: 'גופנים:',
      changeFonts: 'שינוי ותצוגה חיה של גופנים',
      figureCaption: 'בהשראת מנורת הזהב בעלת הקנים הישרים כפי שצייר הרמב״ם.',
      cards: [
        {
          num: '01',
          title: 'מדריך מנורת הרמב״ם',
          desc: 'הדלקה שלב-אחר-שלב לכל 8 הלילות עם ברכות מנוקדות ומנהגי חב״ד ועדות ישראל.',
          href: '#candle-guide',
        },
        {
          num: '02',
          title: 'ניגוני חב״ד ואפמיקס',
          desc: 'מיקס חנוכה מיוטיוב, אוצר הניגונים של Chabad.org ויצירות אינסטרומנטליות ארוכות.',
          href: '#chabad-music',
        },
        {
          num: '03',
          title: 'שמונה ימים של אור',
          desc: 'התבוננות חסידית יומית מכ״ה כסלו ועד זאת חנוכה יחד עם מעשה טוב יומי.',
          href: '#daily-inspiration',
        },
        {
          num: '04',
          title: 'דפי צביעה לילדים',
          desc: 'דפי עבודה אינטראקטיביים ולהדפסה של מנורת הרמב״ם, סביבון וכד השמן.',
          href: '#kids-coloring',
        },
      ],
    },
    menorah: {
      kickerPrefix: 'מנורת הרמב״ם האינטראקטיבית',
      heading: 'מדריך אינטראקטיבי להדלקת נרות',
      description:
        'בחרו את הנוסח שלכם (חב״ד, אשכנז, ספרדי או תימני) ואת ליל החנוכה, הדליקו את השמש המוגבה, ברכו והדליקו את הנרות משמאל לימין.',
      selectNusach: 'בחרו נוסח (מסורת)',
      selectNight: 'בחרו לילה בחנוכה',
      nightOf8: (n) => `לילה ${n} מתוך 8`,
      candlesLit: (lit, total) => `${lit}/${total} נרות דולקים`,
      hideNumbers: 'הסתר מספרים',
      showNumbers: 'הצג מספרים',
      step1Prompt: 'שלב 1: לחצו על השמש במרכז (או על "הדלק שמש") כדי להתחיל.',
      clickNextPrompt: (slot, orderNum) =>
        `לחצו על נר #${slot} (מספר ${orderNum}) — מדליקים משמאל לימין.`,
      allLitMessage: (night) =>
        `חנוכה שמח! כל ${night} הנרות דולקים. אמרו "הנרות הללו" ושיר "מעוז צור" יחד.`,
      lightShamash: 'הדלק שמש',
      lightCandleOf: (next, total) => `הדלק נר ${next} מתוך ${total}`,
      lightAll: 'הדלק הכל',
      resetNight: 'אפס לילה',
      playHaneirot: 'נגן הנרות הללו',
      playMaoz: 'נגן מעוז צור',
      placementLabel: 'הנחה:',
      placementText: 'מניחים נרות מימין לשמאל',
      lightingLabel: 'הדלקה:',
      lightingText: 'מדליקים את החדש (שמאלי) תחילה, משמאל לימין',
      tabSteps: 'שלבי ההדלקה',
      tabStepsMobile: 'שלבים',
      tabBlessings: 'ברכות ושירים',
      tabBlessingsMobile: 'ברכות',
      tabLaws: 'הלכות ומנהגים',
      tabLawsMobile: 'מנהגים',
      checklistLabel: (n) => `סדר לילה ${n}`,
      blessingsTonight: (count) => `${count} ברכות הערב`,
      viewAllBlessings: 'לכל הברכות',
      firstTimeCheckbox: 'זו הפעם הראשונה שאני מדליק נרות חנוכה השנה (כולל שהחיינו)',
      siddurKicker: 'סידור חנוכה מלא',
      siddurHeading: 'ברכות ההדלקה, הנרות הללו ומעוז צור',
      siddurDesc:
        'עברו בין נוסח חב״ד, אשכנז, ספרדי ותימני עם ניקוד מלא, תעתיק ותרגום.',
      downloadBlessingCard: 'הורד כרטיס ברכות',
      fontBarTitle: 'תצוגה חיה והחלפת גופנים',
      fontBarHoverHint: 'עברו עם העכבר על כל גופן לתצוגה חיה מיידית באתר ובכרטיס',
      tryCustomStudio: 'סטודיו טקסט מותאם',
      hebrewScript: 'גופן עברי',
      siteEnglish: 'גופן אתר',
      livePreview: 'תצוגה חיה',
      activeTypography: 'גופן פעיל',
      displayAll: 'עברית + אנגלית',
      displayHebrew: 'עברית בלבד',
      displayEnglish: 'אנגלית בלבד',
    },
    cardStudio: {
      kicker: 'כרטיס ברכות חנוכה להדפסה ולשיתוף',
      heading: 'עצבו והורידו כרטיס ברכות חנוכה',
      description:
        'עצבו כרטיס חד-צדדי או דו-צדדי, בחרו נוסח וגופן עברי, סמנו אילו ברכות ושירים לכלול, והורידו קובץ PNG או PDF מוכן להדפסה.',
      mobileCustomize: '1. עיצוב כרטיס',
      mobilePreview: '2. תצוגה והורדה',
      cardFormat: 'מבנה הכרטיס',
      doubleSided: 'דו-צדדי',
      singleSided: 'חד-צדדי',
      nusachLabel: 'נוסח (מסורת)',
      fontsLabel: 'גופנים (אתר וכרטיס)',
      hoverToPreview: 'רחפו לתצוגה חיה',
      livePreviewing: 'תצוגה חיה פעילה',
      cardStyle: 'סגנון כרטיס',
      languagesIncluded: 'שפות בכרטיס',
      pickItems: 'בחרו מה להוסיף לכרטיס',
      dedicationLabel: 'הקדשה משפחתית או קהילתית (אופציונלי)',
      dedicationPlaceholder: 'לדוגמה: חנוכה שמח ממשפחת כהן',
      downloadBothPng: 'הורד צד קדמי ואחורי (PNG)',
      downloadSinglePng: 'הורד כרטיס ברכות (PNG)',
      printDouble: 'הדפס דו-צדדי / שמור PDF',
      printSingle: 'הדפס כרטיס / שמור PDF',
      saveHtml: 'שמור HTML',
      copyText: 'העתק טקסט',
      copied: 'הועתק',
    },
    music: {
      kicker: 'חב״ד · קלאסיקות ישיבתיות · חנוכה אפמיקס · SoundCloud',
      heading: 'ניגוני חב״ד, מוזיקה ישיבתית ושירי חנוכה',
      description:
        'האזינו לחנוכה אפמיקס, מיטב שירי החנוכה הישיבתיים והחסידיים, ניגוני חב״ד אותנטיים, סטים מ-SoundCloud ומנגינות אינסטרומנטליות ארוכות.',
      tabYoutube: 'יוטיוב אפמיקס',
      tabYoutubeMobile: 'יוטיוב',
      tabSoundcloud: 'סט SoundCloud',
      tabSoundcloudMobile: 'SoundCloud',
      tabInstrumental: 'מנגינות 5+ דקות',
      tabInstrumentalMobile: '5+ דק׳',
      playlistTitle: 'פלייליסט ישיבתי, חב״ד ואפמיקס',
      filterAll: 'הכל',
      filterYeshivish: 'ישיבתי',
      filterChabad: 'חב״ד',
      filterUpmix: 'אפמיקס',
      previous: 'הקודם',
      nextTrack: 'הבא',
      openYoutube: 'פתח ביוטיוב',
      switchOffline: 'עבור למנגינות אינסטרומנטליות (5+ דקות)',
      shortcutsLabel: 'מקלדת',
      shortcutPlayPause: 'נגן / השהה',
      shortcutSkip: 'הקודם / הבא',
      shortcutSeek: 'קפיצה ±10 שנ׳',
      shortcutMute: 'השתקה',
      shortcutVolume: 'עוצמה',
      spaceKey: 'רווח',
    },
    daily: {
      kicker: 'כ״ה כסלו – ב׳ טבת · הארות חסידיות יומיות',
      heading: 'שמונה ימים של אור יומי',
      description:
        'בכל ערב מימי החנוכה מתגלה מסר חסידי ייחודי מתורת חב״ד, יחד עם מעשה טוב מעשי להאיר את הבית והסביבה.',
      actionsCompleted: 'מעשי אור שהושלמו:',
      of8: 'מתוך 8',
      dayLabel: (d) => `יום ${d}`,
      dayOf8: (d) => `יום ${d} מתוך 8`,
      dayActionKicker: (d) => `מעשה ליום ${d} · להביא אור למעשה`,
      markComplete: 'סמן כבוצע',
      completed: 'הושלם בהצלחה',
      dayTitles: {
        1: 'מעט מן האור דוחה הרבה מן החושך',
        2: 'מעלין בקודש בכל יום ויום',
        3: 'פך השמן הטהור החתום בלב',
        4: 'להאיר את רשות הרבים',
        5: 'לילה חמישי: האור הופך לרוב',
        6: 'ראש חודש טבת: האומץ להתחדש',
        7: 'הנר השביעי: יופי בתוך השגרה',
        8: 'זאת חנוכה: מעל ומעבר לגבולות',
      },
    },
    coloring: {
      kicker: 'סטודיו יצירה לילדים · דפי עבודה להדפסה',
      heading: 'חוברת דפי צביעה לחנוכה',
      description:
        'צבעו ישירות על המסך בלחיצה או בעיפרון, או הדפיסו דפי צביעה חדים בשחור-לבן של מנורת הרמב״ם, בית המקדש, סביבון וסופגניות.',
      printBlank: 'הדפס דף ריק',
      printAll: (count) => `הדפס את כל ${count} הדפים`,
      blankPng: 'הורד PNG ריק',
      coloringTool: 'כלי צביעה',
      tapFill: 'מילוי בלחיצה',
      crayon: 'צבע',
      eraser: 'מחק',
      undo: 'בטל',
      clear: 'נקה',
      tapFillHint: 'הקישו על כל צורה בציור כדי למלא אותה בצבע.',
    },
    contact: {
      kicker: 'צור קשר ומשוב',
      heading: 'שלחו משוב או בקשו שיר',
      description:
        'יש לכם ניגון חב״ד אהוב שתרצו שנוסיף, רעיון לדף צביעה או שאלה על הדלקת הנרות? כתבו לנו ישירות.',
      directEmail: 'כתובת אימייל ישירה',
      copy: 'העתק',
      copied: 'הועתק',
      emailHelper:
        'שליחת הטופס תפתח את אפליקציית המייל שלכם ממוענת אל ishapacha770@gmail.com, או שתוכלו להעתיק את ההודעה בלחיצה.',
      selfHostLabel: 'הורדה ואירוח עצמי (מוכן ל-Vercel)',
      downloadZip: 'הורד אפליקציה כ-ZIP',
      preparingZip: 'מכין קובץ ZIP...',
      selfHostHelper:
        'מייצא את קוד המקור המלא, האיורים וקובץ vercel.json מוכנים להעלאה ל-GitHub או ל-Vercel.',
      yourName: 'שמכם',
      yourEmail: 'אימייל (אופציונלי)',
      topic: 'נושא',
      messageLabel: 'הודעה או משוב',
      messagePlaceholder: 'שתפו משוב, הצעה לשיר או בקשה לדף צביעה...',
      sendsDirectly: 'נשלח ישירות אל ishapacha770@gmail.com',
      sendFeedback: 'שלח משוב',
      validationError: 'אנא הזינו שם והודעה לפני השליחה.',
      readyToSend: 'מוכן לשליחה',
      openEmailApp: 'פתח באפליקציית מייל',
      copyMessage: 'העתק הודעה',
      messageCopied: 'ההודעה הועתקה',
      sendAnother: 'שלח הודעה נוספת',
    },
    fontStudio: {
      title: 'גופני האתר והעברית',
      subtitle: 'עברו על כל גופן לתצוגה חיה מיידית באתר',
      livePreviewing: 'תצוגה חיה',
      liveActive: 'תצוגת גופן פעילה',
      siteTypography: 'טיפוגרפיית אתר וכרטיס',
      headingsAndBody: 'כותרות + טקסט',
      hebrewScript: 'גופן עברי',
      siddurSongsCards: 'סידור, שירים וכרטיסים',
      readingSize: 'גודל טקסט לקריאה',
      resetDefaults: 'איפוס ברירת מחדל',
      applyClose: 'אישור וסגירה',
      floatingLabel: 'גופנים',
      siteFontsLink: 'גופני האתר',
    },
    footer: {
      greeting: 'מאחלים לכם ולמשפחתכם חנוכה שמח ומאיר',
      downloadApp: 'הורדת האפליקציה (.zip)',
    },
  },

  fr: {
    brandName: 'Ohr Hanoucca',
    nav: {
      candleGuide: 'Allumage',
      chabadMusic: 'Musique Habad',
      dailyLight: 'Lumière du Jour',
      kidsColoring: 'Coloriage',
      contact: 'Contact',
      lightTonight: 'Allumer ce soir',
      mobileMenorah: 'Ménorah',
      mobileMusic: 'Musique',
      mobileLight: 'Lumière',
      mobileColor: 'Colorier',
      mobileContact: 'Contact',
    },
    hero: {
      kicker: '25 Kislev – 2 Tévet · Fête des Lumières · Tradition Habad',
      headline: 'Un peu de lumière repousse beaucoup d’obscurité',
      description:
        'Un compagnon familial chaleureux pour les huit nuits de Hanoucca. Suivez le guide interactif de la Ménorah du Rambam, écoutez des nigounim Habad, lisez une pensée hassidique quotidienne et imprimez des coloriages pour les enfants.',
      openGuide: 'Ouvrir le guide d’allumage',
      listenMusic: 'Écouter la musique de Hanoucca',
      fontsLabel: 'Polices :',
      changeFonts: 'Changer et prévisualiser les polices',
      figureCaption:
        'Inspirée de la Ménorah dorée aux branches droites dessinée par Maïmonide (le Rambam).',
      cards: [
        {
          num: '01',
          title: 'Guide Ménorah du Rambam',
          desc: 'Allumage étape par étape pour les 8 nuits avec bénédictions en hébreu et coutumes Habad.',
          href: '#candle-guide',
        },
        {
          num: '02',
          title: 'Musique Habad & Upmix',
          desc: 'Hanoucca Upmix YouTube, archives Chabad.org et nigounim instrumentaux de 5+ minutes.',
          href: '#chabad-music',
        },
        {
          num: '03',
          title: 'Huit Jours de Lumière',
          desc: 'Réflexions hassidiques quotidiennes du 25 Kislev à Zot Hanoucca avec une action de mitsva.',
          href: '#daily-inspiration',
        },
        {
          num: '04',
          title: 'Coloriages pour Enfants',
          desc: 'Fiches interactives et imprimables : Ménorah du Rambam, toupie et fiole d’huile.',
          href: '#kids-coloring',
        },
      ],
    },
    menorah: {
      kickerPrefix: 'Ménorah interactive du Rambam',
      heading: 'Guide interactif d’allumage des bougies',
      description:
        'Choisissez votre Noussa’h (Habad, Ashkénaze, Séfarade ou Yéménite) et la nuit de Hanoucca, allumez le Chamach central, récitez les bénédictions et allumez de gauche à droite.',
      selectNusach: 'Choisir le Noussa’h (Tradition)',
      selectNight: 'Choisir la nuit de Hanoucca',
      nightOf8: (n) => `Nuit ${n} sur 8`,
      candlesLit: (lit, total) => `${lit}/${total} ${total === 1 ? 'bougie allumée' : 'bougies allumées'}`,
      hideNumbers: 'Masquer les numéros',
      showNumbers: 'Afficher les numéros',
      step1Prompt:
        'Étape 1 : Cliquez sur le Chamach surélevé au centre (ou sur « Allumer le Chamach ») pour commencer.',
      clickNextPrompt: (slot, orderNum) =>
        `Cliquez sur la bougie n°${slot} (numéro ${orderNum}) — en allant de gauche à droite.`,
      allLitMessage: (night) =>
        `Hanoucca Saméa’h ! Les ${night} lumières sont allumées. Chantez Hanérot Halalu et Maoz Tsour ensemble.`,
      lightShamash: 'Allumer le Chamach',
      lightCandleOf: (next, total) => `Allumer bougie ${next} sur ${total}`,
      lightAll: 'Tout allumer',
      resetNight: 'Réinitialiser',
      playHaneirot: 'Écouter Hanérot Halalu',
      playMaoz: 'Écouter Maoz Tsour',
      placementLabel: 'Disposition :',
      placementText: 'Placer les bougies de droite à gauche',
      lightingLabel: 'Allumage :',
      lightingText: 'Allumer la plus récente (à gauche) en premier, vers la droite',
      tabSteps: 'Étapes d’allumage',
      tabStepsMobile: 'Étapes',
      tabBlessings: 'Bénédictions & Chants',
      tabBlessingsMobile: 'Bénédictions',
      tabLaws: 'Coutumes & Lois',
      tabLawsMobile: 'Coutumes',
      checklistLabel: (n) => `Liste de la nuit ${n}`,
      blessingsTonight: (count) => `${count} bénédictions ce soir`,
      viewAllBlessings: 'Voir toutes les bénédictions',
      firstTimeCheckbox:
        'C’est la première fois que j’allume Hanoucca cette année (inclure Chéhé’hiyanou)',
      siddurKicker: 'Siddour complet de Hanoucca',
      siddurHeading: 'Bénédictions, Hanérot Halalu & Maoz Tsour',
      siddurDesc:
        'Basculez entre les traditions Habad, Ashkénaze, Séfarade et Yéménite avec voyelles hébraïques, phonétique et traduction.',
      downloadBlessingCard: 'Télécharger la carte',
      fontBarTitle: 'Aperçu en direct & choix des polices',
      fontBarHoverHint: 'Survolez une police pour la prévisualiser en direct sur tout le site et la carte',
      tryCustomStudio: 'Tester avec votre texte',
      hebrewScript: 'Police hébraïque',
      siteEnglish: 'Police du site',
      livePreview: 'Aperçu en direct',
      activeTypography: 'Typographie active',
      displayAll: 'Hébreu + Texte',
      displayHebrew: 'Hébreu seul',
      displayEnglish: 'Traduction seule',
    },
    cardStudio: {
      kicker: 'Carte de bénédictions imprimable et partageable',
      heading: 'Créez et téléchargez votre carte de bénédictions',
      description:
        'Créez une carte recto ou recto-verso de Hanoucca. Choisissez votre Noussa’h, vos polices hébraïques et du site, sélectionnez les prières à inclure et exportez en PNG ou PDF.',
      mobileCustomize: '1. Personnaliser',
      mobilePreview: '2. Aperçu & Export',
      cardFormat: 'Format de la carte',
      doubleSided: 'Recto-Verso',
      singleSided: 'Recto seul',
      nusachLabel: 'Noussa’h (Tradition)',
      fontsLabel: 'Polices (Site & Carte)',
      hoverToPreview: 'Survolez pour prévisualiser',
      livePreviewing: 'Aperçu en direct',
      cardStyle: 'Style de carte',
      languagesIncluded: 'Langues incluses',
      pickItems: 'Contenu de la carte',
      dedicationLabel: 'Dédicace familiale ou communautaire (Optionnel)',
      dedicationPlaceholder: 'ex. : Chaleureux vœux de la famille Cohen',
      downloadBothPng: 'Télécharger Recto & Verso (PNG)',
      downloadSinglePng: 'Télécharger la carte (PNG)',
      printDouble: 'Imprimer Recto-Verso / PDF 2 pages',
      printSingle: 'Imprimer / Enregistrer en PDF',
      saveHtml: 'Enregistrer HTML',
      copyText: 'Copier le texte',
      copied: 'Copié',
    },
    music: {
      kicker: 'Habad · Classiques Yéchivich · Hanoucca Upmix · SoundCloud',
      heading: 'Musique Habad, Yéchivich et chants de Hanoucca',
      description:
        'Écoutez le Hanoucca Upmix, les grands classiques yéchivich, les nigounim Habad authentiques, les playlists SoundCloud et des suites instrumentales hors ligne de 5+ minutes.',
      tabYoutube: 'YouTube Upmix',
      tabYoutubeMobile: 'YouTube',
      tabSoundcloud: 'Playlist SoundCloud',
      tabSoundcloudMobile: 'SoundCloud',
      tabInstrumental: 'Instrumentaux 5+ min',
      tabInstrumentalMobile: '5+ min',
      playlistTitle: 'Playlist Yéchivich, Habad & Upmix',
      filterAll: 'Tous',
      filterYeshivish: 'Yéchivich',
      filterChabad: 'Habad',
      filterUpmix: 'Upmix',
      previous: 'Précédent',
      nextTrack: 'Suivant',
      openYoutube: 'Ouvrir sur YouTube',
      switchOffline: 'Passer aux instrumentaux hors ligne (5+ min)',
      shortcutsLabel: 'Clavier',
      shortcutPlayPause: 'Lecture / Pause',
      shortcutSkip: 'Préc. / Suiv.',
      shortcutSeek: 'Avance ±10s',
      shortcutMute: 'Muet',
      shortcutVolume: 'Volume',
      spaceKey: 'Espace',
    },
    daily: {
      kicker: '25 Kislev – 2 Tévet · Réflexions hassidiques quotidiennes',
      heading: 'Huit Jours de Lumière Quotidienne',
      description:
        'Chaque soir de Hanoucca révèle un enseignement de la Hassidout Habad, accompagné d’une action concrète de lumière pour illuminer votre foyer.',
      actionsCompleted: 'Actions quotidiennes accomplies :',
      of8: 'sur 8',
      dayLabel: (d) => `Jour ${d}`,
      dayOf8: (d) => `Jour ${d} sur 8`,
      dayActionKicker: (d) => `Action du Jour ${d} · Mettre la lumière en pratique`,
      markComplete: 'Marquer comme accompli',
      completed: 'Action accomplie',
      dayTitles: {
        1: 'Un peu de lumière repousse beaucoup d’obscurité',
        2: 'S’élever chaque jour dans la sainteté',
        3: 'L’huile d’olive pure scellée en nous',
        4: 'Illuminer la place publique',
        5: 'La cinquième nuit : la lumière devient majorité',
        6: 'Roch ‘Hodech : le courage de recommencer',
        7: 'La septième lumière : la beauté au quotidien',
        8: 'Zot Hanoucca : au-delà de toutes les limites',
      },
    },
    coloring: {
      kicker: 'Atelier Enfants · Fiches imprimables',
      heading: 'Cahier de coloriage de Hanoucca',
      description:
        'Coloriez directement à l’écran au clic ou au crayon, ou imprimez des fiches noir et blanc de la Ménorah du Rambam, du Temple, de la toupie et des beignets.',
      printBlank: 'Imprimer la fiche vierge',
      printAll: (count) => `Tout imprimer (${count})`,
      blankPng: 'PNG vierge',
      coloringTool: 'Outil de coloriage',
      tapFill: 'Remplir',
      crayon: 'Crayon',
      eraser: 'Gomme',
      undo: 'Annuler',
      clear: 'Effacer',
      tapFillHint: 'Touchez une zone du dessin pour la colorier proprement.',
    },
    contact: {
      kicker: 'Contact & Suggestions',
      heading: 'Partagez un avis ou suggérez un chant',
      description:
        'Un nigoun Habad favori à ajouter, une idée de coloriage pour le Talmud Torah ou une question sur l’allumage ? Écrivez-nous directement.',
      directEmail: 'Adresse e-mail directe',
      copy: 'Copier',
      copied: 'Copié',
      emailHelper:
        'L’envoi ouvre votre messagerie pré-adressée à ishapacha770@gmail.com, ou vous pouvez copier votre message en un clic.',
      selfHostLabel: 'Télécharger & Héberger (Prêt pour Vercel)',
      downloadZip: 'Télécharger l’app en ZIP',
      preparingZip: 'Préparation du ZIP...',
      selfHostHelper:
        'Exporte le code source complet, les illustrations et vercel.json prêts pour GitHub ou Vercel.',
      yourName: 'Votre nom',
      yourEmail: 'Votre e-mail (Optionnel)',
      topic: 'Sujet',
      messageLabel: 'Message ou suggestion',
      messagePlaceholder: 'Partagez vos remarques, suggestions de chants ou idées de coloriage...',
      sendsDirectly: 'Envoyé directement à ishapacha770@gmail.com',
      sendFeedback: 'Envoyer le message',
      validationError: 'Veuillez saisir votre nom et votre message avant d’envoyer.',
      readyToSend: 'Prêt à envoyer',
      openEmailApp: 'Ouvrir dans votre messagerie',
      copyMessage: 'Copier le message',
      messageCopied: 'Message copié',
      sendAnother: 'Envoyer un autre message',
    },
    fontStudio: {
      title: 'Polices du site & Hébreu',
      subtitle: 'Survolez ou touchez une police pour l’aperçu en direct',
      livePreviewing: 'Aperçu en direct',
      liveActive: 'Spécimen actif en direct',
      siteTypography: 'Typographie du site & carte',
      headingsAndBody: 'Titres + Corps',
      hebrewScript: 'Écriture hébraïque',
      siddurSongsCards: 'Siddour, chants & cartes',
      readingSize: 'Taille de lecture',
      resetDefaults: 'Réinitialiser',
      applyClose: 'Appliquer & Fermer',
      floatingLabel: 'Polices',
      siteFontsLink: 'Polices du site',
    },
    footer: {
      greeting: 'Nous souhaitons à vous et votre famille un lumineux et joyeux Hanoucca',
      downloadApp: 'Télécharger l’app (.zip)',
    },
  },

  es: {
    brandName: 'Ohr Jánuca',
    nav: {
      candleGuide: 'Encendido',
      chabadMusic: 'Música Jabad',
      dailyLight: 'Luz Diaria',
      kidsColoring: 'Colorear',
      contact: 'Contacto',
      lightTonight: 'Encender hoy',
      mobileMenorah: 'Menorá',
      mobileMusic: 'Música',
      mobileLight: 'Luz',
      mobileColor: 'Colorear',
      mobileContact: 'Contacto',
    },
    hero: {
      kicker: '25 de Kislev – 2 de Tevet · Fiesta de las Luces · Tradición Jabad',
      headline: 'Añade un poco de luz, disipa mucha oscuridad',
      description:
        'Un cálido compañero familiar para las ocho noches de Jánuca. Sigue la guía interactiva de la Menorá recta del Rambam, escucha nigunim de Jabad, lee reflexiones jasídicas diarias e imprime láminas para colorear.',
      openGuide: 'Abrir guía de encendido',
      listenMusic: 'Escuchar música de Jánuca',
      fontsLabel: 'Fuentes:',
      changeFonts: 'Cambiar y previsualizar fuentes en vivo',
      figureCaption:
        'Inspirada en la Menorá dorada de brazos rectos ilustrada por Maimónides (el Rambam).',
      cards: [
        {
          num: '01',
          title: 'Guía Menorá del Rambam',
          desc: 'Encendido paso a paso para las 8 noches con bendiciones en hebreo y costumbres de Jabad.',
          href: '#candle-guide',
        },
        {
          num: '02',
          title: 'Música Jabad y Upmix',
          desc: 'Jánuca Upmix en YouTube, archivos de Chabad.org y suites instrumentales de 5+ minutos.',
          href: '#chabad-music',
        },
        {
          num: '03',
          title: 'Ocho Días de Luz',
          desc: 'Enseñanzas jasídicas diarias desde el 25 de Kislev hasta Zot Jánuca con una acción práctica.',
          href: '#daily-inspiration',
        },
        {
          num: '04',
          title: 'Dibujos para Colorear',
          desc: 'Láminas interactivas e imprimibles con la Menorá del Rambam, dreidel y vasija de aceite.',
          href: '#kids-coloring',
        },
      ],
    },
    menorah: {
      kickerPrefix: 'Menorá interactiva del Rambam',
      heading: 'Guía interactiva de encendido de velas',
      description:
        'Elige tu Nusaj (Jabad, Ashkenazí, Sefardí o Yemenita) y la noche de Jánuca, enciende el Shamash central, recita las bendiciones y prende cada vela de izquierda a derecha.',
      selectNusach: 'Seleccionar Nusaj (Tradición)',
      selectNight: 'Seleccionar noche de Jánuca',
      nightOf8: (n) => `Noche ${n} de 8`,
      candlesLit: (lit, total) => `${lit}/${total} ${total === 1 ? 'vela encendida' : 'velas encendidas'}`,
      hideNumbers: 'Ocultar números',
      showNumbers: 'Mostrar números',
      step1Prompt:
        'Paso 1: Haz clic en la vela Shamash central (o pulsa «Encender Shamash») para comenzar.',
      clickNextPrompt: (slot, orderNum) =>
        `Haz clic en la vela #${slot} (número ${orderNum}) — avanzando de izquierda a derecha.`,
      allLitMessage: (night) =>
        `¡Jánuca Saméaj! Las ${night} luces están encendidas. Canten Hanerot Halalu y Maoz Tzur juntos.`,
      lightShamash: 'Encender Shamash',
      lightCandleOf: (next, total) => `Encender vela ${next} de ${total}`,
      lightAll: 'Encender todas',
      resetNight: 'Reiniciar noche',
      playHaneirot: 'Reproducir Hanerot Halalu',
      playMaoz: 'Reproducir Maoz Tzur',
      placementLabel: 'Colocación:',
      placementText: 'Coloca las velas de derecha a izquierda',
      lightingLabel: 'Encendido:',
      lightingText: 'Enciende primero la más nueva (izquierda) hacia la derecha',
      tabSteps: 'Pasos de encendido',
      tabStepsMobile: 'Pasos',
      tabBlessings: 'Bendiciones y Cantos',
      tabBlessingsMobile: 'Bendiciones',
      tabLaws: 'Costumbres y Leyes',
      tabLawsMobile: 'Leyes',
      checklistLabel: (n) => `Lista de la noche ${n}`,
      blessingsTonight: (count) => `${count} bendiciones esta noche`,
      viewAllBlessings: 'Ver todas las bendiciones',
      firstTimeCheckbox:
        'Es mi primera vez encendiendo Jánuca este año (incluir Shehejeianu)',
      siddurKicker: 'Sidur completo de Jánuca',
      siddurHeading: 'Bendiciones, Hanerot Halalu y Maoz Tzur',
      siddurDesc:
        'Cambia entre las tradiciones Jabad, Ashkenazí, Sefardí y Yemenita con vocales hebreas completas, fonética y traducción.',
      downloadBlessingCard: 'Descargar tarjeta de bendiciones',
      fontBarTitle: 'Vista previa en vivo y selector de fuentes',
      fontBarHoverHint: 'Pasa el cursor sobre cualquier fuente para ver el cambio en vivo en todo el sitio',
      tryCustomStudio: 'Probar texto propio',
      hebrewScript: 'Fuente hebrea',
      siteEnglish: 'Fuente del sitio',
      livePreview: 'Vista previa en vivo',
      activeTypography: 'Tipografía activa',
      displayAll: 'Hebreo + Texto',
      displayHebrew: 'Solo hebreo',
      displayEnglish: 'Solo traducción',
    },
    cardStudio: {
      kicker: 'Tarjeta imprimible y compartible de Jánuca',
      heading: 'Crea y descarga tu tarjeta de bendiciones',
      description:
        'Diseña una tarjeta de una o dos caras. Elige tu Nusaj, selecciona fuentes hebreas y del sitio, elige qué bendiciones y canciones incluir y exporta en PNG o PDF.',
      mobileCustomize: '1. Personalizar',
      mobilePreview: '2. Vista previa y Guardar',
      cardFormat: 'Formato de tarjeta',
      doubleSided: 'Doble cara',
      singleSided: 'Una cara',
      nusachLabel: 'Nusaj (Tradición)',
      fontsLabel: 'Fuentes (Sitio y Tarjeta)',
      hoverToPreview: 'Pasa el cursor para ver',
      livePreviewing: 'Vista previa en vivo',
      cardStyle: 'Estilo visual',
      languagesIncluded: 'Idiomas incluidos',
      pickItems: 'Qué incluir en la tarjeta',
      dedicationLabel: 'Dedicatoria familiar o comunitaria (Opcional)',
      dedicationPlaceholder: 'ej.: Con cariño de la Familia Cohen',
      downloadBothPng: 'Descargar Frente y Reverso (PNG)',
      downloadSinglePng: 'Descargar tarjeta (PNG)',
      printDouble: 'Imprimir doble cara / PDF de 2 páginas',
      printSingle: 'Imprimir / Guardar como PDF',
      saveHtml: 'Guardar HTML',
      copyText: 'Copiar texto',
      copied: 'Copiado',
    },
    music: {
      kicker: 'Jabad · Clásicos Yeshivish · Jánuca Upmix · SoundCloud',
      heading: 'Música de Jabad, Yeshivish y Jánuca',
      description:
        'Escucha el Jánuca Upmix, clásicos yeshivish, auténticos nigunim de Jabad, sets de SoundCloud y suites instrumentales sin conexión de 5+ minutos.',
      tabYoutube: 'YouTube Upmix',
      tabYoutubeMobile: 'YouTube',
      tabSoundcloud: 'Set SoundCloud',
      tabSoundcloudMobile: 'SoundCloud',
      tabInstrumental: 'Instrumentales 5+ min',
      tabInstrumentalMobile: '5+ min',
      playlistTitle: 'Lista Yeshivish, Jabad y Upmix',
      filterAll: 'Todos',
      filterYeshivish: 'Yeshivish',
      filterChabad: 'Jabad',
      filterUpmix: 'Upmix',
      previous: 'Anterior',
      nextTrack: 'Siguiente',
      openYoutube: 'Abrir en YouTube',
      switchOffline: 'Cambiar a instrumentales sin conexión (5+ min)',
      shortcutsLabel: 'Teclado',
      shortcutPlayPause: 'Reproducir / Pausar',
      shortcutSkip: 'Ant. / Sig.',
      shortcutSeek: 'Saltar ±10s',
      shortcutMute: 'Silenciar',
      shortcutVolume: 'Volumen',
      spaceKey: 'Espacio',
    },
    daily: {
      kicker: '25 de Kislev – 2 de Tevet · Reflexiones jasídicas diarias',
      heading: 'Ocho Días de Luz Diaria',
      description:
        'Cada noche de Jánuca aporta una enseñanza espiritual de la Jasidut de Jabad junto con una acción concreta de luz para tu hogar y comunidad.',
      actionsCompleted: 'Acciones diarias completadas:',
      of8: 'de 8',
      dayLabel: (d) => `Día ${d}`,
      dayOf8: (d) => `Día ${d} de 8`,
      dayActionKicker: (d) => `Acción del Día ${d} · Lleva la luz a la práctica`,
      markComplete: 'Marcar como completada',
      completed: 'Acción completada',
      dayTitles: {
        1: 'Un poco de luz disipa mucha oscuridad',
        2: 'Crecer en santidad cada día',
        3: 'El aceite puro sellado en nuestro interior',
        4: 'Iluminar la plaza pública',
        5: 'La quinta noche: la luz se vuelve mayoría',
        6: 'Rosh Jodesh: el valor de volver a empezar',
        7: 'La séptima luz: belleza en lo cotidiano',
        8: 'Zot Jánuca: más allá de todo límite',
      },
    },
    coloring: {
      kicker: 'Estudio Infantil · Láminas imprimibles',
      heading: 'Libro de láminas para colorear de Jánuca',
      description:
        'Colorea en pantalla tocando o con crayones, o imprime nítidas láminas en blanco y negro de la Menorá del Rambam, el Templo, el dreidel y dulces de Jánuca.',
      printBlank: 'Imprimir lámina en blanco',
      printAll: (count) => `Imprimir las ${count}`,
      blankPng: 'PNG en blanco',
      coloringTool: 'Herramienta',
      tapFill: 'Rellenar',
      crayon: 'Crayón',
      eraser: 'Borrador',
      undo: 'Deshacer',
      clear: 'Limpiar',
      tapFillHint: 'Toca cualquier figura del dibujo para rellenarla de color.',
    },
    contact: {
      kicker: 'Contacto y Comentarios',
      heading: 'Comparte tus comentarios o pide una canción',
      description:
        '¿Tienes un nigún favorito de Jabad que quieras añadir, una idea de lámina para colorear o una pregunta sobre el encendido? Escríbenos directamente.',
      directEmail: 'Correo electrónico directo',
      copy: 'Copiar',
      copied: 'Copiado',
      emailHelper:
        'Al enviar el formulario se abrirá tu app de correo dirigida a ishapacha770@gmail.com, o puedes copiar tu nota con un clic.',
      selfHostLabel: 'Descargar y alojar (Listo para Vercel)',
      downloadZip: 'Descargar app en ZIP',
      preparingZip: 'Preparando ZIP...',
      selfHostHelper:
        'Exporta el código fuente completo, ilustraciones y vercel.json listos para subir a GitHub o desplegar en Vercel.',
      yourName: 'Tu nombre',
      yourEmail: 'Tu correo (Opcional)',
      topic: 'Tema',
      messageLabel: 'Mensaje o comentario',
      messagePlaceholder: 'Comparte tu comentario, sugerencia de canción o dibujo...',
      sendsDirectly: 'Se envía directamente a ishapacha770@gmail.com',
      sendFeedback: 'Enviar mensaje',
      validationError: 'Por favor ingresa tu nombre y mensaje antes de enviar.',
      readyToSend: 'Listo para enviar',
      openEmailApp: 'Abrir en app de correo',
      copyMessage: 'Copiar mensaje',
      messageCopied: 'Mensaje copiado',
      sendAnother: 'Enviar otra nota',
    },
    fontStudio: {
      title: 'Tipografía del sitio y Hebreo',
      subtitle: 'Pasa el cursor o toca una fuente para ver el cambio en vivo',
      livePreviewing: 'Vista previa en vivo',
      liveActive: 'Muestra activa en vivo',
      siteTypography: 'Tipografía del sitio y tarjeta',
      headingsAndBody: 'Títulos + Texto',
      hebrewScript: 'Escritura hebrea',
      siddurSongsCards: 'Sidur, cantos y tarjetas',
      readingSize: 'Tamaño de lectura',
      resetDefaults: 'Restablecer',
      applyClose: 'Aplicar y cerrar',
      floatingLabel: 'Fuentes',
      siteFontsLink: 'Fuentes del sitio',
    },
    footer: {
      greeting: 'Les deseamos a usted y a su familia un luminoso y alegre Jánuca',
      downloadApp: 'Descargar app (.zip)',
    },
  },

  ru: {
    brandName: 'Ор Ханука',
    nav: {
      candleGuide: 'Зажигание свечей',
      chabadMusic: 'Музыка Хабад',
      dailyLight: 'Свет дня',
      kidsColoring: 'Раскраски',
      contact: 'Контакты',
      lightTonight: 'Зажечь сегодня',
      mobileMenorah: 'Менора',
      mobileMusic: 'Музыка',
      mobileLight: 'Свет',
      mobileColor: 'Раскраска',
      mobileContact: 'Связь',
    },
    hero: {
      kicker: '25 Кислева – 2 Тевета · Праздник Света · Традиция Хабад',
      headline: 'Немного света рассеивает много тьмы',
      description:
        'Тёплый семейный путеводитель на восемь ночей Хануки. Интерактивная Менора Рамбама, классические нигуны Хабада, ежедневные хасидские размышления и раскраски для детей.',
      openGuide: 'Открыть гид по зажиганию',
      listenMusic: 'Слушать музыку Хануки',
      fontsLabel: 'Шрифты:',
      changeFonts: 'Выбрать и предпросмотреть шрифты',
      figureCaption:
        'Вдохновлено золотой Менорой с прямыми ветвями, изображённой Маймонидом (Рамбамом).',
      cards: [
        {
          num: '01',
          title: 'Гид по Меноре Рамбама',
          desc: 'Пошаговое зажигание на все 8 ночей с благословениями на иврите и обычаями Хабада.',
          href: '#candle-guide',
        },
        {
          num: '02',
          title: 'Музыка Хабад и Upmix',
          desc: 'Ханука Upmix на YouTube, архив Chabad.org и инструментальные нигуны от 5 минут.',
          href: '#chabad-music',
        },
        {
          num: '03',
          title: 'Восемь дней света',
          desc: 'Ежедневные уроки хасидизма от 25 Кислева до Зот Ханука и доброе дело на каждый день.',
          href: '#daily-inspiration',
        },
        {
          num: '04',
          title: 'Детские раскраски',
          desc: 'Интерактивные и печатные листы с Менорой Рамбама, дрейдлом и кувшином масла.',
          href: '#kids-coloring',
        },
      ],
    },
    menorah: {
      kickerPrefix: 'Интерактивная Менора Рамбама',
      heading: 'Интерактивный гид по зажиганию свечей',
      description:
        'Выберите ваш Нусах (Хабад, Ашкеназ, Сефардский или Йеменский) и ночь Хануки, зажгите центральный Шамаш, произнесите благословения и зажигайте свечи слева направо.',
      selectNusach: 'Выберите Нусах (Традиция)',
      selectNight: 'Выберите ночь Хануки',
      nightOf8: (n) => `Ночь ${n} из 8`,
      candlesLit: (lit, total) => `Зажжено свечей: ${lit}/${total}`,
      hideNumbers: 'Скрыть номера',
      showNumbers: 'Показать номера',
      step1Prompt:
        'Шаг 1: Нажмите на центральный Шамаш (или кнопку «Зажечь Шамаш»), чтобы начать.',
      clickNextPrompt: (slot, orderNum) =>
        `Нажмите на свечу #${slot} (номер ${orderNum}) — двигайтесь слева направо.`,
      allLitMessage: (night) =>
        `Ханука Самеах! Все свечи (${night}) зажжены. Спойте вместе «Анерот Алалу» и «Маоз Цур».`,
      lightShamash: 'Зажечь Шамаш',
      lightCandleOf: (next, total) => `Зажечь свечу ${next} из ${total}`,
      lightAll: 'Зажечь все',
      resetNight: 'Сбросить',
      playHaneirot: 'Слушать Анерот Алалу',
      playMaoz: 'Слушать Маоз Цур',
      placementLabel: 'Установка:',
      placementText: 'Ставьте свечи справа налево',
      lightingLabel: 'Зажигание:',
      lightingText: 'Сначала зажигайте новую (крайнюю левую), двигаясь вправо',
      tabSteps: 'Порядок зажигания',
      tabStepsMobile: 'Шаги',
      tabBlessings: 'Благословения и песни',
      tabBlessingsMobile: 'Брахот',
      tabLaws: 'Обычаи и законы',
      tabLawsMobile: 'Обычаи',
      checklistLabel: (n) => `Порядок на ночь ${n}`,
      blessingsTonight: (count) => `Благословений сегодня: ${count}`,
      viewAllBlessings: 'Все благословения',
      firstTimeCheckbox:
        'Я зажигаю ханукальные свечи впервые в этом году (добавить Шегехеяну)',
      siddurKicker: 'Полный сидур на Хануку',
      siddurHeading: 'Благословения, Анерот Алалу и Маоз Цур',
      siddurDesc:
        'Переключайтесь между традициями Хабад, Ашкеназ, Сефардской и Йеменской с полными огласовками, транслитерацией и переводом.',
      downloadBlessingCard: 'Скачать карточку благословений',
      fontBarTitle: 'Живой предпросмотр и смена шрифтов',
      fontBarHoverHint: 'Наведите на любой шрифт для мгновенного предпросмотра на всём сайте',
      tryCustomStudio: 'Студия своего текста',
      hebrewScript: 'Шрифт иврита',
      siteEnglish: 'Шрифт сайта',
      livePreview: 'Живой предпросмотр',
      activeTypography: 'Активный шрифт',
      displayAll: 'Иврит + Перевод',
      displayHebrew: 'Только иврит',
      displayEnglish: 'Только перевод',
    },
    cardStudio: {
      kicker: 'Карточка благословений для печати и отправки',
      heading: 'Создайте и скачайте карточку благословений',
      description:
        'Создайте одностороннюю или двустороннюю карточку Хануки. Выберите Нусах, шрифты и состав разделов, затем скачайте PNG или PDF для печати.',
      mobileCustomize: '1. Настроить',
      mobilePreview: '2. Просмотр и Скачать',
      cardFormat: 'Формат карточки',
      doubleSided: 'Двусторонняя',
      singleSided: 'Односторонняя',
      nusachLabel: 'Нусах (Традиция)',
      fontsLabel: 'Шрифты (Сайт и Карточка)',
      hoverToPreview: 'Наведите для просмотра',
      livePreviewing: 'Живой предпросмотр',
      cardStyle: 'Стиль оформления',
      languagesIncluded: 'Языки на карточке',
      pickItems: 'Что добавить на карточку',
      dedicationLabel: 'Семейное или общинное посвящение (Необязательно)',
      dedicationPlaceholder: 'напр.: С тёплыми пожеланиями от семьи Коэн',
      downloadBothPng: 'Скачать обе стороны (PNG)',
      downloadSinglePng: 'Скачать карточку (PNG)',
      printDouble: 'Двусторонняя печать / PDF (2 стр.)',
      printSingle: 'Печать / Сохранить PDF',
      saveHtml: 'Сохранить HTML',
      copyText: 'Копировать текст',
      copied: 'Скопировано',
    },
    music: {
      kicker: 'Хабад · Ешивная классика · Ханука Upmix · SoundCloud',
      heading: 'Музыка Хабад, ешивные песни и Ханука Upmix',
      description:
        'Слушайте Ханука Upmix, любимые ешивные песни, подлинные нигуны Хабада, плейлисты SoundCloud и офлайн-инструментальные сюиты от 5 минут.',
      tabYoutube: 'YouTube Upmix',
      tabYoutubeMobile: 'YouTube',
      tabSoundcloud: 'Сет SoundCloud',
      tabSoundcloudMobile: 'SoundCloud',
      tabInstrumental: 'Инструментал 5+ мин',
      tabInstrumentalMobile: '5+ мин',
      playlistTitle: 'Плейлист: Ешивный, Хабад и Upmix',
      filterAll: 'Все',
      filterYeshivish: 'Ешивный',
      filterChabad: 'Хабад',
      filterUpmix: 'Upmix',
      previous: 'Назад',
      nextTrack: 'Далее',
      openYoutube: 'Открыть на YouTube',
      switchOffline: 'Перейти к офлайн-мелодиям (5+ мин)',
      shortcutsLabel: 'Клавиши',
      shortcutPlayPause: 'Воспр. / Пауза',
      shortcutSkip: 'Пред. / След.',
      shortcutSeek: 'Перемотка ±10с',
      shortcutMute: 'Без звука',
      shortcutVolume: 'Громкость',
      spaceKey: 'Пробел',
    },
    daily: {
      kicker: '25 Кислева – 2 Тевета · Ежедневные уроки хасидизма',
      heading: 'Восемь дней ежедневного света',
      description:
        'Каждый вечер Хануки раскрывает особую духовную тему хасидизма Хабад и предлагает одно практическое доброе дело.',
      actionsCompleted: 'Выполнено добрых дел:',
      of8: 'из 8',
      dayLabel: (d) => `День ${d}`,
      dayOf8: (d) => `День ${d} из 8`,
      dayActionKicker: (d) => `Дело дня ${d} · Воплотить свет в жизнь`,
      markComplete: 'Отметить выполненным',
      completed: 'Выполнено',
      dayTitles: {
        1: 'Немного света рассеивает много тьмы',
        2: 'Восхождение в святости каждый день',
        3: 'Чистое оливковое масло внутри души',
        4: 'Освещая городскую площадь',
        5: 'Пятая ночь: свет становится большинством',
        6: 'Рош Ходеш: смелость начать заново',
        7: 'Седьмой огонь: красота в буднях',
        8: 'Зот Ханука: выше всех границ',
      },
    },
    coloring: {
      kicker: 'Детская мастерская · Раскраски для печати',
      heading: 'Альбом раскрасок на Хануку',
      description:
        'Раскрашивайте прямо на экране касанием или мелком, либо распечатайте чёткие чёрно-белые листы с Менорой Рамбама, Храмом, дрейдлом и угощениями.',
      printBlank: 'Печать чистого листа',
      printAll: (count) => `Печать всех ${count}`,
      blankPng: 'Чистый PNG',
      coloringTool: 'Инструмент',
      tapFill: 'Заливка',
      crayon: 'Мелок',
      eraser: 'Ластик',
      undo: 'Отменить',
      clear: 'Очистить',
      tapFillHint: 'Нажмите на любую область рисунка, чтобы аккуратно закрасить её.',
    },
    contact: {
      kicker: 'Контакты и отзывы',
      heading: 'Оставьте отзыв или предложите песню',
      description:
        'Хотите предложить любимый нигун Хабада, идею раскраски для занятий или задать вопрос о зажигании Меноры? Напишите нам напрямую.',
      directEmail: 'Прямой адрес эл. почты',
      copy: 'Копировать',
      copied: 'Скопировано',
      emailHelper:
        'Отправка формы откроет ваше почтовое приложение с адресом ishapacha770@gmail.com, либо скопируйте текст в один клик.',
      selfHostLabel: 'Скачать и разместить (Готово для Vercel)',
      downloadZip: 'Скачать приложение (ZIP)',
      preparingZip: 'Подготовка ZIP...',
      selfHostHelper:
        'Экспортирует полный исходный код, графику и vercel.json, готовые для GitHub или Vercel.',
      yourName: 'Ваше имя',
      yourEmail: 'Ваш email (Необязательно)',
      topic: 'Тема',
      messageLabel: 'Сообщение или отзыв',
      messagePlaceholder: 'Поделитесь отзывом, идеей песни или раскраски...',
      sendsDirectly: 'Отправляется напрямую на ishapacha770@gmail.com',
      sendFeedback: 'Отправить отзыв',
      validationError: 'Пожалуйста, введите ваше имя и сообщение перед отправкой.',
      readyToSend: 'Готово к отправке',
      openEmailApp: 'Открыть в почтовом клиенте',
      copyMessage: 'Копировать сообщение',
      messageCopied: 'Сообщение скопировано',
      sendAnother: 'Написать ещё',
    },
    fontStudio: {
      title: 'Шрифты сайта и иврита',
      subtitle: 'Наведите или нажмите на шрифт для живого предпросмотра',
      livePreviewing: 'Живой предпросмотр',
      liveActive: 'Активный образец',
      siteTypography: 'Шрифты сайта и карточки',
      headingsAndBody: 'Заголовки + Текст',
      hebrewScript: 'Шрифт иврита',
      siddurSongsCards: 'Сидур, песни и карточки',
      readingSize: 'Размер шрифта',
      resetDefaults: 'Сбросить',
      applyClose: 'Применить и закрыть',
      floatingLabel: 'Шрифты',
      siteFontsLink: 'Шрифты сайта',
    },
    footer: {
      greeting: 'Желаем вам и вашей семье светлой и радостной Хануки',
      downloadApp: 'Скачать приложение (.zip)',
    },
  },
};
