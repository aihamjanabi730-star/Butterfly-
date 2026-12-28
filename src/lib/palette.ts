export interface RGB {
  r: number;
  g: number;
  b: number;
}

export interface ChapterPalette {
  id: string;
  imageSrc: string;
  index: string;
  navLabel: string;
  chapterTitle: string;
  speciesName: string;
  latinName: string;
  headline: string;
  body: string;
  pullNote: string;
  metrics: {
    wavelength: string;
    wingbeat: string;
    elevation: string;
  };
  align: 'left' | 'right';
  progressStop: number;
  // Backdrop & atmospheric colors
  bgTop: string;
  bgMid: string;
  bgBottom: string;
  orbColor: string;
  orbGlow: string;
  // Foreground inks (WCAG AA contrast calibrated per chapter)
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  borderHairline: string;
  accent: string;
  accentText: string;
  // Header surface
  headerBg: string;
  // Botanical parallax layer tints
  layerFar: string;
  layerMid: string;
  layerNear: string;
  // Butterfly wing & body pigments
  wingOuter: string;
  wingMid: string;
  wingInner: string;
  wingHighlight: string;
  wingVein: string;
  wingRim: string;
  wingSpot: string;
  bodyColor: string;
  auraColor: string;
  particlePrimary: string;
  particleSecondary: string;
}

