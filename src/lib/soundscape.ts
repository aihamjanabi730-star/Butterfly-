// Adaptive Web Audio API ambient soundtrack engine (zero external audio files)
// Smoothly cross-fades chord voicings, harp plucks, and soft breeze per scroll chapter.

interface ChapterChord {
  nameEn: string;
  nameAr: string;
  padHz: number[]; // warm chord tones
  scaleHz: number[]; // gentle arpeggio & chime notes
  cutoffHz: number; // filter brightness
}

export const CHAPTER_CHORDS: ChapterChord[] = [
  {
    nameEn: 'Fmaj9 · Dawn',
    nameAr: 'فا ماجر 9 · الفجر',
    padHz: [174.61, 261.63, 329.63, 392.0],
    scaleHz: [349.23, 392.0, 440.0, 523.25, 659.25, 783.99],
    cutoffHz: 920,
  },
  {
    nameEn: 'Dm9 · Canopy',
    nameAr: 'ري ماينر 9 · الظلال',
    padHz: [146.83, 220.0, 261.63, 349.23],
    scaleHz: [293.66, 349.23, 392.0, 440.0, 523.25, 659.25],
    cutoffHz: 760,
  },
  {
    nameEn: 'A Lydian · Prism',
    nameAr: 'لا ليديان · المنشور',
    padHz: [220.0, 329.63, 415.3, 493.88],
    scaleHz: [440.0, 493.88, 554.37, 622.25, 659.25, 830.61],
    cutoffHz: 1180,
  },
  {
    nameEn: 'Em9 · Orchid',
    nameAr: 'مي ماينر 9 · الأوركيد',
    padHz: [164.81, 246.94, 293.66, 392.0],
    scaleHz: [329.63, 369.99, 392.0, 493.88, 587.33, 739.99],
    cutoffHz: 840,
  },
  {
    nameEn: 'Cmaj7 · Dusk',
    nameAr: 'دو ماجر 7 · الغسق',
    padHz: [130.81, 196.0, 246.94, 329.63],
    scaleHz: [261.63, 329.63, 392.0, 493.88, 523.25, 659.25],
    cutoffHz: 620,
  },
];

let audioCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let padFilter: BiquadFilterNode | null = null;
let padOscs: OscillatorNode[] = [];
let padGains: GainNode[] = [];
let breezeGain: GainNode | null = null;
let delayNode: DelayNode | null = null;
let delayFeedback: GainNode | null = null;

let enabled = false;
let currentChapter = 0;
let volume = 0.55;
let arpeggioTimer: number | null = null;

function ensureContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return null;
    audioCtx = new AudioCtor();

    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.0001;
    masterGain.connect(audioCtx.destination);

    // Gentle stereo-feeling echo bus for chimes & harp notes
    delayNode = audioCtx.createDelay(1.0);
    delayNode.delayTime.value = 0.42;
    delayFeedback = audioCtx.createGain();
    delayFeedback.gain.value = 0.34;
    const delayFilter = audioCtx.createBiquadFilter();
    delayFilter.type = 'lowpass';
    delayFilter.frequency.value = 1800;

    delayNode.connect(delayFilter);
    delayFilter.connect(delayFeedback);
    delayFeedback.connect(delayNode);
    delayFilter.connect(masterGain);

    // Warm low-pass filtered pad bus
    padFilter = audioCtx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.value = CHAPTER_CHORDS[0].cutoffHz;
    padFilter.Q.value = 0.8;
    padFilter.connect(masterGain);

    const chord = CHAPTER_CHORDS[0].padHz;
    padOscs = [];
    padGains = [];

    for (let i = 0; i < chord.length; i++) {
      // Soft detuned pair per chord note for luminous warmth
      for (const detune of [-4.5, 4.5]) {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = i === 0 ? 'triangle' : 'sine';
        osc.frequency.value = chord[i];
        osc.detune.value = detune;
        g.gain.value = i === 0 ? 0.042 : 0.024;
        osc.connect(g);
        g.connect(padFilter);
        osc.start();
        padOscs.push(osc);
        padGains.push(g);
      }
    }

    // Whisper-soft filtered pink noise meadow breeze
    const bufLen = audioCtx.sampleRate * 3;
    const noiseBuf = audioCtx.createBuffer(1, bufLen, audioCtx.sampleRate);
    const out = noiseBuf.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < bufLen; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.95 * b2 + white * 0.048;
      out[i] = (b0 + b1 + b2 + white * 0.015) * 0.25;
    }

    const noiseSrc = audioCtx.createBufferSource();
    noiseSrc.buffer = noiseBuf;
    noiseSrc.loop = true;

    const breezeFilter = audioCtx.createBiquadFilter();
    breezeFilter.type = 'bandpass';
    breezeFilter.frequency.value = 520;
    breezeFilter.Q.value = 0.55;

    breezeGain = audioCtx.createGain();
    breezeGain.gain.value = 0.032;

    noiseSrc.connect(breezeFilter);
    breezeFilter.connect(breezeGain);
    breezeGain.connect(masterGain);
    noiseSrc.start();
  }
  return audioCtx;
}

