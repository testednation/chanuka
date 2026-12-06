/**
 * Pure client-side PCM WAV synthesizer for classic Chabad.org Chanukah Jingles
 * & traditional holiday melodies. Generates warm acoustic-piano / celesta-style
 * 16-bit 44.1kHz WAV audio Blobs for instant in-site playback and direct offline
 * `.wav` download without any external server or network dependency.
 */

export type ChanukahWavId =
  | 'maoz-tzur'
  | 'haneirot-halalu'
  | 'sevivon'
  | 'oh-chanukah'
  | 'dreidel'
  | 'al-hanisim';

export interface ChanukahWavTrack {
  id: ChanukahWavId;
  title: string;
  hebrewTitle: string;
  sourceCollection: string;
  filename: string;
  tempoBpm: number;
  description: string;
  /** Melody notes as [midiNote (0 = rest), durationInBeats] */
  melody: Array<[number, number]>;
  /** Gentle bass accompaniment as [midiNote (0 = rest), durationInBeats] */
  bass: Array<[number, number]>;
}

export const CHANUKAH_WAV_JINGLES: ChanukahWavTrack[] = [
  {
    id: 'maoz-tzur',
    title: 'Maoz Tzur (Rock of Ages)',
    hebrewTitle: 'מָעוֹז צוּר יְשׁוּעָתִי',
    sourceCollection: "Chabad.org · Chanukah's Greatest Hits & UK Archive",
    filename: 'Maoz-Tzur-Chanukah-Jingle.wav',
    tempoBpm: 112,
    description:
      'Classic Chanukah hymn melody arranged as a warm chime-and-piano instrumental jingle ready for instant offline playback and direct WAV download.',
    melody: [
      // Maoz tzur yeshuati, lecha na'eh leshabeach
      [60, 1], [55, 1], [60, 1], [62, 1], [64, 1], [62, 1], [60, 2],
      [64, 1], [65, 1], [67, 1], [64, 1], [62, 2], [60, 2],
      // Tikon beit tefilati, vesham todah nezabeach
      [60, 1], [55, 1], [60, 1], [62, 1], [64, 1], [62, 1], [60, 2],
      [64, 1], [65, 1], [67, 1], [64, 1], [62, 2], [60, 2],
      // Le'eit tachin matbeach mitzar hamenabeach
      [67, 1], [67, 1], [69, 1], [67, 1], [65, 1], [64, 1], [62, 2],
      [62, 1], [64, 1], [65, 1], [64, 1], [62, 1], [60, 1], [59, 2],
      // Az egmor beshir mizmor chanukat hamizbeach
      [60, 1], [62, 1], [64, 1], [65, 1], [67, 1.5], [65, 0.5], [64, 1], [62, 1],
      [64, 1], [62, 1], [60, 1], [59, 1], [60, 4],
    ],
    bass: [
      [48, 2], [43, 2], [48, 2], [48, 2],
      [48, 2], [43, 2], [43, 2], [48, 2],
      [48, 2], [43, 2], [48, 2], [48, 2],
      [48, 2], [43, 2], [43, 2], [48, 2],
      [48, 2], [45, 2], [41, 2], [43, 2],
      [43, 2], [41, 2], [43, 2], [43, 2],
      [48, 2], [45, 2], [41, 2], [43, 2],
      [48, 2], [43, 2], [48, 4],
    ],
  },
  {
    id: 'haneirot-halalu',
    title: 'Haneirot Halalu (Chabad Melody)',
    hebrewTitle: 'הַנֵּרוֹת הַלָּלוּ',
    sourceCollection: 'Chabad.org · Official Hanukkah Songs',
    filename: 'Haneirot-Halalu-Chanukah-Jingle.wav',
    tempoBpm: 100,
    description:
      'Soulful traditional minor-key Chanukah lighting melody arranged for quiet family sing-along after kindling the menorah.',
    melody: [
      // A minor contemplative Chassidic motif
      [57, 1], [60, 1], [64, 1.5], [62, 0.5], [60, 1], [59, 1], [57, 2],
      [60, 1], [62, 1], [64, 1.5], [65, 0.5], [64, 2], [62, 2],
      [64, 1], [67, 1], [69, 1.5], [67, 0.5], [65, 1], [64, 1], [62, 2],
      [64, 1], [62, 1], [60, 1], [59, 1], [57, 4],
      // Second stanza lift
      [69, 1], [69, 1], [67, 1], [64, 1], [65, 1.5], [64, 0.5], [62, 2],
      [64, 1], [62, 1], [60, 1], [59, 1], [60, 1.5], [59, 0.5], [57, 2],
      [60, 1], [62, 1], [64, 1], [62, 1], [60, 1], [59, 1], [57, 4],
    ],
    bass: [
      [45, 2], [45, 2], [40, 2], [45, 2],
      [48, 2], [48, 2], [43, 2], [43, 2],
      [45, 2], [45, 2], [41, 2], [43, 2],
      [40, 2], [40, 2], [45, 4],
      [45, 2], [43, 2], [41, 2], [43, 2],
      [40, 2], [40, 2], [45, 2], [45, 2],
      [48, 2], [43, 2], [40, 2], [45, 4],
    ],
  },
  {
    id: 'sevivon',
    title: 'Sevivon, Sov, Sov, Sov',
    hebrewTitle: 'סְבִיבוֹן סֹב סֹב סֹב',
    sourceCollection: 'Chabad.org & Chabad SF · Chanukah Jingles',
    filename: 'Sevivon-Sov-Sov-Sov-Jingle.wav',
    tempoBpm: 132,
    description:
      'Lively spinning-dreidel instrumental jingle for family games and children’s Chanukah parties.',
    melody: [
      // Sevivon sov sov sov, Chanukah hu chag tov
      [64, 0.5], [64, 0.5], [64, 1], [67, 1], [64, 1], [62, 1], [60, 1], [62, 2],
      [64, 0.5], [64, 0.5], [64, 1], [67, 1], [64, 1], [62, 1], [60, 1], [60, 2],
      // Chanukah hu chag tov, Sevivon sov sov sov
      [67, 1], [67, 1], [69, 1], [67, 1], [65, 1], [64, 1], [62, 2],
      [64, 1], [62, 1], [60, 1], [59, 1], [60, 1], [62, 1], [64, 2],
      // Chag simcha hu la'am, nes gadol haya sham
      [60, 1], [64, 1], [67, 1], [64, 1], [65, 1], [64, 1], [62, 2],
      [62, 1], [65, 1], [64, 1], [62, 1], [60, 1], [59, 1], [60, 2],
      [60, 1], [64, 1], [67, 1], [69, 1], [67, 1], [64, 1], [62, 2],
      [64, 1], [62, 1], [60, 1], [59, 1], [60, 4],
    ],
    bass: [
      [48, 2], [48, 2], [43, 2], [43, 2],
      [48, 2], [48, 2], [43, 2], [48, 2],
      [48, 2], [45, 2], [41, 2], [43, 2],
      [43, 2], [43, 2], [48, 4],
      [48, 2], [48, 2], [41, 2], [43, 2],
      [43, 2], [43, 2], [48, 4],
      [48, 2], [45, 2], [41, 2], [43, 2],
      [43, 2], [43, 2], [48, 4],
    ],
  },
  {
    id: 'oh-chanukah',
    title: 'Chanukah, Oh Chanukah!',
    hebrewTitle: 'אוֹי חֲנֻכָּה',
    sourceCollection: 'Chabad.org Kids · Sing The Song',
    filename: 'Oh-Chanukah-Sing-Along-Jingle.wav',
    tempoBpm: 128,
    description:
      'Joyful Yiddish and English folk-dance tune ideal for kids’ sing-alongs and classroom Chanukah celebrations.',
    melody: [
      // Oh Chanukah, oh Chanukah, come light the menorah
      [57, 1], [64, 1], [64, 1], [64, 1], [65, 1], [64, 1], [62, 1], [60, 1],
      [59, 1], [64, 1], [64, 1], [64, 1], [62, 1], [60, 1], [59, 2],
      // Let's have a party, we'll all dance the horah
      [57, 1], [64, 1], [64, 1], [64, 1], [65, 1], [64, 1], [62, 1], [60, 1],
      [62, 1], [60, 1], [59, 1], [56, 1], [57, 4],
      // Gather round the table, we'll give you a treat
      [60, 1], [60, 1], [60, 1], [64, 1], [67, 1], [65, 1], [64, 2],
      [62, 1], [62, 1], [62, 1], [65, 1], [64, 1], [62, 1], [60, 2],
      // Dreidels to play with, and latkes to eat
      [64, 1], [65, 1], [64, 1], [62, 1], [60, 1], [62, 1], [60, 1], [59, 1],
      [57, 1], [60, 1], [59, 1], [56, 1], [57, 4],
    ],
    bass: [
      [45, 2], [45, 2], [41, 2], [45, 2],
      [40, 2], [40, 2], [40, 4],
      [45, 2], [45, 2], [41, 2], [45, 2],
      [40, 2], [40, 2], [45, 4],
      [48, 2], [48, 2], [43, 2], [48, 2],
      [43, 2], [43, 2], [48, 4],
      [45, 2], [41, 2], [45, 2], [40, 2],
      [45, 2], [40, 2], [45, 4],
    ],
  },
  {
    id: 'dreidel',
    title: 'I Have a Little Dreidel',
    hebrewTitle: 'הַסְּבִיבוֹן שֶׁלִּי',
    sourceCollection: 'Chabad.org Kids · Jewish Music for Kids',
    filename: 'I-Have-A-Little-Dreidel-Jingle.wav',
    tempoBpm: 126,
    description:
      'Playful children’s classic arranged with bright bell-like piano tones for instant family play and download.',
    melody: [
      // I have a little dreidel, I made it out of clay
      [55, 0.5], [60, 0.5], [60, 0.5], [64, 0.5], [64, 0.5], [60, 0.5], [60, 1],
      [64, 0.5], [64, 0.5], [67, 0.5], [65, 0.5], [64, 0.5], [62, 1.5],
      // And when it's dry and ready, then dreidel I shall play
      [55, 0.5], [62, 0.5], [62, 0.5], [65, 0.5], [65, 0.5], [62, 0.5], [62, 1],
      [67, 0.5], [67, 0.5], [65, 0.5], [64, 0.5], [62, 0.5], [60, 1.5],
      // Oh dreidel, dreidel, dreidel, I made it out of clay
      [64, 1], [67, 1], [64, 1], [67, 1], [64, 1], [67, 1], [64, 1], [60, 1],
      [64, 0.5], [64, 0.5], [67, 0.5], [65, 0.5], [64, 0.5], [62, 1.5],
      // Oh dreidel, dreidel, dreidel, then dreidel I shall play
      [62, 1], [65, 1], [62, 1], [65, 1], [62, 1], [65, 1], [62, 1], [59, 1],
      [67, 0.5], [67, 0.5], [65, 0.5], [64, 0.5], [62, 0.5], [60, 2.5],
    ],
    bass: [
      [48, 2], [48, 2], [48, 2], [43, 2],
      [43, 2], [43, 2], [43, 2], [48, 2],
      [48, 2], [48, 2], [48, 2], [43, 2],
      [43, 2], [43, 2], [43, 2], [48, 4],
    ],
  },
  {
    id: 'al-hanisim',
    title: 'Al HaNisim (Thanksgiving Melody)',
    hebrewTitle: 'עַל הַנִּסִּים',
    sourceCollection: 'Chabad.org · Audio Version Chanukah Songs',
    filename: 'Al-HaNisim-Chanukah-Jingle.wav',
    tempoBpm: 118,
    description:
      'Uplifting traditional Al HaNisim melody celebrating the miracles and deliverance of the Hasmoneans.',
    melody: [
      // Al hanisim ve'al hapurkan
      [62, 1], [65, 1], [69, 1.5], [67, 0.5], [65, 1], [64, 1], [62, 2],
      [65, 1], [67, 1], [69, 1.5], [70, 0.5], [69, 2], [67, 2],
      // Ve'al hagevurot ve'al hateshuot
      [69, 1], [72, 1], [74, 1.5], [72, 0.5], [70, 1], [69, 1], [67, 2],
      [69, 1], [67, 1], [65, 1], [64, 1], [62, 4],
      // Biymei Matityahu ben Yochanan
      [65, 1], [65, 1], [67, 1], [65, 1], [64, 1], [62, 1], [61, 2],
      [64, 1], [64, 1], [65, 1], [64, 1], [62, 1], [61, 1], [62, 2],
      [65, 1], [67, 1], [69, 1], [67, 1], [65, 1], [64, 1], [62, 4],
    ],
    bass: [
      [50, 2], [50, 2], [45, 2], [50, 2],
      [53, 2], [53, 2], [48, 2], [48, 2],
      [50, 2], [50, 2], [46, 2], [48, 2],
      [45, 2], [45, 2], [50, 4],
      [53, 2], [48, 2], [45, 2], [45, 2],
      [45, 2], [45, 2], [50, 4],
      [53, 2], [48, 2], [45, 2], [50, 4],
    ],
  },
];

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