export const CHAPTERS: ChapterPalette[] = [
  {
    id: 'dawn',
    imageSrc: '/src/assets/images/real_butterfly_monarch_1798459140080.jpg',
    index: '01',
    navLabel: 'Dawn',
    chapterTitle: 'First Light',
    speciesName: 'Solar Monarch',
    latinName: 'Danaus plexippus',
    headline: 'Flight written in light.',
    body: 'Before the forest warms, folded wings catch the earliest low-angle sun. Across every scroll beat, watch color shift from dawn amber through emerald shade, prism cobalt, orchid dusk, and quiet gold.',
    pullNote: 'Warm pigment absorbs blue light so saffron and amber glow against morning mist.',
    metrics: {
      wavelength: '592 nm',
      wingbeat: '5.4 Hz',
      elevation: '1,840 m',
    },
    align: 'left',
    progressStop: 0.0,
    bgTop: '#FBF4E8',
    bgMid: '#FCD8B0',
    bgBottom: '#F5B58B',
    orbColor: '#FFF5D6',
    orbGlow: '#F59E0B',
    textPrimary: '#24150D',
    textSecondary: '#4A2F1F',
    textMuted: '#6E4932',
    borderHairline: 'rgba(36, 21, 13, 0.14)',
    accent: '#C2410C',
    accentText: '#FFF8F3',
    headerBg: 'rgba(251, 244, 232, 0.68)',
    layerFar: '#EAB08A',
    layerMid: '#C97B55',
    layerNear: '#6B3420',
    wingOuter: '#F59E0B',
    wingMid: '#EA580C',
    wingInner: '#FDE047',
    wingHighlight: '#FFF4B8',
    wingVein: '#24120A',
    wingRim: '#1C0F08',
    wingSpot: '#FFF7ED',
    bodyColor: '#22130C',
    auraColor: '#FB923C',
    particlePrimary: '#D97706',
    particleSecondary: '#FFFBEB',
  },
  {
    id: 'canopy',
    imageSrc: '/src/assets/images/real_butterfly_emerald_1798459140003.jpg',
    index: '02',
    navLabel: 'Canopy',
    chapterTitle: 'High Canopy',
    speciesName: 'Emerald Swallowtail',
    latinName: 'Papilio palinurus',
    headline: 'Velvet cut with jade.',
    body: 'Beneath overlapping fern fronds, pigment yields to texture. Microscopic ridges scatter green and chartreuse wavelengths, allowing emerald wings to vanish inside leaves and flash bright in sunbeams.',
    pullNote: 'Micro-concave scales bend yellow and blue light together into shifting forest green.',
    metrics: {
      wavelength: '528 nm',
      wingbeat: '6.8 Hz',
      elevation: '620 m',
    },
    align: 'right',
    progressStop: 0.25,
    bgTop: '#052E28',
    bgMid: '#0A5E4E',
    bgBottom: '#128568',
    orbColor: '#D9F99D',
    orbGlow: '#34D399',
    textPrimary: '#F0FDF4',
    textSecondary: '#CFFAE1',
    textMuted: '#8FE3B9',
    borderHairline: 'rgba(240, 253, 244, 0.18)',
    accent: '#A3E635',
    accentText: '#06261E',
    headerBg: 'rgba(5, 46, 40, 0.65)',
    layerFar: '#0C5949',
    layerMid: '#074035',
    layerNear: '#03201B',
    wingOuter: '#10B981',
    wingMid: '#059669',
    wingInner: '#BEF264',
    wingHighlight: '#A7F3D0',
    wingVein: '#061A15',
    wingRim: '#04120E',
    wingSpot: '#ECFDF5',
    bodyColor: '#0A1F1A',
    auraColor: '#34D399',
    particlePrimary: '#BEF264',
    particleSecondary: '#6EE7B7',
  },
  {
    id: 'prism',
    imageSrc: '/src/assets/images/real_butterfly_morpho_1798459141339.jpg',
    index: '03',
    navLabel: 'Prism',
    chapterTitle: 'Noon Prism',
    speciesName: 'Blue Morpho',
    latinName: 'Morpho menelaus',
    headline: 'Blue without a drop of ink.',
    body: 'At midday height, the butterfly turns pure sky into a mirror. Layered chitin trees reflect only narrow azure frequencies—so the color changes brightness with every slight bank of the wings.',
    pullNote: 'Pure structural color never fades; tilt your gaze and sapphire leaps into electric cyan.',
    metrics: {
      wavelength: '454 nm',
      wingbeat: '4.6 Hz',
      elevation: '310 m',
    },
    align: 'left',
    progressStop: 0.5,
    bgTop: '#07163E',
    bgMid: '#123A96',
    bgBottom: '#0B80C7',
    orbColor: '#E0F2FE',
    orbGlow: '#38BDF8',
    textPrimary: '#F0F9FF',
    textSecondary: '#CFEAFE',
    textMuted: '#8DD0FB',
    borderHairline: 'rgba(240, 249, 255, 0.18)',
    accent: '#38BDF8',
    accentText: '#081844',
    headerBg: 'rgba(7, 22, 62, 0.65)',
    layerFar: '#10408F',
    layerMid: '#0A2861',
    layerNear: '#051436',
    wingOuter: '#0284C7',
    wingMid: '#1D4ED8',
    wingInner: '#67E8F9',
    wingHighlight: '#E0F2FE',
    wingVein: '#07102B',
    wingRim: '#050A1F',
    wingSpot: '#F0F9FF',
    bodyColor: '#0A1530',
    auraColor: '#38BDF8',
    particlePrimary: '#7DD3FC',
    particleSecondary: '#E0F2FE',
  },
  {
    id: 'orchid',
    imageSrc: '/src/assets/images/real_butterfly_orchid_1798459141038.jpg',
    index: '04',
    navLabel: 'Orchid',
    chapterTitle: 'Wild Orchid',
    speciesName: 'Sunset Orchid',
    latinName: 'Ancyluris meliboeus',
    headline: 'A flash of dusk before dark.',
    body: 'When oblique evening sun slips beneath the horizon line, violet and crimson scatter across open air. Magenta edges flare bright during each downstroke, turning motion itself into a warm afterimage.',
    pullNote: 'Longer crimson waves pair with ultraviolet sheen along each scalloped hindwing fold.',
    metrics: {
      wavelength: '642 nm',
      wingbeat: '6.1 Hz',
      elevation: '940 m',
    },
    align: 'right',
    progressStop: 0.75,
    bgTop: '#36073E',
    bgMid: '#8F155A',
    bgBottom: '#E1395E',
    orbColor: '#FFE4E6',
    orbGlow: '#FB7185',
    textPrimary: '#FFF1F2',
    textSecondary: '#FFD6DF',
    textMuted: '#FDA4BA',
    borderHairline: 'rgba(255, 241, 242, 0.18)',
    accent: '#FDBA74',
    accentText: '#3A0644',
    headerBg: 'rgba(54, 7, 62, 0.64)',
    layerFar: '#7E1352',
    layerMid: '#4C0A3B',
    layerNear: '#260421',
    wingOuter: '#F43F5E',
    wingMid: '#C026D3',
    wingInner: '#FB923C',
    wingHighlight: '#FFE4E6',
    wingVein: '#260524',
    wingRim: '#1A0318',
    wingSpot: '#FFF5F5',
    bodyColor: '#210722',
    auraColor: '#F472B6',
    particlePrimary: '#FDBA74',
    particleSecondary: '#F9A8D4',
  },
  {
    id: 'dusk',
    imageSrc: '/src/assets/images/real_butterfly_gold_1798459140613.jpg',
    index: '05',
    navLabel: 'Dusk',
    chapterTitle: 'Stillness',
    speciesName: 'Midnight Gold',
    latinName: 'Actias aurea',
    headline: 'Resting among quiet stars.',
    body: 'As air cools, wingbeats slow to a gentle glide. Select any species below to shift the resting butterfly live across the entire color spectrum, or launch a smooth flight back down the page.',
    pullNote: 'Every chapter remains one continuous curve of color, depth, and wing elevation.',
    metrics: {
      wavelength: '576 nm',
      wingbeat: '2.8 Hz',
      elevation: '2,150 m',
    },
    align: 'left',
    progressStop: 1.0,
    bgTop: '#090F21',
    bgMid: '#181C42',
    bgBottom: '#2B2B68',
    orbColor: '#FEF9C3',
    orbGlow: '#FACC15',
    textPrimary: '#F8FAFC',
    textSecondary: '#DCE4F5',
    textMuted: '#9FB0D6',
    borderHairline: 'rgba(248, 250, 252, 0.16)',
    accent: '#FDE047',
    accentText: '#0F172A',
    headerBg: 'rgba(9, 15, 33, 0.72)',
    layerFar: '#212554',
    layerMid: '#131738',
    layerNear: '#090C1F',
    wingOuter: '#F59E0B',
    wingMid: '#6366F1',
    wingInner: '#FEF08A',
    wingHighlight: '#FFFBEB',
    wingVein: '#0B0F26',
    wingRim: '#070A1A',
    wingSpot: '#FEF9C3',
    bodyColor: '#0E1228',
    auraColor: '#FDE047',
    particlePrimary: '#FDE047',
    particleSecondary: '#C7D2FE',
  },
];

