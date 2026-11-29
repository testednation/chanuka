export type InstrumentVoicing = 'clarinet' | 'piano' | 'accordion';
export type TempoMood = 'reflective' | 'traditional' | 'lively';

export interface NoteEvent {
  note: string | null; // e.g., 'C4', 'F#4', or null for rest
  beats: number;
  chord?: string[]; // optional accompaniment chord tones
  octaveShift?: number; // dynamic octave variation for multi-movement suites
  dynamics?: number; // 0.65..1.2 volume shading per movement
  sectionLabel?: string; // displayed in player as suite progresses
}

export interface ChabadTrack {
  id: string;
  title: string;
  hebrewTitle: string;
  category: string;
  baseBpm: number;
  defaultVoicing: InstrumentVoicing;
  origin: string;
  story: string;
  lyricsHebrew?: string;
  lyricsTranslit?: string;
  lyricsEnglish?: string;
  notes: NoteEvent[];
}

const NOTE_FREQS: Record<string, number> = {
  C3: 130.81,
  'C#3': 138.59,
  D3: 146.83,
  Eb3: 155.56,
  E3: 164.81,
  F3: 174.61,
  'F#3': 185.0,
  G3: 196.0,
  Ab3: 207.65,
  A3: 220.0,
  Bb3: 233.08,
  B3: 246.94,
  C4: 261.63,
  'C#4': 277.18,
  D4: 293.66,
  Eb4: 311.13,
  E4: 329.63,
  F4: 349.23,
  'F#4': 369.99,
  G4: 392.0,
  Ab4: 415.3,
  A4: 440.0,
  Bb4: 466.16,
  B4: 493.88,
  C5: 523.25,
  'C#5': 554.37,
  D5: 587.33,
  Eb5: 622.25,
  E5: 659.25,
  F5: 698.46,
  'F#5': 739.99,
  G5: 783.99,
  Ab5: 830.61,
  A5: 880.0,
  Bb5: 932.33,
  B5: 987.77,
  C6: 1046.5,
};

/**
 * Expands core musical themes (Section A + Section B + optional Interlude)
 * into a rich, evolving 5+ minute Chabad Farbrengen suite with distinct
 * movements: Opening Statement, Full Chorus, High Octave Variation,
 * Soulful Reflection, Joyful Farbrengen Build, and Grand Finale.
 */
function buildExtendedSuite(
  baseBpm: number,
  sectionA: NoteEvent[],
  sectionB: NoteEvent[],
  interlude?: NoteEvent[],
  targetMinutes = 5.45
): NoteEvent[] {
  const targetBeats = Math.ceil(baseBpm * targetMinutes);
  const midBridge = interlude && interlude.length > 0 ? interlude : sectionB;

  const movementTemplates: Array<{
    label: string;
    source: NoteEvent[];
    octaveShift: number;
    dynamics: number;
    addRestBeats?: number;
  }> = [
    { label: 'I. Opening Theme', source: sectionA, octaveShift: 0, dynamics: 0.85 },
    { label: 'I. Opening Answer', source: sectionB, octaveShift: 0, dynamics: 0.92 },
    { label: 'II. Full Ensemble Chorus', source: sectionA, octaveShift: 0, dynamics: 1.0 },
    { label: 'II. Rising Refrain', source: sectionB, octaveShift: 0, dynamics: 1.05 },
    { label: 'III. High Octave Solo', source: sectionA, octaveShift: 1, dynamics: 0.95 },
    { label: 'III. Joyful Response', source: sectionB, octaveShift: 0, dynamics: 1.05 },
    { label: 'IV. Reflective Interlude', source: midBridge, octaveShift: 0, dynamics: 0.78, addRestBeats: 1 },
    { label: 'V. Farbrengen Simcha', source: sectionA, octaveShift: 0, dynamics: 1.08 },
    { label: 'V. Soaring Chorus', source: sectionB, octaveShift: 1, dynamics: 1.0 },
    { label: 'VI. Deep Harmonies', source: sectionA, octaveShift: 0, dynamics: 0.9 },
    { label: 'VI. Celebratory Refrain', source: midBridge, octaveShift: 0, dynamics: 1.1 },
    { label: 'VII. Grand Finale', source: sectionA, octaveShift: 0, dynamics: 1.12 },
    { label: 'VII. Final Blessing Cadence', source: sectionB, octaveShift: 0, dynamics: 1.0, addRestBeats: 2 },
  ];

  const suite: NoteEvent[] = [];
  let totalBeats = 0;
  let templateIdx = 0;

  while (totalBeats < targetBeats) {
    const tpl = movementTemplates[templateIdx % movementTemplates.length];
    for (const ev of tpl.source) {
      suite.push({
        ...ev,
        octaveShift: tpl.octaveShift,
        dynamics: tpl.dynamics,
        sectionLabel: tpl.label,
      });
      totalBeats += ev.beats;
    }
    if (tpl.addRestBeats) {
      suite.push({
        note: null,
        beats: tpl.addRestBeats,
        sectionLabel: tpl.label,
      });
      totalBeats += tpl.addRestBeats;
    }
    templateIdx += 1;
  }

  // Ensure a clean, warm resolving cadence at the end
  const lastNote = [...sectionB].reverse().find((n) => n.note !== null);
  if (lastNote) {
    suite.push({
      note: lastNote.note,
      beats: 4,
      chord: lastNote.chord,
      octaveShift: 0,
      dynamics: 0.95,
      sectionLabel: 'Closing Cadence',
    });
  }

  return suite;
}

const RAW_TRACKS: Array<
  Omit<ChabadTrack, 'notes'> & {
    sectionA: NoteEvent[];
    sectionB: NoteEvent[];
    interlude?: NoteEvent[];
    targetMinutes?: number;
  }