const wavUrlCache = new Map<ChanukahWavId, string>();

/**
 * Renders a warm, musical 16-bit PCM WAV Blob for a classic Chanukah jingle.
 */
export function renderChanukahWavBlob(track: ChanukahWavTrack): Blob {
  const sampleRate = 44100;
  const beatSeconds = 60 / track.tempoBpm;

  const melodyBeats = track.melody.reduce((sum, [, d]) => sum + d, 0);
  const bassBeats = track.bass.reduce((sum, [, d]) => sum + d, 0);
  const totalSeconds = Math.max(melodyBeats, bassBeats) * beatSeconds + 1.2;
  const totalSamples = Math.ceil(totalSeconds * sampleRate);

  const buffer = new Float32Array(totalSamples);

  const mixVoice = (
    notes: Array<[number, number]>,
    gain: number,
    isBass: boolean
  ) => {
    let cursorSec = 0.08;
    for (const [midi, beats] of notes) {
      const noteSec = beats * beatSeconds;
      if (midi > 0) {
        const freq = midiToFreq(midi);
        const startIdx = Math.floor(cursorSec * sampleRate);
        const ringSec = noteSec + (isBass ? 0.35 : 0.45);
        const lengthSamples = Math.min(
          Math.floor(ringSec * sampleRate),
          totalSamples - startIdx
        );

        const attackSamples = Math.max(1, Math.floor(0.012 * sampleRate));
        const decayRate = isBass ? 2.4 : 3.2;

        for (let i = 0; i < lengthSamples; i++) {
          const t = i / sampleRate;
          const envAttack = i < attackSamples ? i / attackSamples : 1;
          const envDecay = Math.exp(-decayRate * t);
          const envTail =
            t > noteSec
              ? Math.max(0, 1 - (t - noteSec) / (isBass ? 0.35 : 0.45))
              : 1;
          const env = envAttack * envDecay * envTail;

          // Warm piano / celesta harmonic blend
          const f1 = Math.sin(2 * Math.PI * freq * t);
          const f2 = 0.34 * Math.sin(2 * Math.PI * freq * 2 * t);
          const f3 = isBass
            ? 0.08 * Math.sin(2 * Math.PI * freq * 3 * t)
            : 0.14 * Math.sin(2 * Math.PI * freq * 3 * t) * Math.exp(-6 * t);
          const f4 = isBass
            ? 0
            : 0.05 * Math.sin(2 * Math.PI * freq * 4 * t) * Math.exp(-10 * t);

          buffer[startIdx + i] += (f1 + f2 + f3 + f4) * gain * env;
        }
      }
      cursorSec += noteSec;
    }
  };

  mixVoice(track.melody, 0.36, false);
  mixVoice(track.bass, 0.2, true);

  // Soft-clip & normalize peak to -1.5dB so every WAV sounds crisp and balanced
  let peak = 0.001;
  for (let i = 0; i < totalSamples; i++) {
    const abs = Math.abs(buffer[i]);
    if (abs > peak) peak = abs;
  }
  const norm = Math.min(1, 0.84 / peak);

  // Encode standard RIFF WAVE (16-bit signed mono PCM)
  const dataBytes = totalSamples * 2;
  const wavBuffer = new ArrayBuffer(44 + dataBytes);
  const view = new DataView(wavBuffer);

  const writeStr = (offset: number, s: string) => {
    for (let i = 0; i < s.length; i++) {
      view.setUint8(offset + i, s.charCodeAt(i));
    }
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataBytes, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true); // PCM format
  view.setUint16(22, 1, true); // mono
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true); // byte rate
  view.setUint16(32, 2, true); // block align
  view.setUint16(34, 16, true); // bits per sample
  writeStr(36, 'data');
  view.setUint32(40, dataBytes, true);

  let offset = 44;
  for (let i = 0; i < totalSamples; i++) {
    const sample = Math.max(-1, Math.min(1, buffer[i] * norm));
    view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
    offset += 2;
  }

  return new Blob([wavBuffer], { type: 'audio/wav' });
}

export function getChanukahWavObjectUrl(id: ChanukahWavId): string {
  const existing = wavUrlCache.get(id);
  if (existing) return existing;
  const track = CHANUKAH_WAV_JINGLES.find((t) => t.id === id);
  if (!track) return '';
  const url = URL.createObjectURL(renderChanukahWavBlob(track));
  wavUrlCache.set(id, url);
  return url;
}

export function triggerChanukahWavDownload(id: ChanukahWavId): void {
  const track = CHANUKAH_WAV_JINGLES.find((t) => t.id === id);
  if (!track) return;
  const url = getChanukahWavObjectUrl(id);
  const a = document.createElement('a');
  a.href = url;
  a.download = track.filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}