export interface InterpolatedScene {
  progress: number;
  activeIndex: number;
  bgTop: string;
  bgMid: string;
  bgBottom: string;
  orbColor: string;
  orbGlow: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  borderHairline: string;
  accent: string;
  accentText: string;
  headerBg: string;
  layerFar: string;
  layerMid: string;
  layerNear: string;
  wingOuter: string;
  wingMid: string;
  wingInner: string;
  wingHighlight: string;
  wingVein: string;
  wingRim: string;
  wingSpot: string;
  bodyColor: string;
  auraColor: string;
  particlePrimary: string;
  particleSecondary: string;
  // Interpolated flight kinematics
  butterflyX: number; // viewport width % offset from center (-25..25)
  butterflyY: number; // viewport height % offset from center (-10..10)
  butterflyScale: number;
  bodyRoll: number; // Z tilt degrees
  bodyPitch: number; // X tilt degrees
  bodyYaw: number; // Y turn degrees
  orbY: number; // viewport height %
  orbX: number; // viewport width %
  isLightBackdrop: boolean;
  speciesWeights: number[]; // continuous cross-fade opacity for each of the 5 real specimens
}

export function hexToRgb(hex: string): RGB {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

export function rgbToHex({ r, g, b }: RGB): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return (
    '#' +
    ((1 << 24) | (clamp(r) << 16) | (clamp(g) << 8) | clamp(b))
      .toString(16)
      .slice(1)
  );
}

export function parseRgba(input: string): { r: number; g: number; b: number; a: number } {
  const match = input.match(/rgba?\(([^)]+)\)/);
  if (!match) {
    const rgb = hexToRgb(input);
    return { ...rgb, a: 1 };
  }
  const parts = match[1].split(',').map((s) => parseFloat(s.trim()));
  return { r: parts[0] ?? 0, g: parts[1] ?? 0, b: parts[2] ?? 0, a: parts[3] ?? 1 };
}

