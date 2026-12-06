import { SiteLangId } from '../i18n/translations';

export type ChapterId =
  | 'home'
  | 'menorah'
  | 'siddur'
  | 'card'
  | 'music'
  | 'daily'
  | 'family'
  | 'kitchen'
  | 'coloring'
  | 'contact';

export type LayoutMode = 'focused' | 'scroll';

export type ExperienceMode = 'beginner' | 'advanced';

export type SiteThemeId = 'parchment' | 'minimal' | 'sky' | 'sage';

export interface SiteThemeConfig {
  id: SiteThemeId;
  label: string;
  note: string;
  bgCanvas: string;
  bgSurface: string;
  bgHeader: string;
  border: string;
  accent: string;
  accentHover: string;
  secondary: string;
  swatches: [string, string, string];
}

export const SITE_THEMES: Record<SiteThemeId, SiteThemeConfig> = {
  parchment: {
    id: 'parchment',
    label: 'Warm Parchment',
    note: 'Soft alabaster & deep lapis',
    bgCanvas: '#F9F6F0',
    bgSurface: '#EFEAE0',
    bgHeader: 'rgba(249, 246, 240, 0.95)',
    border: '#E2DBD0',
    accent: '#1D3B6E',
    accentHover: '#13284D',
    secondary: '#B86F14',
    swatches: ['#F9F6F0', '#EFEAE0', '#1D3B6E'],
  },
  minimal: {
    id: 'minimal',
    label: 'Minimal White',
    note: 'Crisp gallery white & ink',
    bgCanvas: '#FFFFFF',
    bgSurface: '#F5F5F3',
    bgHeader: 'rgba(255, 255, 255, 0.95)',
    border: '#E5E5E2',
    accent: '#18181B',
    accentHover: '#27272A',
    secondary: '#71717A',
    swatches: ['#FFFFFF', '#F5F5F3', '#18181B'],
  },
  sky: {
    id: 'sky',
    label: 'Soft Sky',
    note: 'Cool twilight tint & royal blue',
    bgCanvas: '#F6F8FB',
    bgSurface: '#EBF0F7',
    bgHeader: 'rgba(246, 248, 251, 0.95)',
    border: '#D9E2EF',
    accent: '#1E3A8A',
    accentHover: '#172554',
    secondary: '#475569',
    swatches: ['#F6F8FB', '#EBF0F7', '#1E3A8A'],
  },
  sage: {
    id: 'sage',
    label: 'Botanical Sage',
    note: 'Calm olive paper & deep forest',
    bgCanvas: '#F5F7F4',
    bgSurface: '#E9EFE8',
    bgHeader: 'rgba(245, 247, 244, 0.95)',
    border: '#D7E2D6',
    accent: '#1F4D3A',
    accentHover: '#143628',
    secondary: '#8C6239',
    swatches: ['#F5F7F4', '#E9EFE8', '#1F4D3A'],
  },
};

export const SITE_THEME_ORDER: SiteThemeId[] = ['parchment', 'minimal', 'sky', 'sage'];

export interface ChapterMeta {
  id: Exclude<ChapterId, 'home'>;
  number: string;
  anchorId: string;
}

export const CHAPTER_LIST: ChapterMeta[] = [
  { id: 'menorah', number: '01', anchorId: 'candle-guide' },
  { id: 'siddur', number: '02', anchorId: 'blessings-guide' },
  { id: 'card', number: '03', anchorId: 'blessing-card-studio' },
  { id: 'music', number: '04', anchorId: 'chabad-music' },
  { id: 'daily', number: '05', anchorId: 'daily-inspiration' },
  { id: 'family', number: '06', anchorId: 'family-table' },
  { id: 'kitchen', number: '07', anchorId: 'chanukah-kitchen' },
  { id: 'coloring', number: '08', anchorId: 'kids-coloring' },
  { id: 'contact', number: '09', anchorId: 'contact' },
];

export const BEGINNER_CHAPTER_IDS: Array<Exclude<ChapterId, 'home'>> = [
  'menorah',
  'siddur',
  'music',
  'family',
];