function scheduleNextPluck(): void {
  if (arpeggioTimer !== null) {
    window.clearTimeout(arpeggioTimer);
    arpeggioTimer = null;
  }
  if (!enabled) return;

  const waitMs = 1550 + Math.random() * 1900;
  arpeggioTimer = window.setTimeout(() => {
    if (!enabled) return;
    const chord = CHAPTER_CHORDS[currentChapter] ?? CHAPTER_CHORDS[0];
    const idx = Math.floor(Math.random() * chord.scaleHz.length);
    playSoftNote(chord.scaleHz[idx], 0.042, 2.2);
    // Occasional gentle harmonic fifth companion
    if (Math.random() < 0.35 && idx + 2 < chord.scaleHz.length) {
      window.setTimeout(() => {
        if (enabled) playSoftNote(chord.scaleHz[idx + 2], 0.026, 2.4);
      }, 280);
    }
    scheduleNextPluck();
  }, waitMs);
}

function playSoftNote(freq: number, peakGain = 0.05, durationSec = 1.6): void {
  if (!enabled || !audioCtx || !masterGain) return;
  try {
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.002, now + durationSec * 0.5);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(peakGain, now + 0.045);
    g.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(g);
    g.connect(masterGain);
    if (delayNode) {
      const send = audioCtx.createGain();
      send.gain.value = 0.48;
      g.connect(send);
      send.connect(delayNode);
    }

    osc.start(now);
    osc.stop(now + durationSec + 0.1);
  } catch {
    // Ignore transient audio scheduling issues
  }
}

export function setMusicEnabled(next: boolean): void {
  enabled = next;
  if (next) {
    const ctx = ensureContext();
    if (!ctx || !masterGain) return;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const now = ctx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setTargetAtTime(volume, now, 0.45);
    updateMusicChapter(currentChapter);
    scheduleNextPluck();
    playChime(0);
  } else {
    if (arpeggioTimer !== null) {
      window.clearTimeout(arpeggioTimer);
      arpeggioTimer = null;
    }
    if (audioCtx && masterGain) {
      const now = audioCtx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setTargetAtTime(0.0001, now, 0.35);
    }
  }
}

export function setMusicVolume(nextVol: number): void {
  volume = Math.max(0.05, Math.min(1, nextVol));
  if (enabled && audioCtx && masterGain) {
    masterGain.gain.setTargetAtTime(volume, audioCtx.currentTime, 0.12);
  }
}

export function updateMusicChapter(index: number): void {
  const safe = Math.max(0, Math.min(CHAPTER_CHORDS.length - 1, index));
  if (safe === currentChapter && padOscs.length > 0 && !enabled) {
    currentChapter = safe;
    return;
  }
  currentChapter = safe;
  if (!audioCtx || padOscs.length === 0 || !padFilter) return;

  const chord = CHAPTER_CHORDS[safe];
  const now = audioCtx.currentTime;

  padFilter.frequency.setTargetAtTime(chord.cutoffHz, now, 0.9);
  for (let i = 0; i < chord.padHz.length; i++) {
    const freq = chord.padHz[i];
    const oscA = padOscs[i * 2];
    const oscB = padOscs[i * 2 + 1];
    if (oscA) oscA.frequency.setTargetAtTime(freq, now, 0.85);
    if (oscB) oscB.frequency.setTargetAtTime(freq, now, 0.85);
  }
}

export function playChime(noteIndex?: number): void {
  if (!enabled || !audioCtx) return;
  const chord = CHAPTER_CHORDS[currentChapter] ?? CHAPTER_CHORDS[0];
  const idx =
    noteIndex !== undefined
      ? Math.abs(noteIndex) % chord.scaleHz.length
      : Math.floor(Math.random() * chord.scaleHz.length);
  playSoftNote(chord.scaleHz[idx], 0.052, 1.45);
}