> = [
  {
    id: 'haneirot-halalu',
    title: 'Haneirot Halalu (Extended Suite)',
    hebrewTitle: 'הַנֵּרוֹת הַלָּלוּ',
    category: 'Chabad Lighting Melody',
    baseBpm: 96,
    defaultVoicing: 'clarinet',
    origin: 'Traditional Chabad Chanukah Melody',
    story:
      'Sung warmly right after kindling the Menorah, this extended Chabad suite carries you through the peaceful minutes of gazing at the flames, moving gently between heartfelt reflection and uplifting gratitude.',
    lyricsHebrew:
      'הַנֵּרוֹת הַלָּלוּ אָנוּ מַדְלִיקִין עַל הַנִּסִּים וְעַל הַפֻּרְקָן וְעַל הַגְּבוּרוֹת וְעַל הַתְּשׁוּעוֹת...',
    lyricsTranslit:
      'Ha-nei-rot ha-la-lu a-nu mad-li-kin, al ha-ni-sim ve-al ha-pur-kan, ve-al ha-ge-vu-rot ve-al ha-te-shu-ot...',
    lyricsEnglish:
      'We kindle these lights for the miracles, the deliverances, the mighty deeds, and the salvations...',
    targetMinutes: 5.5,
    sectionA: [
      { note: 'D4', beats: 1, chord: ['D3', 'F3', 'A3'] },
      { note: 'F4', beats: 1 },
      { note: 'A4', beats: 1.5, chord: ['D3', 'A3'] },
      { note: 'G4', beats: 0.5 },
      { note: 'F4', beats: 1, chord: ['D3', 'F3', 'A3'] },
      { note: 'E4', beats: 1 },
      { note: 'D4', beats: 2, chord: ['D3', 'F3', 'A3'] },
      { note: 'F4', beats: 1, chord: ['G3', 'Bb3', 'D4'] },
      { note: 'G4', beats: 1 },
      { note: 'A4', beats: 1.5, chord: ['A3', 'C#4', 'E4'] },
      { note: 'Bb4', beats: 0.5 },
      { note: 'A4', beats: 1, chord: ['A3', 'E4'] },
      { note: 'G4', beats: 1 },
      { note: 'F4', beats: 1, chord: ['D3', 'F3', 'A3'] },
      { note: 'E4', beats: 1 },
    ],
    sectionB: [
      { note: 'A4', beats: 1, chord: ['D3', 'F3', 'A3'] },
      { note: 'D5', beats: 1.5 },
      { note: 'C5', beats: 0.5 },
      { note: 'Bb4', beats: 1, chord: ['G3', 'Bb3', 'D4'] },
      { note: 'A4', beats: 1 },
      { note: 'G4', beats: 1, chord: ['C3', 'E3', 'G3'] },
      { note: 'A4', beats: 1 },
      { note: 'F4', beats: 2, chord: ['F3', 'A3', 'C4'] },
      { note: 'G4', beats: 1, chord: ['G3', 'Bb3', 'D4'] },
      { note: 'F4', beats: 1 },
      { note: 'E4', beats: 1, chord: ['A3', 'C#4', 'E4'] },
      { note: 'F4', beats: 0.5 },
      { note: 'G4', beats: 0.5 },
      { note: 'F4', beats: 1, chord: ['D3', 'F3', 'A3'] },
      { note: 'E4', beats: 1 },
      { note: 'D4', beats: 2, chord: ['D3', 'F3', 'A3'] },
    ],
    interlude: [
      { note: 'A4', beats: 0.5, chord: ['A3', 'E4'] },
      { note: 'A4', beats: 0.5 },
      { note: 'Bb4', beats: 1 },
      { note: 'A4', beats: 1, chord: ['D3', 'F3', 'A3'] },
      { note: 'G4', beats: 1 },
      { note: 'F4', beats: 1, chord: ['G3', 'Bb3', 'D4'] },
      { note: 'G4', beats: 1 },
      { note: 'A4', beats: 2, chord: ['A3', 'C#4', 'E4'] },
      { note: 'G4', beats: 1, chord: ['G3', 'Bb3', 'D4'] },
      { note: 'F4', beats: 1 },
      { note: 'E4', beats: 1, chord: ['A3', 'C#4', 'E4'] },
      { note: 'C#4', beats: 1 },
      { note: 'D4', beats: 3, chord: ['D3', 'F3', 'A3'] },
      { note: null, beats: 1 },
    ],
  },
  {
    id: 'maoz-tzur',
    title: 'Maoz Tzur (Complete 6-Stanza Suite)',
    hebrewTitle: 'מָעוֹז צוּר יְשׁוּעָתִי',
    category: 'Classic Chanukah Hymn',
    baseBpm: 108,
    defaultVoicing: 'piano',
    origin: 'Traditional Ashkenazi & Chabad Hymn',
    story:
      'Composed in the 13th century, Maoz Tzur recounts the great deliverances of Jewish history across six stanzas. This full-length arrangement gives space to sing every single verse beside the menorah.',
    lyricsHebrew:
      'מָעוֹז צוּר יְשׁוּעָתִי לְךָ נָאֶה לְשַׁבֵּחַ, תִּכּוֹן בֵּית תְּפִלָּתִי וְשָׁם תּוֹדָה נְזַבֵּחַ.',
    lyricsTranslit:
      'Ma-oz tzur ye-shu-a-ti le-cha na-eh le-sha-bei-ach, ti-kon beit te-fi-la-ti ve-sham to-dah ne-za-bei-ach.',
    lyricsEnglish:
      'Mighty Rock of my salvation, to praise You is a delight. Restore my House of Prayer, and there we will offer thanksgiving.',
    targetMinutes: 5.6,
    sectionA: [
      { note: 'C4', beats: 1, chord: ['C3', 'E3', 'G3'] },
      { note: 'G3', beats: 1 },
      { note: 'C4', beats: 1, chord: ['C3', 'E3', 'G3'] },
      { note: 'F4', beats: 1, chord: ['F3', 'A3', 'C4'] },
      { note: 'E4', beats: 1, chord: ['C3', 'E3', 'G3'] },
      { note: 'D4', beats: 1, chord: ['G3', 'B3', 'D4'] },
      { note: 'C4', beats: 2, chord: ['C3', 'E3', 'G3'] },
      { note: 'G4', beats: 1, chord: ['C3', 'E3', 'G3'] },
      { note: 'A4', beats: 1, chord: ['F3', 'A3', 'C4'] },
      { note: 'D4', beats: 1, chord: ['G3', 'B3', 'D4'] },
      { note: 'E4', beats: 0.5 },
      { note: 'F4', beats: 0.5 },
      { note: 'E4', beats: 1, chord: ['C3', 'E3', 'G3'] },
      { note: 'D4', beats: 1, chord: ['G3', 'B3', 'D4'] },
      { note: 'C4', beats: 2, chord: ['C3', 'E3', 'G3'] },
    ],
    sectionB: [
      { note: 'G4', beats: 1, chord: ['G3', 'B3', 'D4'] },
      { note: 'G4', beats: 1 },
      { note: 'A4', beats: 1, chord: ['F3', 'A3', 'C4'] },
      { note: 'E4', beats: 1, chord: ['C3', 'E3', 'G3'] },
      { note: 'F4', beats: 1, chord: ['F3', 'A3', 'C4'] },
      { note: 'G4', beats: 1, chord: ['C3', 'E3', 'G3'] },
      { note: 'F4', beats: 0.5 },
      { note: 'E4', beats: 0.5 },
      { note: 'D4', beats: 2, chord: ['G3', 'B3', 'D4'] },
      { note: 'G4', beats: 1, chord: ['C3', 'E3', 'G3'] },
      { note: 'A4', beats: 1, chord: ['F3', 'A3', 'C4'] },
      { note: 'B4', beats: 1, chord: ['G3', 'B3', 'D4'] },
      { note: 'C5', beats: 1, chord: ['C3', 'E3', 'G3'] },
      { note: 'B4', beats: 1, chord: ['G3', 'B3', 'D4'] },
      { note: 'A4', beats: 1, chord: ['F3', 'A3', 'C4'] },
      { note: 'G4', beats: 2, chord: ['C3', 'E3', 'G3'] },
      { note: 'A4', beats: 1, chord: ['F3', 'A3', 'C4'] },
      { note: 'G4', beats: 1, chord: ['C3', 'E3', 'G3'] },
      { note: 'F4', beats: 1, chord: ['F3', 'A3', 'C4'] },
      { note: 'E4', beats: 1, chord: ['C3', 'E3', 'G3'] },
      { note: 'D4', beats: 1, chord: ['G3', 'B3', 'D4'] },
      { note: 'C4', beats: 3, chord: ['C3', 'E3', 'G3'] },
    ],
  },
  {
    id: 'didan-notzach',
    title: 'Didan Notzach (Victory Niggun)',
    hebrewTitle: 'דִּידַן נָצַח',
    category: 'Chabad Victory Niggun',
    baseBpm: 122,
    defaultVoicing: 'accordion',
    origin: 'Chabad-Lubavitch Victory Niggun',
    story:
      'Meaning "Victory is Ours," this spirited Chabad niggun celebrates spiritual triumph, light overcoming darkness, and the joyous strength of the Maccabees and Chassidic heritage.',
    lyricsHebrew: 'דִּידַן נָצַח! אָי-יָי-יָי-יָי-יָי...',
    lyricsTranslit: 'Di-dan no-tzach! Ai-yai-yai-yai-yai...',
    lyricsEnglish: 'The victory is ours! (Joyful wordless Chabad chorus)',
    targetMinutes: 5.4,
    sectionA: [
      { note: 'D4', beats: 0.5, chord: ['D3', 'F3', 'A3'] },
      { note: 'F4', beats: 0.5 },
      { note: 'A4', beats: 1, chord: ['D3', 'F3', 'A3'] },
      { note: 'A4', beats: 1 },
      { note: 'A4', beats: 0.5, chord: ['D3', 'F3', 'A3'] },
      { note: 'Bb4', beats: 0.5 },
      { note: 'A4', beats: 1 },
      { note: 'G4', beats: 1, chord: ['G3', 'Bb3', 'D4'] },
      { note: 'F4', beats: 0.5 },
      { note: 'G4', beats: 0.5 },
      { note: 'A4', beats: 1, chord: ['A3', 'C#4', 'E4'] },
      { note: 'E4', beats: 1 },
      { note: 'F4', beats: 1, chord: ['D3', 'F3', 'A3'] },
      { note: 'D4', beats: 1 },
      { note: 'D4', beats: 0.5, chord: ['D3', 'F3', 'A3'] },
      { note: 'F4', beats: 0.5 },
      { note: 'A4', beats: 1 },
      { note: 'D5', beats: 1, chord: ['D3', 'F3', 'A3'] },
      { note: 'D5', beats: 1 },
      { note: 'C5', beats: 0.5, chord: ['G3', 'Bb3', 'D4'] },
      { note: 'Bb4', beats: 0.5 },
      { note: 'A4', beats: 1 },
      { note: 'G4', beats: 1, chord: ['A3', 'C#4', 'E4'] },
      { note: 'A4', beats: 1 },
      { note: 'D5', beats: 2, chord: ['D3', 'F3', 'A3'] },
    ],
    sectionB: [
      { note: 'F5', beats: 1, chord: ['F3', 'A3', 'C4'] },
      { note: 'E5', beats: 0.5 },
      { note: 'D5', beats: 0.5 },
      { note: 'C5', beats: 1, chord: ['C3', 'E3', 'G3'] },
      { note: 'D5', beats: 1 },
      { note: 'Bb4', beats: 1, chord: ['G3', 'Bb3', 'D4'] },
      { note: 'C5', beats: 0.5 },
      { note: 'Bb4', beats: 0.5 },
      { note: 'A4', beats: 2, chord: ['D3', 'F3', 'A3'] },
      { note: 'G4', beats: 0.5, chord: ['G3', 'Bb3', 'D4'] },
      { note: 'A4', beats: 0.5 },
      { note: 'Bb4', beats: 1 },
      { note: 'A4', beats: 0.5, chord: ['A3', 'C#4', 'E4'] },
      { note: 'G4', beats: 0.5 },
      { note: 'F4', beats: 0.5 },
      { note: 'E4', beats: 0.5 },
      { note: 'D4', beats: 2, chord: ['D3', 'F3', 'A3'] },
      { note: 'A4', beats: 0.5, chord: ['A3', 'C#4', 'E4'] },
      { note: 'E4', beats: 0.5 },
      { note: 'D4', beats: 2, chord: ['D3', 'F3', 'A3'] },
    ],
  },
  {
    id: 'nye-zhuritze',
    title: 'Nye Zhuritze Chloptzi',
    hebrewTitle: 'נֶיע זְ׳וּרִיצֶע כְּלוֹפְּצִי',
    category: 'Chabad Farbrengen Niggun',
    baseBpm: 114,
    defaultVoicing: 'clarinet',
    origin: 'Chabad Niggun — Lubavitch Heritage',
    story:
      'A classic, heart-lifting Chabad farbrengen melody taught by the Rebbe. Its joyful message reminds travelers on life’s road never to worry or lose spirit, for we are heading toward warmth and light.',
    lyricsHebrew: 'נֶיע זְ׳וּרִיצֶע כְּלוֹפְּצִי, וָואס מִיר וֶועלֶען טָאן...',
    lyricsTranslit: 'Nye zhu-ri-tze chlo-ptzi, vos mir ve-len ton — mir fo-ren kein Lu-ba-vitch!',
    lyricsEnglish: 'Do not worry, friends, about what lies ahead — we are journeying home with joy!',
    targetMinutes: 5.5,
    sectionA: [
      { note: 'E4', beats: 0.5, chord: ['E3', 'G3', 'B3'] },
      { note: 'G4', beats: 0.5 },
      { note: 'B4', beats: 1, chord: ['E3', 'G3', 'B3'] },
      { note: 'B4', beats: 0.5 },
      { note: 'A4', beats: 0.5 },
      { note: 'G4', beats: 1, chord: ['E3', 'G3', 'B3'] },
      { note: 'F#4', beats: 1, chord: ['B3', 'Eb4', 'F#4'] },
      { note: 'G4', beats: 1, chord: ['E3', 'G3', 'B3'] },
      { note: 'E4', beats: 1 },
      { note: 'E4', beats: 0.5, chord: ['A3', 'C4', 'E4'] },
      { note: 'A4', beats: 0.5 },
      { note: 'C5', beats: 1 },
      { note: 'C5', beats: 0.5 },
      { note: 'B4', beats: 0.5 },
      { note: 'A4', beats: 1, chord: ['A3', 'C4', 'E4'] },
      { note: 'G4', beats: 1, chord: ['E3', 'G3', 'B3'] },
      { note: 'F#4', beats: 2, chord: ['B3', 'Eb4', 'F#4'] },
    ],
    sectionB: [
      { note: 'B4', beats: 1, chord: ['E3', 'G3', 'B3'] },
      { note: 'E5', beats: 1 },
      { note: 'D5', beats: 0.5, chord: ['G3', 'B3', 'D4'] },
      { note: 'C5', beats: 0.5 },
      { note: 'B4', beats: 1 },
      { note: 'A4', beats: 1, chord: ['A3', 'C4', 'E4'] },
      { note: 'C5', beats: 1 },
      { note: 'B4', beats: 1, chord: ['E3', 'G3', 'B3'] },
      { note: 'G4', beats: 1 },
      { note: 'A4', beats: 0.5, chord: ['A3', 'C4', 'E4'] },
      { note: 'G4', beats: 0.5 },
      { note: 'F#4', beats: 1, chord: ['B3', 'Eb4', 'F#4'] },
      { note: 'G4', beats: 0.5 },
      { note: 'F#4', beats: 0.5 },
      { note: 'E4', beats: 2, chord: ['E3', 'G3', 'B3'] },
    ],
    interlude: [
      { note: 'G4', beats: 1, chord: ['G3', 'B3', 'D4'] },
      { note: 'B4', beats: 1 },
      { note: 'D5', beats: 1.5, chord: ['G3', 'B3', 'D4'] },
      { note: 'C5', beats: 0.5 },
      { note: 'B4', beats: 1, chord: ['E3', 'G3', 'B3'] },
      { note: 'A4', beats: 1, chord: ['A3', 'C4', 'E4'] },
      { note: 'F#4', beats: 1, chord: ['B3', 'Eb4', 'F#4'] },
      { note: 'E4', beats: 3, chord: ['E3', 'G3', 'B3'] },
    ],
  },
  {
    id: 'ufaratzta',
    title: 'Ufaratzta (Spread the Light Outward)',
    hebrewTitle: 'וּפָרַצְתָּ יָמָּה וָקֵדְמָה',
    category: 'Chabad Outreach Anthem',
    baseBpm: 124,
    defaultVoicing: 'accordion',
    origin: 'Chabad-Lubavitch Classic Anthem',
    story:
      'Based on G-d’s blessing to Jacob—"You shall spread outward to the west, east, north, and south"—this infectious Chabad anthem captures the spirit of public menorahs shining in every corner of the globe.',
    lyricsHebrew: 'וּפָרַצְתָּ יָמָּה וָקֵדְמָה וְצָפוֹנָה וָנֶגְבָּה!',
    lyricsTranslit: 'U-fa-ratz-ta ya-mah va-keid-mah, ve-tza-fo-nah va-neg-bah!',
    lyricsEnglish: 'And you shall spread outward to the west, the east, the north, and the south!',
    targetMinutes: 5.5,
    sectionA: [
      { note: 'D4', beats: 0.5, chord: ['D3', 'F3', 'A3'] },
      { note: 'F4', beats: 0.5 },
      { note: 'A4', beats: 1, chord: ['D3', 'F3', 'A3'] },
      { note: 'A4', beats: 0.5 },
      { note: 'G4', beats: 0.5 },
      { note: 'F4', beats: 1, chord: ['D3', 'F3', 'A3'] },
      { note: 'G4', beats: 1, chord: ['G3', 'Bb3', 'D4'] },
      { note: 'A4', beats: 1, chord: ['A3', 'C#4', 'E4'] },
      { note: 'F4', beats: 0.5 },
      { note: 'E4', beats: 0.5 },
      { note: 'D4', beats: 2, chord: ['D3', 'F3', 'A3'] },
      { note: 'A4', beats: 0.5, chord: ['F3', 'A3', 'C4'] },
      { note: 'Bb4', beats: 0.5 },
      { note: 'C5', beats: 1 },
      { note: 'C5', beats: 0.5 },
      { note: 'Bb4', beats: 0.5 },
      { note: 'A4', beats: 1, chord: ['F3', 'A3', 'C4'] },
      { note: 'G4', beats: 1, chord: ['C3', 'E3', 'G3'] },
      { note: 'A4', beats: 2, chord: ['A3', 'C#4', 'E4'] },
    ],
    sectionB: [
      { note: 'D5', beats: 1, chord: ['D3', 'F3', 'A3'] },
      { note: 'D5', beats: 0.5 },
      { note: 'C5', beats: 0.5 },
      { note: 'Bb4', beats: 1, chord: ['G3', 'Bb3', 'D4'] },
      { note: 'Bb4', beats: 1 },
      { note: 'C5', beats: 1, chord: ['C3', 'E3', 'G3'] },
      { note: 'C5', beats: 0.5 },
      { note: 'Bb4', beats: 0.5 },
      { note: 'A4', beats: 2, chord: ['F3', 'A3', 'C4'] },
      { note: 'Bb4', beats: 1, chord: ['G3', 'Bb3', 'D4'] },
      { note: 'A4', beats: 0.5 },
      { note: 'G4', beats: 0.5 },
      { note: 'F4', beats: 1, chord: ['D3', 'F3', 'A3'] },
      { note: 'E4', beats: 1, chord: ['A3', 'C#4', 'E4'] },
      { note: 'D4', beats: 2, chord: ['D3', 'F3', 'A3'] },
    ],
  },
  {
    id: 'tzama-lecha',
    title: 'Tzama Lecha Nafshi',
    hebrewTitle: 'צָמְאָה לְךָ נַפְשִׁי',
    category: 'Chabad Farbrengen Classic',
    baseBpm: 112,
    defaultVoicing: 'clarinet',
    origin: 'Chabad-Lubavitch Niggun (Psalm 63)',
    story:
      'Set to King David’s verse "My soul thirsts for You," this celebrated Chabad melody begins with quiet yearning and rises into joyous, hand-clapping celebration around the Chanukah table.',
    lyricsHebrew: 'צָמְאָה לְךָ נַפְשִׁי, כָּמַהּ לְךָ בְשָׂרִי, בְּאֶרֶץ צִיָּה וְעָיֵף בְּלִי מָיִם.',
    lyricsTranslit: 'Tza-me-ah le-cha naf-shi, ka-mah le-cha ve-sa-ri, be-e-retz tzi-yah ve-a-yeif be-li ma-yim.',
    lyricsEnglish: 'My soul thirsts for You, my flesh longs for You, in a dry and weary land without water.',
    targetMinutes: 5.6,
    sectionA: [
      { note: 'C4', beats: 1, chord: ['C3', 'Eb3', 'G3'] },
      { note: 'Eb4', beats: 1 },
      { note: 'G4', beats: 1.5, chord: ['C3', 'Eb3', 'G3'] },
      { note: 'F4', beats: 0.5 },
      { note: 'Eb4', beats: 1, chord: ['C3', 'Eb3', 'G3'] },
      { note: 'D4', beats: 1, chord: ['G3', 'B3', 'D4'] },
      { note: 'C4', beats: 2, chord: ['C3', 'Eb3', 'G3'] },
      { note: 'G4', beats: 1, chord: ['C3', 'Eb3', 'G3'] },
      { note: 'Ab4', beats: 1, chord: ['F3', 'Ab3', 'C4'] },
      { note: 'G4', beats: 1, chord: ['C3', 'Eb3', 'G3'] },
      { note: 'F4', beats: 1, chord: ['F3', 'Ab3', 'C4'] },
      { note: 'Eb4', beats: 1, chord: ['C3', 'Eb3', 'G3'] },
      { note: 'D4', beats: 1, chord: ['G3', 'B3', 'D4'] },
      { note: 'C4', beats: 2, chord: ['C3', 'Eb3', 'G3'] },
    ],
    sectionB: [
      { note: 'G4', beats: 1, chord: ['C3', 'Eb3', 'G3'] },
      { note: 'C5', beats: 1 },
      { note: 'C5', beats: 1, chord: ['C3', 'Eb3', 'G3'] },
      { note: 'Bb4', beats: 1, chord: ['Bb3', 'D4', 'F4'] },
      { note: 'Ab4', beats: 1, chord: ['F3', 'Ab3', 'C4'] },
      { note: 'G4', beats: 1, chord: ['C3', 'Eb3', 'G3'] },
      { note: 'F4', beats: 2, chord: ['F3', 'Ab3', 'C4'] },
      { note: 'F4', beats: 1, chord: ['F3', 'Ab3', 'C4'] },
      { note: 'Ab4', beats: 1 },
      { note: 'G4', beats: 1, chord: ['C3', 'Eb3', 'G3'] },
      { note: 'F4', beats: 0.5 },
      { note: 'Eb4', beats: 0.5 },
      { note: 'D4', beats: 1, chord: ['G3', 'B3', 'D4'] },
      { note: 'G4', beats: 1 },
      { note: 'C4', beats: 2, chord: ['C3', 'Eb3', 'G3'] },
    ],
  },
  {
    id: 'yevanim',
    title: 'Yevanim Nikbetzu Alai',
    hebrewTitle: 'יְוָנִים נִקְבְּצוּ עָלַי',
    category: 'Chanukah Song of Triumph',
    baseBpm: 118,
    defaultVoicing: 'accordion',
    origin: 'Chassidic Chanukah Melody',
    story:
      'Set to the fifth stanza of Maoz Tzur, this energetic melody is sung in yeshivot and homes across the world as families dance around the menorah celebrating the victory of the Hasmoneans.',
    lyricsHebrew:
      'יְוָנִים נִקְבְּצוּ עָלַי אֲזַי בִּימֵי חַשְׁמַנִּים, וּמִנּוֹתַר קַנְקַנִּים נַעֲשָׂה נֵס לַשּׁוֹשַׁנִּים.',
    lyricsTranslit:
      'Ye-va-nim nik-be-tzu a-lai a-zai bi-mei Chash-ma-nim, u-mi-no-tar kan-ka-nim na-a-sah nes la-sho-sha-nim.',
    lyricsEnglish:
      'In the days of the Hasmoneans, from the one remaining flask a miracle was wrought for the roses.',
    targetMinutes: 5.4,
    sectionA: [
      { note: 'A4', beats: 1, chord: ['D3', 'F3', 'A3'] },
      { note: 'A4', beats: 0.5 },
      { note: 'G4', beats: 0.5 },
      { note: 'F4', beats: 1, chord: ['D3', 'F3', 'A3'] },
      { note: 'E4', beats: 1 },
      { note: 'D4', beats: 1, chord: ['D3', 'F3', 'A3'] },
      { note: 'F4', beats: 1 },
      { note: 'A4', beats: 2, chord: ['A3', 'C#4', 'E4'] },
      { note: 'Bb4', beats: 1, chord: ['G3', 'Bb3', 'D4'] },
      { note: 'A4', beats: 0.5 },
      { note: 'G4', beats: 0.5 },
      { note: 'F4', beats: 1, chord: ['D3', 'F3', 'A3'] },
      { note: 'G4', beats: 1 },
      { note: 'E4', beats: 2, chord: ['A3', 'C#4', 'E4'] },
      { note: 'A4', beats: 1, chord: ['A3', 'C#4', 'E4'] },
      { note: 'C#4', beats: 1 },
    ],
    sectionB: [
      { note: 'D5', beats: 1, chord: ['D3', 'F3', 'A3'] },
      { note: 'D5', beats: 1 },
      { note: 'C5', beats: 0.5, chord: ['F3', 'A3', 'C4'] },
      { note: 'D5', beats: 0.5 },
      { note: 'E5', beats: 1 },
      { note: 'D5', beats: 1, chord: ['G3', 'Bb3', 'D4'] },
      { note: 'C5', beats: 1 },
      { note: 'Bb4', beats: 1, chord: ['G3', 'Bb3', 'D4'] },
      { note: 'A4', beats: 1, chord: ['D3', 'F3', 'A3'] },
      { note: 'G4', beats: 1, chord: ['G3', 'Bb3', 'D4'] },
      { note: 'F4', beats: 0.5 },
      { note: 'G4', beats: 0.5 },
      { note: 'A4', beats: 1, chord: ['A3', 'C#4', 'E4'] },
      { note: 'E4', beats: 1 },
      { note: 'D4', beats: 3, chord: ['D3', 'F3', 'A3'] },
      { note: null, beats: 1 },
    ],
  },
  {
    id: 'al-hanissim',
    title: 'Al Hanissim (For the Miracles)',
    hebrewTitle: 'עַל הַנִּסִּים וְעַל הַפֻּרְקָן',
    category: 'Chanukah Thanksgiving Melody',
    baseBpm: 110,
    defaultVoicing: 'piano',
    origin: 'Traditional Chassidic Chanukah Song',
    story:
      'Taken from the special Chanukah thanksgiving prayer recited in Amidah and Grace After Meals, celebrating how the few overcame the many and pure oil illuminated the Temple.',
    lyricsHebrew:
      'עַל הַנִּסִּים וְעַל הַפֻּרְקָן וְעַל הַגְּבוּרוֹת וְעַל הַתְּשׁוּעוֹת שֶׁעָשִׂיתָ לַאֲבוֹתֵינוּ.',
    lyricsTranslit:
      'Al ha-ni-sim ve-al ha-pur-kan ve-al ha-ge-vu-rot ve-al ha-te-shu-ot she-a-si-ta la-a-vo-tei-nu.',
    lyricsEnglish:
      'We thank You for the miracles, the redemption, the mighty deeds, and the salvations You wrought for our ancestors.',
    targetMinutes: 5.5,
    sectionA: [
      { note: 'E4', beats: 1, chord: ['E3', 'G3', 'B3'] },
      { note: 'G4', beats: 1 },
      { note: 'B4', beats: 1.5, chord: ['E3', 'G3', 'B3'] },
      { note: 'A4', beats: 0.5 },
      { note: 'G4', beats: 1, chord: ['E3', 'G3', 'B3'] },
      { note: 'F#4', beats: 1, chord: ['B3', 'Eb4', 'F#4'] },
      { note: 'E4', beats: 2, chord: ['E3', 'G3', 'B3'] },
      { note: 'A4', beats: 1, chord: ['A3', 'C4', 'E4'] },
      { note: 'B4', beats: 1 },
      { note: 'C5', beats: 1.5, chord: ['A3', 'C4', 'E4'] },
      { note: 'B4', beats: 0.5 },
      { note: 'A4', beats: 1, chord: ['A3', 'C4', 'E4'] },
      { note: 'G4', beats: 1, chord: ['E3', 'G3', 'B3'] },
      { note: 'F#4', beats: 2, chord: ['B3', 'Eb4', 'F#4'] },
    ],
    sectionB: [
      { note: 'B4', beats: 1, chord: ['E3', 'G3', 'B3'] },
      { note: 'E5', beats: 1 },
      { note: 'E5', beats: 1, chord: ['E3', 'G3', 'B3'] },
      { note: 'D5', beats: 1, chord: ['G3', 'B3', 'D4'] },
      { note: 'C5', beats: 1, chord: ['C3', 'E3', 'G3'] },
      { note: 'B4', beats: 1, chord: ['E3', 'G3', 'B3'] },
      { note: 'A4', beats: 2, chord: ['A3', 'C4', 'E4'] },
      { note: 'G4', beats: 1, chord: ['E3', 'G3', 'B3'] },
      { note: 'A4', beats: 1, chord: ['A3', 'C4', 'E4'] },
      { note: 'B4', beats: 1, chord: ['E3', 'G3', 'B3'] },
      { note: 'G4', beats: 1 },
      { note: 'F#4', beats: 1, chord: ['B3', 'Eb4', 'F#4'] },
      { note: 'E4', beats: 3, chord: ['E3', 'G3', 'B3'] },
    ],
  },
  {
    id: 'sivivon',
    title: 'Sivivon Sov Sov Sov (Family Mix)',
    hebrewTitle: 'סְבִיבוֹן סוֹב סוֹב סוֹב',
    category: 'Family & Kids Favorite',
    baseBpm: 126,
    defaultVoicing: 'piano',
    origin: 'Beloved Chanukah Dreidel Song',
    story:
      'An extended joyful dreidel suite designed for family game nights—keep the music playing for over five minutes while children spin the Sevivon and count Chanukah Gelt!',
    lyricsHebrew:
      'סְבִיבוֹן סוֹב סוֹב סוֹב, חֲנֻכָּה הוּא חַג טוֹב. חֲנֻכָּה הוּא חַג טוֹב, סְבִיבוֹן סוֹב סוֹב סוֹב!',
    lyricsTranslit:
      'Se-vi-von sov sov sov, Cha-nu-kah hu chag tov! Cha-nu-kah hu chag tov, se-vi-von sov sov sov!',
    lyricsEnglish:
      'Dreidel, spin, spin, spin! Chanukah is a joyous holiday. A great miracle happened there!',
    targetMinutes: 5.4,
    sectionA: [
      { note: 'A4', beats: 0.5, chord: ['D3', 'F3', 'A3'] },
      { note: 'A4', beats: 0.5 },
      { note: 'A4', beats: 1 },
      { note: 'G4', beats: 0.5, chord: ['G3', 'Bb3', 'D4'] },
      { note: 'F4', beats: 0.5 },
      { note: 'E4', beats: 1, chord: ['A3', 'C#4', 'E4'] },
      { note: 'F4', beats: 0.5, chord: ['D3', 'F3', 'A3'] },
      { note: 'F4', beats: 0.5 },
      { note: 'F4', beats: 1 },
      { note: 'E4', beats: 0.5, chord: ['A3', 'C#4', 'E4'] },
      { note: 'D4', beats: 0.5 },
      { note: 'D4', beats: 1, chord: ['D3', 'F3', 'A3'] },
      { note: 'D4', beats: 0.5, chord: ['D3', 'F3', 'A3'] },
      { note: 'E4', beats: 0.5 },
      { note: 'F4', beats: 1 },
      { note: 'G4', beats: 0.5, chord: ['G3', 'Bb3', 'D4'] },
      { note: 'F4', beats: 0.5 },
      { note: 'E4', beats: 1, chord: ['A3', 'C#4', 'E4'] },
      { note: 'F4', beats: 0.5, chord: ['D3', 'F3', 'A3'] },
      { note: 'G4', beats: 0.5 },
      { note: 'A4', beats: 1 },
      { note: 'E4', beats: 0.5, chord: ['A3', 'C#4', 'E4'] },
      { note: 'D4', beats: 0.5 },
      { note: 'D4', beats: 1, chord: ['D3', 'F3', 'A3'] },
    ],
    sectionB: [
      { note: 'A4', beats: 1, chord: ['F3', 'A3', 'C4'] },
      { note: 'C5', beats: 1 },
      { note: 'Bb4', beats: 1, chord: ['G3', 'Bb3', 'D4'] },
      { note: 'A4', beats: 1 },
      { note: 'G4', beats: 1, chord: ['C3', 'E3', 'G3'] },
      { note: 'Bb4', beats: 1 },
      { note: 'A4', beats: 2, chord: ['D3', 'F3', 'A3'] },
      { note: 'A4', beats: 1, chord: ['D3', 'F3', 'A3'] },
      { note: 'G4', beats: 0.5 },
      { note: 'F4', beats: 0.5 },
      { note: 'E4', beats: 1, chord: ['A3', 'C#4', 'E4'] },
      { note: 'F4', beats: 0.5 },
      { note: 'E4', beats: 0.5 },
      { note: 'D4', beats: 2, chord: ['D3', 'F3', 'A3'] },
    ],
  },
  {
    id: 'niggun-simcha',
    title: 'Niggun Simcha (Wordless Joy)',
    hebrewTitle: 'נִגּוּן שִׂמְחָה',
    category: 'Chassidic Dance Niggun',
    baseBpm: 118,
    defaultVoicing: 'clarinet',
    origin: 'Chabad Niggunim Repertoire',
    story:
      'In Chabad tradition, a wordless niggun reaches deeper than speech. Because it has no words to limit its meaning, every listener pours their own gratitude and joy directly into the melody.',
    lyricsHebrew: 'לָא-לָא-לָא, אָי-יָי-יָי...',
    lyricsTranslit: 'Wordless Chabad Niggun — sung freely with heart and clapping.',
    lyricsEnglish:
      'Words are the pen of the mind; melody is the pen of the soul. — Rabbi Schneur Zalman of Liadi',
    targetMinutes: 5.5,
    sectionA: [
      { note: 'E4', beats: 1, chord: ['E3', 'Ab3', 'B3'] },
      { note: 'F4', beats: 0.5 },
      { note: 'Ab4', beats: 0.5 },
      { note: 'B4', beats: 1, chord: ['E3', 'Ab3', 'B3'] },
      { note: 'A4', beats: 1, chord: ['A3', 'C4', 'E4'] },
      { note: 'Ab4', beats: 0.5, chord: ['E3', 'Ab3', 'B3'] },
      { note: 'F4', beats: 0.5 },
      { note: 'E4', beats: 2 },
      { note: 'E4', beats: 0.5, chord: ['A3', 'C4', 'E4'] },
      { note: 'A4', beats: 0.5 },
      { note: 'C5', beats: 1 },
      { note: 'B4', beats: 0.5, chord: ['E3', 'Ab3', 'B3'] },
      { note: 'A4', beats: 0.5 },
      { note: 'Ab4', beats: 1 },
      { note: 'F4', beats: 1, chord: ['D3', 'F3', 'A3'] },
      { note: 'E4', beats: 2, chord: ['E3', 'Ab3', 'B3'] },
    ],
    sectionB: [
      { note: 'B4', beats: 1, chord: ['E3', 'Ab3', 'B3'] },
      { note: 'C5', beats: 0.5 },
      { note: 'B4', beats: 0.5 },
      { note: 'A4', beats: 1, chord: ['A3', 'C4', 'E4'] },
      { note: 'Ab4', beats: 1, chord: ['E3', 'Ab3', 'B3'] },
      { note: 'F4', beats: 0.5, chord: ['D3', 'F3', 'A3'] },
      { note: 'Ab4', beats: 0.5 },
      { note: 'A4', beats: 1, chord: ['A3', 'C4', 'E4'] },
      { note: 'B4', beats: 2, chord: ['E3', 'Ab3', 'B3'] },
      { note: 'A4', beats: 1, chord: ['A3', 'C4', 'E4'] },
      { note: 'Ab4', beats: 0.5, chord: ['E3', 'Ab3', 'B3'] },
      { note: 'F4', beats: 0.5 },
      { note: 'E4', beats: 1 },
      { note: 'F4', beats: 0.5, chord: ['D3', 'F3', 'A3'] },
      { note: 'Ab4', beats: 0.5 },
      { note: 'E4', beats: 3, chord: ['E3', 'Ab3', 'B3'] },
      { note: null, beats: 1 },
    ],
  },
  {
    id: 'ki-ata-neri',
    title: 'Ki Ata Neri (Evening Candle Meditation)',
    hebrewTitle: 'כִּי אַתָּה נֵירִי ה׳',
    category: 'Chabad Dveikus Niggun',
    baseBpm: 88,
    defaultVoicing: 'clarinet',
    origin: 'Chassidic Contemplative Niggun (2 Samuel 22:29)',
    story:
      'A gentle, contemplative Chabad dveikus melody crafted for sitting quietly beside the burning Chanukah lights during the sacred half-hour after kindling.',
    lyricsHebrew: 'כִּי אַתָּה נֵירִי ה׳, וַה׳ יַגִּיהַּ חָשְׁכִּי.',
    lyricsTranslit: 'Ki a-tah nei-ri Ado-nai, va-Ado-nai ya-gi-ah chosh-ki.',
    lyricsEnglish: 'For You are my lamp, O L-rd, and the L-rd illuminates my darkness.',
    targetMinutes: 5.8,
    sectionA: [
      { note: 'D4', beats: 1.5, chord: ['D3', 'F3', 'A3'] },
      { note: 'E4', beats: 0.5 },
      { note: 'F4', beats: 1.5, chord: ['D3', 'F3', 'A3'] },
      { note: 'G4', beats: 0.5 },
      { note: 'A4', beats: 2, chord: ['D3', 'F3', 'A3'] },
      { note: 'G4', beats: 1, chord: ['G3', 'Bb3', 'D4'] },
      { note: 'F4', beats: 1 },
      { note: 'E4', beats: 2, chord: ['A3', 'C#4', 'E4'] },
      { note: 'F4', beats: 1, chord: ['D3', 'F3', 'A3'] },
      { note: 'E4', beats: 1 },
      { note: 'D4', beats: 3, chord: ['D3', 'F3', 'A3'] },
      { note: null, beats: 1 },
    ],
    sectionB: [
      { note: 'A4', beats: 1.5, chord: ['F3', 'A3', 'C4'] },
      { note: 'Bb4', beats: 0.5 },
      { note: 'C5', beats: 2, chord: ['F3', 'A3', 'C4'] },
      { note: 'Bb4', beats: 1, chord: ['G3', 'Bb3', 'D4'] },
      { note: 'A4', beats: 1 },
      { note: 'G4', beats: 2, chord: ['C3', 'E3', 'G3'] },
      { note: 'A4', beats: 1, chord: ['D3', 'F3', 'A3'] },
      { note: 'G4', beats: 1 },
      { note: 'F4', beats: 1, chord: ['G3', 'Bb3', 'D4'] },
      { note: 'E4', beats: 1, chord: ['A3', 'C#4', 'E4'] },
      { note: 'D4', beats: 3, chord: ['D3', 'F3', 'A3'] },
      { note: null, beats: 1 },
    ],
  },
  {
    id: 'yeshivish-chasoif',
    title: 'Chasoif Zeroa Kodshecha (Yeshivish Kumzitz Suite)',
    hebrewTitle: 'חֲשׂוֹף זְרוֹעַ קָדְשֶׁךָ',
    category: 'Yeshivish Chanukah Ballad',
    baseBpm: 88,
    defaultVoicing: 'piano',
    origin: 'Yeshivish Kumzitz Tradition · Maoz Tzur Stanza 6',
    story:
      'Sung warmly at Yeshivish Chanukah kumzitzes and family gatherings, this heartfelt setting of the closing stanza of Maoz Tzur yearns for peace, strength, and complete redemption.',
    lyricsHebrew:
      'חֲשׂוֹף זְרוֹעַ קָדְשֶׁךָ וְקָרֵב קֵץ הַיְשׁוּעָה, נְקֹם נִקְמַת דַּם עֲבָדֶיךָ...',
    lyricsTranslit:
      'Cha-sof ze-ro-a kod-she-cha ve-ka-reiv keitz ha-ye-shu-ah...',
    lyricsEnglish:
      'Reveal Your holy arm and bring near the time of salvation...',
    targetMinutes: 5.5,
    sectionA: [
      { note: 'E4', beats: 1, chord: ['A3', 'C4', 'E4'] },
      { note: 'A4', beats: 1.5 },
      { note: 'B4', beats: 0.5 },
      { note: 'C5', beats: 1.5, chord: ['A3', 'C4', 'E4'] },
      { note: 'B4', beats: 0.5 },
      { note: 'A4', beats: 1, chord: ['D3', 'F3', 'A3'] },
      { note: 'G4', beats: 1 },
      { note: 'F4', beats: 2, chord: ['D3', 'F3', 'A3'] },
      { note: 'E4', beats: 1, chord: ['E3', 'G#3', 'B3'] },
      { note: 'F4', beats: 1 },
      { note: 'G4', beats: 1.5, chord: ['C3', 'E3', 'G3'] },
      { note: 'F4', beats: 0.5 },
      { note: 'E4', beats: 2, chord: ['A3', 'C4', 'E4'] },
    ],
    sectionB: [
      { note: 'C5', beats: 1.5, chord: ['F3', 'A3', 'C4'] },
      { note: 'D5', beats: 0.5 },
      { note: 'E5', beats: 2, chord: ['C3', 'E3', 'G3'] },
      { note: 'D5', beats: 1, chord: ['D3', 'F3', 'A3'] },
      { note: 'C5', beats: 1 },
      { note: 'B4', beats: 2, chord: ['E3', 'G#3', 'B3'] },
      { note: 'A4', beats: 1, chord: ['A3', 'C4', 'E4'] },
      { note: 'B4', beats: 1 },
      { note: 'C5', beats: 1, chord: ['F3', 'A3', 'C4'] },
      { note: 'B4', beats: 1 },
      { note: 'A4', beats: 3, chord: ['A3', 'C4', 'E4'] },
      { note: null, beats: 1 },
    ],
  },
  {
    id: 'yeshivish-al-hanissim',
    title: 'Biymei Mattisyahu — Al HaNissim (Yeshivish Hora)',
    hebrewTitle: 'בִּימֵי מַתִּתְיָהוּ · עַל הַנִּסִּים',
    category: 'Yeshivish Dance Niggun',
    baseBpm: 122,
    defaultVoicing: 'accordion',
    origin: 'Classic Yeshiva Mesibah Dance Suite',
    story:
      'An energetic, uplifting Yeshivish Chanukah hora celebrating Mattisyahu and the Chashmonaim — built for lively circle dancing at Chanukah mesibos and family parties.',
    lyricsHebrew:
      'בִּימֵי מַתִּתְיָהוּ בֶּן יוֹחָנָן כֹּהֵן גָּדוֹל חַשְׁמוֹנַאי וּבָנָיו...',
    lyricsTranslit:
      'Bi-ye-mei Ma-tit-ya-hu ben Yo-cha-nan Ko-hein Ga-dol Chash-mo-na-i u-va-nav...',
    lyricsEnglish:
      'In the days of Mattisyahu son of Yochanan, the High Priest, the Hasmonean and his sons...',
    targetMinutes: 5.5,
    sectionA: [
      { note: 'D4', beats: 0.5, chord: ['D3', 'F3', 'A3'] },
      { note: 'F4', beats: 0.5 },
      { note: 'A4', beats: 1, chord: ['D3', 'F3', 'A3'] },
      { note: 'A4', beats: 0.5 },
      { note: 'Bb4', beats: 0.5 },
      { note: 'A4', beats: 1, chord: ['G3', 'Bb3', 'D4'] },
      { note: 'G4', beats: 1 },
      { note: 'F4', beats: 1, chord: ['D3', 'F3', 'A3'] },
      { note: 'G4', beats: 0.5 },
      { note: 'F4', beats: 0.5 },
      { note: 'E4', beats: 1, chord: ['A3', 'C#4', 'E4'] },
      { note: 'F4', beats: 1 },
      { note: 'D4', beats: 2, chord: ['D3', 'F3', 'A3'] },
    ],
    sectionB: [
      { note: 'D5', beats: 1, chord: ['D3', 'F3', 'A3'] },
      { note: 'D5', beats: 0.5 },
      { note: 'C5', beats: 0.5 },
      { note: 'Bb4', beats: 1, chord: ['G3', 'Bb3', 'D4'] },
      { note: 'A4', beats: 1 },
      { note: 'G4', beats: 1, chord: ['C3', 'E3', 'G3'] },
      { note: 'A4', beats: 0.5 },
      { note: 'Bb4', beats: 0.5 },
      { note: 'A4', beats: 2, chord: ['F3', 'A3', 'C4'] },
      { note: 'G4', beats: 1, chord: ['G3', 'Bb3', 'D4'] },
      { note: 'F4', beats: 1 },
      { note: 'E4', beats: 1, chord: ['A3', 'C#4', 'E4'] },
      { note: 'A4', beats: 1 },
      { note: 'D4', beats: 2, chord: ['D3', 'F3', 'A3'] },
    ],
  },
  {
    id: 'yeshivish-mesibah-freilach',
    title: 'Yeshiva Mesibah Freilach (Extended Simcha)',
    hebrewTitle: 'שִׂמְחַת חֲנֻכָּה בַּיְּשִׁיבָה',
    category: 'Yeshivish Simcha Medley',
    baseBpm: 126,
    defaultVoicing: 'clarinet',
    origin: 'Yeshivish Chanukah Celebration Tradition',
    story:
      'A spirited klezmer-and-yeshiva dance suite inspired by classic Yeshivish Chanukah mesibos, building from a warm opening bounce into soaring octave choruses.',
    lyricsHebrew: 'לְהוֹדוֹת וּלְהַלֵּל לְשִׁמְךָ הַגָּדוֹל.',
    lyricsTranslit: 'Le-ho-dot u-le-ha-leil le-shim-cha ha-ga-dol.',
    lyricsEnglish: 'To give thanks and praise to Your great Name.',
    targetMinutes: 5.4,
    sectionA: [
      { note: 'E4', beats: 0.5, chord: ['E3', 'G#3', 'B3'] },
      { note: 'F4', beats: 0.5 },
      { note: 'G#4', beats: 1, chord: ['E3', 'G#3', 'B3'] },
      { note: 'A4', beats: 1, chord: ['A3', 'C4', 'E4'] },
      { note: 'B4', beats: 1 },
      { note: 'C5', beats: 1, chord: ['A3', 'C4', 'E4'] },
      { note: 'B4', beats: 0.5 },
      { note: 'A4', beats: 0.5 },
      { note: 'G#4', beats: 1, chord: ['E3', 'G#3', 'B3'] },
      { note: 'F4', beats: 1 },
      { note: 'E4', beats: 2, chord: ['E3', 'G#3', 'B3'] },
    ],
    sectionB: [
      { note: 'B4', beats: 1, chord: ['E3', 'G#3', 'B3'] },
      { note: 'C5', beats: 0.5 },
      { note: 'D5', beats: 0.5 },
      { note: 'E5', beats: 1.5, chord: ['A3', 'C4', 'E4'] },
      { note: 'D5', beats: 0.5 },
      { note: 'C5', beats: 1, chord: ['D3', 'F3', 'A3'] },
      { note: 'B4', beats: 1 },
      { note: 'A4', beats: 1, chord: ['A3', 'C4', 'E4'] },
      { note: 'G#4', beats: 1, chord: ['E3', 'G#3', 'B3'] },
      { note: 'F4', beats: 1 },
      { note: 'E4', beats: 2, chord: ['E3', 'G#3', 'B3'] },
    ],
  },
];