export interface NavigationCopy {
  contentsLabel: string;
  tableOfContents: string;
  contentsSubtitle: string;
  overviewTitle: string;
  overviewSubtitle: string;
  backToContents: string;
  allChapters: string;
  previousChapter: string;
  nextChapter: string;
  openChapter: string;
  styleButton: string;
  styleMenuTitle: string;
  styleMenuSubtitle: string;
  tabAppearance: string;
  tabTypography: string;
  layoutModeTitle: string;
  layoutFocused: string;
  layoutFocusedDesc: string;
  layoutScroll: string;
  layoutScrollDesc: string;
  colorThemeTitle: string;
  colorThemeHint: string;
  done: string;
  resetAll: string;
  navBlessings: string;
  navCard: string;
  searchPlaceholder: string;
  searchNoResults: string;
  searchClear: string;
  searchChaptersHeading: string;
  searchContentHeading: string;
  modeLabel: string;
  modeBeginner: string;
  modeBeginnerDesc: string;
  modeAdvanced: string;
  modeAdvancedDesc: string;
  switchToAdvanced: string;
  switchToBeginner: string;
  beginnerEssentialsHeading: string;
  beginnerEssentialsSubtitle: string;
  advancedUnlockNote: string;
  chapters: Record<
    Exclude<ChapterId, 'home'>,
    {
      title: string;
      shortTitle: string;
      subtitle: string;
    }
  >;
}