export function rgbToHsl({ r, g, b }: RGB): { h: number; s: number; l: number } {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      default:
        h = (rn - gn) / d + 4;
        break;
    }
    h /= 6;
  }

  return { h: h * 360, s, l };
}

export function hslToHex(h: number, s: number, l: number): string {
  const hue = ((h % 360) + 360) % 360;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0;
  let g = 0;
  let b = 0;

  if (hue < 60) {
    r = c;
    g = x;
  } else if (hue < 120) {
    r = x;
    g = c;
  } else if (hue < 180) {
    g = c;
    b = x;
  } else if (hue < 240) {
    g = x;
    b = c;
  } else if (hue < 300) {
    r = x;
    b = c;
  } else {
    r = c;
    b = x;
  }

  return rgbToHex({
    r: (r + m) * 255,
    g: (g + m) * 255,
    b: (b + m) * 255,
  });
}

export function lerpColor(a: string, b: string, t: number): string {
  const ca = hexToRgb(a);
  const cb = hexToRgb(b);
  return rgbToHex({
    r: ca.r + (cb.r - ca.r) * t,
    g: ca.g + (cb.g - ca.g) * t,
    b: ca.b + (cb.b - ca.b) * t,
  });
}

export function lerpColorVibrant(a: string, b: string, t: number): string {
  const ha = rgbToHsl(hexToRgb(a));
  const hb = rgbToHsl(hexToRgb(b));
  let dh = hb.h - ha.h;
  if (dh > 180) dh -= 360;
  if (dh < -180) dh += 360;
  const h = ha.h + dh * t;
  const s = ha.s + (hb.s - ha.s) * t;
  const l = ha.l + (hb.l - ha.l) * t;
  return hslToHex(h, s, l);
}