export const CHABAD_TRACKS: ChabadTrack[] = RAW_TRACKS.map((raw) => ({
  id: raw.id,
  title: raw.title,
  hebrewTitle: raw.hebrewTitle,
  category: raw.category,
  baseBpm: raw.baseBpm,
  defaultVoicing: raw.defaultVoicing,
  origin: raw.origin,
  story: raw.story,
  lyricsHebrew: raw.lyricsHebrew,
  lyricsTranslit: raw.lyricsTranslit,
  lyricsEnglish: raw.lyricsEnglish,
  notes: buildExtendedSuite(
    raw.baseBpm,
    raw.sectionA,
    raw.sectionB,
    raw.interlude,
    raw.targetMinutes ?? 5.5
  ),
}));

export function getTrackTotalBeats(track: ChabadTrack): number {
  return track.notes.reduce((sum, n) => sum + n.beats, 0);
}

export function getTempoMultiplier(mood: TempoMood): number {
  if (mood === 'reflective') return 0.85;
  if (mood === 'lively') return 1.12;
  return 1.0;
}

export function getTrackDurationSeconds(track: ChabadTrack, mood: TempoMood): number {
  const bpm = track.baseBpm * getTempoMultiplier(mood);
  return (getTrackTotalBeats(track) / bpm) * 60;
}