const NAV_COPY: Record<SiteLangId, NavigationCopy> = {
  en: {
    contentsLabel: 'Contents',
    tableOfContents: 'Table of Contents',
    contentsSubtitle: 'Choose a single chapter for a calm, uncluttered view.',
    overviewTitle: 'Overview & Contents',
    overviewSubtitle: 'Return to the festival index',
    backToContents: 'Table of Contents',
    allChapters: 'Chapters',
    previousChapter: 'Previous',
    nextChapter: 'Next',
    openChapter: 'Open',
    styleButton: 'Style',
    styleMenuTitle: 'Style Menu',
    styleMenuSubtitle: 'Theme, layout simplicity, typography & reading size',
    tabAppearance: 'Appearance',
    tabTypography: 'Typography',
    layoutModeTitle: 'Page View',
    layoutFocused: 'Focused Chapters',
    layoutFocusedDesc: 'One clean section at a time (recommended)',
    layoutScroll: 'All on One Page',
    layoutScrollDesc: 'Classic continuous scroll with quick jump menu',
    colorThemeTitle: 'Color Theme',
    colorThemeHint: 'Hover to preview',
    done: 'Done',
    resetAll: 'Reset All',
    navBlessings: 'Blessings',
    navCard: 'Card',
    searchPlaceholder: 'Search chapters, prayers, songs…',
    searchNoResults: 'No matching chapters or content found.',
    searchClear: 'Clear search',
    searchChaptersHeading: 'Chapters',
    searchContentHeading: 'Matching Content',
    modeLabel: 'Experience Level',
    modeBeginner: 'Simple (Beginner)',
    modeBeginnerDesc: '4 essential chapters with calm, step-by-step guidance',
    modeAdvanced: 'Advanced (Expert)',
    modeAdvancedDesc: 'All 9 chapters, Zmanim, 4 Nusach customs, Printable Cards & full music archive',
    switchToAdvanced: 'Switch to Advanced Mode',
    switchToBeginner: 'Back to Simple Mode',
    beginnerEssentialsHeading: 'Start Here — 4 Chanukah Essentials',
    beginnerEssentialsSubtitle:
      'Everything you need to light the menorah, say the blessings, enjoy music, and play dreidel.',
    advancedUnlockNote:
      'Want local lighting times (Zmanim), Nusach customs, 10-language printable cards, recipes, daily Chassidus, or coloring sheets?',
    chapters: {
      menorah: {
        title: 'Interactive Menorah & Times',
        shortTitle: 'Menorah',
        subtitle: 'Light each night in Halachic order, local Zmanim countdown, and “What if…?” guide.',
      },
      siddur: {
        title: 'Blessings, Night Mode & Coach',
        shortTitle: 'Blessings',
        subtitle: 'Candle blessings, At-the-Menorah night reading mode, and word-by-word trainer.',
      },
      card: {
        title: 'Blessing & Greeting Cards',
        shortTitle: 'Card',
        subtitle: 'Printable blessing cards plus “Send a Light” shareable Chanukah greeting cards.',
      },
      music: {
        title: 'Chanukah Music',
        shortTitle: 'Music',
        subtitle: '4 COLlive dance tracks, Chabad niggunim, Yeshivish classics & SoundCloud.',
      },
      daily: {
        title: 'Eight Days of Light',
        shortTitle: 'Daily Light',
        subtitle: 'Daily Chassidic reflections and one practical act of light each evening.',
      },
      family: {
        title: 'Dreidel, Story & Trivia',
        shortTitle: 'Family Game',
        subtitle: 'Playable family dreidel & gelt Tzedakah box, illustrated Chanukah story, and trivia.',
      },
      kitchen: {
        title: 'Chanukah Kitchen Cards',
        shortTitle: 'Kitchen',
        subtitle: 'Printable latke, sufganiyot, and blintz cards with serving scaler and timers.',
      },
      coloring: {
        title: 'Kids Coloring Book',
        shortTitle: 'Coloring',
        subtitle: 'Color interactively on screen or print clean blank worksheets.',
      },
      contact: {
        title: 'Contact & Download',
        shortTitle: 'Contact',
        subtitle: 'Send feedback, request a melody, or download the standalone app.',
      },
    },
  },
  he: {
    contentsLabel: 'תוכן',
    tableOfContents: 'תוכן העניינים',
    contentsSubtitle: 'בחרו פרק אחד לקריאה רגועה ונקייה ללא עומס.',
    overviewTitle: 'דף הבית ותוכן העניינים',
    overviewSubtitle: 'חזרה לאינדקס החג',
    backToContents: 'תוכן העניינים',
    allChapters: 'פרקים',
    previousChapter: 'הקודם',
    nextChapter: 'הבא',
    openChapter: 'פתח',
    styleButton: 'עיצוב',
    styleMenuTitle: 'תפריט עיצוב',
    styleMenuSubtitle: 'ערכת צבעים, תצוגה פשוטה, גופנים וגודל כתב',
    tabAppearance: 'מראה ותצוגה',
    tabTypography: 'גופנים',
    layoutModeTitle: 'מצב תצוגה',
    layoutFocused: 'פרקים ממוקדים',
    layoutFocusedDesc: 'פרק אחד נקי בכל פעם (מומלץ)',
    layoutScroll: 'הכל בעמוד אחד',
    layoutScrollDesc: 'גלילה מלאה עם קפיצה מהירה לפרקים',
    colorThemeTitle: 'ערכת צבעים',
    colorThemeHint: 'רחפו לתצוגה מקדימה',
    done: 'סיום',
    resetAll: 'איפוס',
    navBlessings: 'ברכות',
    navCard: 'כרטיס',
    searchPlaceholder: 'חיפוש פרקים, ברכות, שירים…',
    searchNoResults: 'לא נמצאו פרקים או תכנים מתאימים.',
    searchClear: 'נקה חיפוש',
    searchChaptersHeading: 'פרקים',
    searchContentHeading: 'תכנים תואמים',
    modeLabel: 'רמת תצוגה',
    modeBeginner: 'פשוט (מתחילים)',
    modeBeginnerDesc: '4 פרקי יסוד נקיים עם הדרכה ברורה צעד אחר צעד',
    modeAdvanced: 'מתקדם (מומחים)',
    modeAdvancedDesc: 'כל 9 הפרקים, זמנים, 4 נוסחאות, כרטיסים להדפסה וארכיון מוזיקה מלא',
    switchToAdvanced: 'עבור למצב מתקדם',
    switchToBeginner: 'חזרה למצב פשוט',
    beginnerEssentialsHeading: 'מתחילים כאן — 4 יסודות החנוכה',
    beginnerEssentialsSubtitle:
      'כל מה שצריך להדלקת נרות, אמירת הברכות, מוזיקה שמחה ומשחק סביבון.',
    advancedUnlockNote:
      'מחפשים זמני הדלקה, שינוי נוסח, כרטיסי ברכות להדפסה, מתכונים, אור יומי או דפי צביעה?',
    chapters: {
      menorah: {
        title: 'חנוכייה אינטראקטיבית',
        shortTitle: 'חנוכייה',
        subtitle: 'הדלקת נרות לפי סדר ההלכה עם הוראות ומנהגים לכל לילה.',
      },
      siddur: {
        title: 'ברכות ותפילות (סידור)',
        shortTitle: 'ברכות',
        subtitle: 'ברכות ההדלקה, הנרות הללו, מזמור שיר חנוכת הבית ומעוז צור המלא.',
      },
      card: {
        title: 'כרטיס ברכות להדפסה',
        shortTitle: 'כרטיס',
        subtitle: 'עיצוב והורדת כרטיס דו-צדדי עם בחירת גופנים ומעוז צור המלא.',
      },
      music: {
        title: 'מוזיקת חנוכה וניגונים',
        shortTitle: 'מוזיקה',
        subtitle: '4 מיקסי ריקוד חדשים, ניגוני חב״ד, שירים ישיבתיים ו-SoundCloud.',
      },
      daily: {
        title: 'שמונה ימים של אור',
        shortTitle: 'אור יומי',
        subtitle: 'מסר חסידי יומי ומעשה טוב מעשי לכל ערב בחנוכה.',
      },
      family: {
        title: 'סביבון, סיפור וטריוויה',
        shortTitle: 'משפחה',
        subtitle: 'משחק סביבון ודמי חנוכה לצדקה, סיפור חנוכה מאויר וחידון משפחתי.',
      },
      kitchen: {
        title: 'כרטיסיות מטבח חנוכה',
        shortTitle: 'מטבח',
        subtitle: 'מתכוני לביבות, סופגניות ובלינצ׳ס להדפסה עם טיימרים והתאמת כמויות.',
      },
      coloring: {
        title: 'חוברת צביעה לילדים',
        shortTitle: 'צביעה',
        subtitle: 'צביעה על המסך או הדפסת דפי עבודה נקיים.',
      },
      contact: {
        title: 'יצירת קשר והורדה',
        shortTitle: 'קשר',
        subtitle: 'שליחת משוב, בקשת שיר או הורדת האפליקציה.',
      },
    },
  },
  fr: {
    contentsLabel: 'Sommaire',
    tableOfContents: 'Table des matières',
    contentsSubtitle: 'Choisissez un chapitre pour une lecture calme et épurée.',
    overviewTitle: 'Accueil & Sommaire',
    overviewSubtitle: 'Retour à l’index du guide',
    backToContents: 'Table des matières',
    allChapters: 'Chapitres',
    previousChapter: 'Précédent',
    nextChapter: 'Suivant',
    openChapter: 'Ouvrir',
    styleButton: 'Style',
    styleMenuTitle: 'Menu Style',
    styleMenuSubtitle: 'Thème, mise en page simple, typographie et taille',
    tabAppearance: 'Apparence',
    tabTypography: 'Typographie',
    layoutModeTitle: 'Affichage',
    layoutFocused: 'Chapitres ciblés',
    layoutFocusedDesc: 'Une section calme à la fois (recommandé)',
    layoutScroll: 'Tout sur une page',
    layoutScrollDesc: 'Défilement continu avec accès rapide',
    colorThemeTitle: 'Thème de couleur',
    colorThemeHint: 'Survolez pour prévisualiser',
    done: 'Terminer',
    resetAll: 'Réinitialiser',
    navBlessings: 'Bénédictions',
    navCard: 'Carte',
    searchPlaceholder: 'Rechercher chapitres, prières, chants…',
    searchNoResults: 'Aucun chapitre ou contenu correspondant.',
    searchClear: 'Effacer la recherche',
    searchChaptersHeading: 'Chapitres',
    searchContentHeading: 'Contenus correspondants',
    modeLabel: 'Mode du guide',
    modeBeginner: 'Simple (Débutant)',
    modeBeginnerDesc: '4 chapitres essentiels avec un guidage clair étape par étape',
    modeAdvanced: 'Avancé (Expert)',
    modeAdvancedDesc: 'Les 9 chapitres, horaires Zmanim, 4 rites, cartes imprimables et archive musicale',
    switchToAdvanced: 'Passer en mode Avancé',
    switchToBeginner: 'Retour au mode Simple',
    beginnerEssentialsHeading: 'L’essentiel de Hanoucca en 4 étapes',
    beginnerEssentialsSubtitle:
      'Tout le nécessaire pour allumer la ménorah, réciter les bénédictions, écouter des chants et jouer à la toupie.',
    advancedUnlockNote:
      'Besoin des horaires locaux (Zmanim), des rites (Noussa’h), des cartes imprimables, recettes, textes ou coloriages ?',
    chapters: {
      menorah: {
        title: 'Ménorah interactive',
        shortTitle: 'Ménorah',
        subtitle: 'Allumez chaque soir dans l’ordre halakhique avec les étapes clés.',
      },
      siddur: {
        title: 'Bénédictions & Prières',
        shortTitle: 'Bénédictions',
        subtitle: 'Bénédictions, Hanérot Halalu, Psaume 30 et Maoz Tsour complet.',
      },
      card: {
        title: 'Carte de bénédictions',
        shortTitle: 'Carte',
        subtitle: 'Créez et téléchargez une carte recto-verso personnalisée.',
      },
      music: {
        title: 'Musique de Hanoucca',
        shortTitle: 'Musique',
        subtitle: '4 mixes dance COLlive, nigounim Habad, chants yéchivich & SoundCloud.',
      },
      daily: {
        title: 'Huit Jours de Lumière',
        shortTitle: 'Lumière',
        subtitle: 'Réflexions hassidiques et une action concrète chaque soir.',
      },
      family: {
        title: 'Toupie, Histoire & Quiz',
        shortTitle: 'Famille',
        subtitle: 'Jeu de toupie et boîte de Tsédaka, histoire illustrée et quiz familial.',
      },
      kitchen: {
        title: 'Fiches Cuisine de Hanoucca',
        shortTitle: 'Cuisine',
        subtitle: 'Recettes imprimables de latkes, beignets et blintzes avec minuteurs.',
      },
      coloring: {
        title: 'Coloriages enfants',
        shortTitle: 'Coloriage',
        subtitle: 'Coloriez à l’écran ou imprimez des fiches vierges.',
      },
      contact: {
        title: 'Contact & Téléchargement',
        shortTitle: 'Contact',
        subtitle: 'Envoyez vos remarques ou téléchargez l’application.',
      },
    },
  },
  es: {
    contentsLabel: 'Índice',
    tableOfContents: 'Tabla de contenidos',
    contentsSubtitle: 'Elige un capítulo para una lectura tranquila y despejada.',
    overviewTitle: 'Inicio e Índice',
    overviewSubtitle: 'Volver al índice festivo',
    backToContents: 'Tabla de contenidos',
    allChapters: 'Capítulos',
    previousChapter: 'Anterior',
    nextChapter: 'Siguiente',
    openChapter: 'Abrir',
    styleButton: 'Estilo',
    styleMenuTitle: 'Menú de estilo',
    styleMenuSubtitle: 'Tema, vista simple, tipografía y tamaño de texto',
    tabAppearance: 'Apariencia',
    tabTypography: 'Tipografía',
    layoutModeTitle: 'Modo de vista',
    layoutFocused: 'Capítulos enfocados',
    layoutFocusedDesc: 'Una sección limpia a la vez (recomendado)',
    layoutScroll: 'Todo en una página',
    layoutScrollDesc: 'Desplazamiento continuo con índice rápido',
    colorThemeTitle: 'Tema de color',
    colorThemeHint: 'Pasa el cursor para previsualizar',
    done: 'Listo',
    resetAll: 'Restablecer',
    navBlessings: 'Bendiciones',
    navCard: 'Tarjeta',
    searchPlaceholder: 'Buscar capítulos, rezos, canciones…',
    searchNoResults: 'No se encontraron capítulos ni contenido.',
    searchClear: 'Limpiar búsqueda',
    searchChaptersHeading: 'Capítulos',
    searchContentHeading: 'Contenido relacionado',
    modeLabel: 'Nivel de vista',
    modeBeginner: 'Simple (Principiante)',
    modeBeginnerDesc: '4 capítulos esenciales con guía tranquila paso a paso',
    modeAdvanced: 'Avanzado (Experto)',
    modeAdvancedDesc: 'Los 9 capítulos, horarios Zmanim, 4 costumbres, tarjetas imprimibles y archivo musical',
    switchToAdvanced: 'Cambiar a modo Avanzado',
    switchToBeginner: 'Volver a modo Simple',
    beginnerEssentialsHeading: 'Empieza aquí — 4 esenciales de Jánuca',
    beginnerEssentialsSubtitle:
      'Todo lo necesario para encender la menorá, decir las bendiciones, escuchar música y jugar al dreidel.',
    advancedUnlockNote:
      '¿Buscas horarios locales (Zmanim), ritos (Nusaj), tarjetas imprimibles, recetas, reflexiones diarias o láminas para colorear?',
    chapters: {
      menorah: {
        title: 'Menorá interactiva',
        shortTitle: 'Menorá',
        subtitle: 'Enciende cada noche en orden halájico paso a paso.',
      },
      siddur: {
        title: 'Bendiciones y Rezos',
        shortTitle: 'Bendiciones',
        subtitle: 'Bendiciones, Hanerot Halalu, Salmo 30 y Maoz Tzur completo.',
      },
      card: {
        title: 'Tarjeta imprimible',
        shortTitle: 'Tarjeta',
        subtitle: 'Personaliza y descarga una tarjeta de doble cara.',
      },
      music: {
        title: 'Música de Jánuca',
        shortTitle: 'Música',
        subtitle: '4 mixes dance COLlive, nigunim de Jabad, clásicos yeshivish y SoundCloud.',
      },
      daily: {
        title: 'Ocho Días de Luz',
        shortTitle: 'Luz diaria',
        subtitle: 'Reflexiones jasídicas diarias y una acción práctica cada noche.',
      },
      family: {
        title: 'Dreidel, Historia y Trivia',
        shortTitle: 'Familia',
        subtitle: 'Juego de dreidel con caja de Tzedaká, historia ilustrada y trivia.',
      },
      kitchen: {
        title: 'Recetas de Jánuka',
        shortTitle: 'Cocina',
        subtitle: 'Tarjetas imprimibles de latkes, sufganiot y blintzes con temporizadores.',
      },
      coloring: {
        title: 'Libro para colorear',
        shortTitle: 'Colorear',
        subtitle: 'Colorea en pantalla o imprime láminas en blanco.',
      },
      contact: {
        title: 'Contacto y Descarga',
        shortTitle: 'Contacto',
        subtitle: 'Envía comentarios o descarga la aplicación.',
      },
    },
  },
  ru: {
    contentsLabel: 'Содержание',
    tableOfContents: 'Оглавление',
    contentsSubtitle: 'Выберите одну главу для спокойного и чистого просмотра.',
    overviewTitle: 'Главная и оглавление',
    overviewSubtitle: 'Вернуться к списку разделов',
    backToContents: 'Оглавление',
    allChapters: 'Разделы',
    previousChapter: 'Назад',
    nextChapter: 'Далее',
    openChapter: 'Открыть',
    styleButton: 'Стиль',
    styleMenuTitle: 'Меню стиля',
    styleMenuSubtitle: 'Тема, простой режим, шрифты и размер текста',
    tabAppearance: 'Оформление',
    tabTypography: 'Шрифты',
    layoutModeTitle: 'Режим страницы',
    layoutFocused: 'По главам',
    layoutFocusedDesc: 'Один чистый раздел за раз (рекомендуется)',
    layoutScroll: 'Всё на одной странице',
    layoutScrollDesc: 'Классическая прокрутка с быстрым переходом',
    colorThemeTitle: 'Цветовая тема',
    colorThemeHint: 'Наведите для предпросмотра',
    done: 'Готово',
    resetAll: 'Сбросить',
    navBlessings: 'Благословения',
    navCard: 'Карточка',
    searchPlaceholder: 'Поиск глав, молитв, песен…',
    searchNoResults: 'Подходящих глав и материалов не найдено.',
    searchClear: 'Очистить поиск',
    searchChaptersHeading: 'Главы',
    searchContentHeading: 'Найденные материалы',
    modeLabel: 'Режим сайта',
    modeBeginner: 'Простой (Новичок)',
    modeBeginnerDesc: '4 главных раздела со спокойным пошаговым руководством',
    modeAdvanced: 'Продвинутый (Эксперт)',
    modeAdvancedDesc: 'Все 9 разделов, зманим, 4 нусаха, карточки для печати и полный архив музыки',
    switchToAdvanced: 'Перейти в продвинутый режим',
    switchToBeginner: 'Вернуться в простой режим',
    beginnerEssentialsHeading: 'Начните здесь — 4 основы Хануки',
    beginnerEssentialsSubtitle:
      'Всё необходимое, чтобы зажечь менору, прочитать благословения, послушать музыку и поиграть в дрейдл.',
    advancedUnlockNote:
      'Нужны местное время зажигания (зманим), выбор нусаха, карточки для печати, рецепты, уроки на каждый день или раскраски?',
    chapters: {
      menorah: {
        title: 'Интерактивная менора',
        shortTitle: 'Менора',
        subtitle: 'Зажигайте свечи по порядку с пошаговой инструкцией.',
      },
      siddur: {
        title: 'Благословения и молитвы',
        shortTitle: 'Молитвы',
        subtitle: 'Благословения, Ханерот Халалу, Псалом 30 и полный Маоз Цур.',
      },
      card: {
        title: 'Карточка благословений',
        shortTitle: 'Карточка',
        subtitle: 'Создайте и скачайте двустороннюю карточку для печати.',
      },
      music: {
        title: 'Музыка Хануки',
        shortTitle: 'Музыка',
        subtitle: '4 танцевальных трека COLlive, нигуны Хабада, ешивные песни и SoundCloud.',
      },
      daily: {
        title: 'Восемь дней света',
        shortTitle: 'Свет дня',
        subtitle: 'Ежедневные хасидские уроки и одно доброе дело каждый вечер.',
      },
      family: {
        title: 'Дрейдл, история и викторина',
        shortTitle: 'Семья',
        subtitle: 'Игра в дрейдл с копилкой цдаки, история Хануки и семейная викторина.',
      },
      kitchen: {
        title: 'Кулинарные карточки Хануки',
        shortTitle: 'Кухня',
        subtitle: 'Рецепты латкес, суфганиёт и блинчиков для печати с таймерами.',
      },
      coloring: {
        title: 'Раскраски для детей',
        shortTitle: 'Раскраски',
        subtitle: 'Раскрашивайте на экране или печатайте чистые листы.',
      },
      contact: {
        title: 'Контакты и загрузка',
        shortTitle: 'Контакты',
        subtitle: 'Отправьте отзыв или скачайте приложение.',
      },
    },
  },
};

export function getNavigationCopy(lang: SiteLangId): NavigationCopy {
  return NAV_COPY[lang] ?? NAV_COPY.en;
}