export function lerpRgba(a: string, b: string, t: number): string {
  const ca = parseRgba(a);
  const cb = parseRgba(b);
  const r = Math.round(ca.r + (cb.r - ca.r) * t);
  const g = Math.round(ca.g + (cb.g - ca.g) * t);
  const bl = Math.round(ca.b + (cb.b - ca.b) * t);
  const al = Number((ca.a + (cb.a - ca.a) * t).toFixed(3));
  return `rgba(${r}, ${g}, ${bl}, ${al})`;
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function smoothstep(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

interface FlightWaypoint {
  p: number;
  x: number;
  y: number;
  scale: number;
  roll: number;
  pitch: number;
  yaw: number;
  orbX: number;
  orbY: number;
}

const WAYPOINTS: FlightWaypoint[] = [
  { p: 0.0, x: 20, y: 0, scale: 1.06, roll: -12, pitch: 18, yaw: -16, orbX: 74, orbY: 24 },
  { p: 0.25, x: -20, y: 2, scale: 1.0, roll: 16, pitch: 24, yaw: 18, orbX: 28, orbY: 30 },
  { p: 0.5, x: 19, y: -3, scale: 1.12, roll: -14, pitch: 14, yaw: -12, orbX: 68, orbY: 20 },
  { p: 0.75, x: -19, y: 2, scale: 1.03, roll: 14, pitch: 22, yaw: 14, orbX: 30, orbY: 44 },
  { p: 1.0, x: 18, y: -1, scale: 1.05, roll: -8, pitch: 16, yaw: -10, orbX: 70, orbY: 28 },
];

export function sampleScene(rawProgress: number, overridePalette?: ChapterPalette | null): InterpolatedScene {
  const p = Math.max(0, Math.min(1, rawProgress));
  const count = CHAPTERS.length - 1;
  const scaled = p * count;
  const seg = Math.min(count - 1, Math.floor(scaled));
  const localT = smoothstep(scaled - seg);

  const a = CHAPTERS[seg];
  const b = CHAPTERS[seg + 1];

  const wpA = WAYPOINTS[seg];
  const wpB = WAYPOINTS[seg + 1];

  // Graceful lateral banking curve mid-transition
  const arcSwing = Math.sin(localT * Math.PI);
  const swingDir = seg % 2 === 0 ? -1 : 1;

  const activeIndex = Math.round(scaled);
  const bgTop = lerpColorVibrant(a.bgTop, b.bgTop, localT);
  const bgMid = lerpColorVibrant(a.bgMid, b.bgMid, localT);
  const bgBottom = lerpColorVibrant(a.bgBottom, b.bgBottom, localT);

  const wingSourceA = overridePalette ?? a;
  const wingSourceB = overridePalette ?? b;
  const wingT = overridePalette ? 1 : localT;

  const midRgb = hexToRgb(bgMid);
  const luminance = (0.299 * midRgb.r + 0.587 * midRgb.g + 0.114 * midRgb.b) / 255;

  // Keep foreground ink crisp across light-to-dark transitions instead of passing through low-contrast gray
  const inkT = seg === 0 ? smoothstep((localT - 0.34) / 0.18) : localT;

  // Compute smooth continuous weights for the 5 real photographic butterfly specimens
  const speciesWeights = CHAPTERS.map((ch, idx) => {
    if (overridePalette) {
      return ch.id === overridePalette.id ? 1 : 0;
    }
    if (idx === seg) return 1 - localT;
    if (idx === seg + 1) return localT;
    return 0;
  });

  return {
    progress: p,
    activeIndex,
    bgTop,
    bgMid,
    bgBottom,
    orbColor: lerpColorVibrant(a.orbColor, b.orbColor, localT),
    orbGlow: lerpColorVibrant(a.orbGlow, b.orbGlow, localT),
    textPrimary: lerpColor(a.textPrimary, b.textPrimary, inkT),
    textSecondary: lerpColor(a.textSecondary, b.textSecondary, inkT),
    textMuted: lerpColor(a.textMuted, b.textMuted, inkT),
    borderHairline: lerpRgba(a.borderHairline, b.borderHairline, inkT),
    accent: overridePalette ? overridePalette.accent : lerpColorVibrant(a.accent, b.accent, localT),
    accentText: overridePalette ? overridePalette.accentText : lerpColor(a.accentText, b.accentText, inkT),
    headerBg: lerpRgba(a.headerBg, b.headerBg, localT),
    layerFar: lerpColorVibrant(a.layerFar, b.layerFar, localT),
    layerMid: lerpColorVibrant(a.layerMid, b.layerMid, localT),
    layerNear: lerpColorVibrant(a.layerNear, b.layerNear, localT),
    wingOuter: lerpColorVibrant(wingSourceA.wingOuter, wingSourceB.wingOuter, wingT),
    wingMid: lerpColorVibrant(wingSourceA.wingMid, wingSourceB.wingMid, wingT),
    wingInner: lerpColorVibrant(wingSourceA.wingInner, wingSourceB.wingInner, wingT),
    wingHighlight: lerpColorVibrant(wingSourceA.wingHighlight, wingSourceB.wingHighlight, wingT),
    wingVein: lerpColor(wingSourceA.wingVein, wingSourceB.wingVein, wingT),
    wingRim: lerpColor(wingSourceA.wingRim, wingSourceB.wingRim, wingT),
    wingSpot: lerpColor(wingSourceA.wingSpot, wingSourceB.wingSpot, wingT),
    bodyColor: lerpColor(wingSourceA.bodyColor, wingSourceB.bodyColor, wingT),
    auraColor: lerpColorVibrant(wingSourceA.auraColor, wingSourceB.auraColor, wingT),
    particlePrimary: lerpColorVibrant(wingSourceA.particlePrimary, wingSourceB.particlePrimary, wingT),
    particleSecondary: lerpColorVibrant(wingSourceA.particleSecondary, wingSourceB.particleSecondary, wingT),
    butterflyX: lerp(wpA.x, wpB.x, localT),
    butterflyY: lerp(wpA.y, wpB.y, localT) - arcSwing * 5.5,
    butterflyScale: lerp(wpA.scale, wpB.scale, localT) + arcSwing * 0.06,
    bodyRoll: lerp(wpA.roll, wpB.roll, localT) + arcSwing * 14 * swingDir,
    bodyPitch: lerp(wpA.pitch, wpB.pitch, localT) + arcSwing * 6,
    bodyYaw: lerp(wpA.yaw, wpB.yaw, localT) + arcSwing * 12 * swingDir,
    orbX: lerp(wpA.orbX, wpB.orbX, localT),
    orbY: lerp(wpA.orbY, wpB.orbY, localT),
    isLightBackdrop: luminance > 0.52,
    speciesWeights,
  };
}