export function formatTime(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export class ChabadAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private isPlaying = false;
  private currentTrack: ChabadTrack = CHABAD_TRACKS[0];
  private noteIndex = 0;
  private elapsedBeats = 0;
  private voicing: InstrumentVoicing = 'clarinet';
  private tempoMood: TempoMood = 'traditional';
  private volume = 0.72;
  private onProgress?: (
    progress: number,
    elapsedSec: number,
    totalSec: number,
    energy: number,
    sectionLabel?: string
  ) => void;
  private onTrackEnd?: () => void;

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  public setCallbacks(
    onProgress: (
      progress: number,
      elapsedSec: number,
      totalSec: number,
      energy: number,
      sectionLabel?: string
    ) => void,
    onTrackEnd: () => void
  ) {
    this.onProgress = onProgress;
    this.onTrackEnd = onTrackEnd;
  }

  public setVolume(v: number) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.03);
    }
  }

  public setVoicing(v: InstrumentVoicing) {
    this.voicing = v;
  }

  public setTempoMood(mood: TempoMood) {
    this.tempoMood = mood;
  }

  public loadTrack(track: ChabadTrack, autoPlay = false) {
    this.stopTimer();
    this.currentTrack = track;
    this.noteIndex = 0;
    this.elapsedBeats = 0;
    this.emitProgress(0, track.notes[0]?.sectionLabel);
    if (autoPlay) {
      this.play();
    } else {
      this.isPlaying = false;
    }
  }

  public seekToFraction(fraction: number) {
    const clamped = Math.max(0, Math.min(0.995, fraction));
    const totalBeats = getTrackTotalBeats(this.currentTrack);
    const targetBeat = clamped * totalBeats;
    let acc = 0;
    let idx = 0;
    for (let i = 0; i < this.currentTrack.notes.length; i++) {
      if (acc + this.currentTrack.notes[i].beats > targetBeat) {
        idx = i;
        break;
      }
      acc += this.currentTrack.notes[i].beats;
      idx = i;
    }
    this.noteIndex = idx;
    this.elapsedBeats = acc;
    this.emitProgress(this.isPlaying ? 0.5 : 0, this.currentTrack.notes[idx]?.sectionLabel);
    if (this.isPlaying) {
      this.stopTimer();
      this.scheduleNextNote();
    }
  }

  public play() {
    this.ensureContext();
    if (this.isPlaying) return;
    if (this.noteIndex >= this.currentTrack.notes.length) {
      this.noteIndex = 0;
      this.elapsedBeats = 0;
    }
    this.isPlaying = true;
    this.scheduleNextNote();
  }

  public pause() {
    this.isPlaying = false;
    this.stopTimer();
    this.emitProgress(0, this.currentTrack.notes[this.noteIndex]?.sectionLabel);
  }

  public playCandleChime(pitchStep: number) {
    this.ensureContext();
    if (!this.ctx || !this.masterGain) return;
    const scale = [392.0, 440.0, 493.88, 523.25, 587.33, 659.25, 698.46, 783.99, 880.0];
    const freq = scale[pitchStep % scale.length];
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.18, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.7);
  }

  private stopTimer() {
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  private emitProgress(energy: number, sectionLabel?: string) {
    if (!this.onProgress) return;
    const totalBeats = getTrackTotalBeats(this.currentTrack);
    const totalSec = getTrackDurationSeconds(this.currentTrack, this.tempoMood);
    const progress = totalBeats > 0 ? Math.min(1, this.elapsedBeats / totalBeats) : 0;
    this.onProgress(progress, progress * totalSec, totalSec, energy, sectionLabel);
  }

  private scheduleNextNote() {
    if (!this.isPlaying) return;
    if (this.noteIndex >= this.currentTrack.notes.length) {
      this.isPlaying = false;
      this.noteIndex = 0;
      this.elapsedBeats = 0;
      this.emitProgress(0);
      this.onTrackEnd?.();
      return;
    }

    const event = this.currentTrack.notes[this.noteIndex];
    const bpm = this.currentTrack.baseBpm * getTempoMultiplier(this.tempoMood);
    const secPerBeat = 60 / bpm;
    const durationSec = event.beats * secPerBeat;
    const dyn = event.dynamics ?? 1.0;

    if (event.note && NOTE_FREQS[event.note]) {
      const baseFreq = NOTE_FREQS[event.note];
      const octaveMult = event.octaveShift ? Math.pow(2, event.octaveShift) : 1;
      // Keep frequency comfortable below 1100Hz
      const finalFreq = baseFreq * octaveMult > 1060 ? baseFreq : baseFreq * octaveMult;
      this.triggerMelodyVoice(finalFreq, durationSec, dyn);
    }
    if (event.chord && event.chord.length > 0) {
      this.triggerAccompaniment(event.chord, Math.max(durationSec * 1.6, secPerBeat * 1.8), dyn);
    }

    this.emitProgress(
      event.note ? 0.58 + Math.random() * 0.4 * dyn : 0.14,
      event.sectionLabel
    );

    this.elapsedBeats += event.beats;
    this.noteIndex += 1;

    this.timerId = window.setTimeout(() => {
      this.scheduleNextNote();
    }, Math.max(40, durationSec * 1000));
  }

  private triggerMelodyVoice(freq: number, duration: number, dynamics: number) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();
    filter.connect(env);
    env.connect(this.masterGain);

    if (this.voicing === 'clarinet') {
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();

      osc1.type = 'triangle';
      osc2.type = 'sine';
      osc1.frequency.setValueAtTime(freq, now);
      osc2.frequency.setValueAtTime(freq * 3, now);

      lfo.frequency.setValueAtTime(5.2, now);
      lfoGain.gain.setValueAtTime(freq * 0.007, now);
      lfo.connect(lfoGain);
      lfoGain.connect(osc1.frequency);

      const osc2Gain = this.ctx.createGain();
      osc2Gain.gain.setValueAtTime(0.11, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1600, now);
      filter.Q.setValueAtTime(1.1, now);

      const peak = 0.25 * dynamics;
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(peak, now + 0.045);
      env.gain.setValueAtTime(peak * 0.85, now + Math.max(0.06, duration * 0.75));
      env.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.98);

      osc1.connect(filter);
      osc2.connect(osc2Gain);
      osc2Gain.connect(filter);

      osc1.start(now);
      osc2.start(now);
      lfo.start(now);
      osc1.stop(now + duration + 0.05);
      osc2.stop(now + duration + 0.05);
      lfo.stop(now + duration + 0.05);
    } else if (this.voicing === 'piano') {
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      osc1.type = 'triangle';
      osc2.type = 'sine';
      osc1.frequency.setValueAtTime(freq, now);
      osc2.frequency.setValueAtTime(freq * 2, now);

      const harmonicGain = this.ctx.createGain();
      harmonicGain.gain.setValueAtTime(0.16, now);
      harmonicGain.gain.exponentialRampToValueAtTime(0.01, now + Math.min(0.4, duration));

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2350, now);
      filter.frequency.exponentialRampToValueAtTime(720, now + duration + 0.3);

      const peak = 0.29 * dynamics;
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(peak, now + 0.012);
      env.gain.exponentialRampToValueAtTime(0.001, now + duration + 0.35);

      osc1.connect(filter);
      osc2.connect(harmonicGain);
      harmonicGain.connect(filter);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + duration + 0.4);
      osc2.stop(now + duration + 0.4);
    } else {
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      osc1.type = 'sawtooth';
      osc2.type = 'triangle';
      osc1.frequency.setValueAtTime(freq * 0.997, now);
      osc2.frequency.setValueAtTime(freq * 1.003, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1400, now);
      filter.Q.setValueAtTime(1.5, now);

      const peak = 0.18 * dynamics;
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(peak, now + 0.03);
      env.gain.setValueAtTime(peak * 0.9, now + Math.max(0.05, duration * 0.8));
      env.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.96);

      osc1.connect(filter);
      osc2.connect(filter);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + duration + 0.05);
      osc2.stop(now + duration + 0.05);
    }
  }

  private triggerAccompaniment(chordNotes: string[], duration: number, dynamics: number) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const chordGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(680, now);

    chordGain.gain.setValueAtTime(0.0001, now);
    chordGain.gain.linearRampToValueAtTime(0.08 * dynamics, now + 0.05);
    chordGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    filter.connect(chordGain);
    chordGain.connect(this.masterGain);

    chordNotes.forEach((n) => {
      const f = NOTE_FREQS[n];
      if (!f || !this.ctx) return;
      const osc = this.ctx.createOscillator();
      osc.type = this.voicing === 'piano' ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(f, now);
      osc.connect(filter);
      osc.start(now);
      osc.stop(now + duration + 0.05);
    });
  }

  public dispose() {
    this.stopTimer();
    this.isPlaying = false;
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}
