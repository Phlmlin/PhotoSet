import {
  CameraSettings,
  PhotoStyle,
  PhotoEnvironment,
  UserOptions,
  RecommendationResult,
} from '@/lib/types';

// ─── Lookup tables ────────────────────────────────────────────────────────────

const APERTURE_MAP: Record<PhotoStyle, Record<PhotoEnvironment | 'default', string>> = {
  portrait: {
    'extérieur ensoleillé': 'f/1.8',
    'golden hour': 'f/1.8',
    'coucher de soleil': 'f/2.0',
    'contre-jour': 'f/2.8',
    'nuageux': 'f/2.0',
    'intérieur naturel': 'f/1.8',
    'studio': 'f/8',
    'nuit': 'f/1.4',
    'forêt': 'f/2.8',
    default: 'f/2.0',
  },
  paysage: {
    'extérieur ensoleillé': 'f/8',
    'golden hour': 'f/8',
    'coucher de soleil': 'f/8',
    'nuageux': 'f/10',
    'contre-jour': 'f/11',
    'intérieur naturel': 'f/8',
    'studio': 'f/8',
    'nuit': 'f/4',
    'forêt': 'f/5.6',
    default: 'f/8',
  },
  street: {
    'extérieur ensoleillé': 'f/5.6',
    'golden hour': 'f/4',
    'coucher de soleil': 'f/4',
    'nuageux': 'f/4',
    'contre-jour': 'f/5.6',
    'intérieur naturel': 'f/2.8',
    'studio': 'f/5.6',
    'nuit': 'f/2.8',
    'forêt': 'f/4',
    default: 'f/5.6',
  },
  macro: {
    'extérieur ensoleillé': 'f/4',
    'golden hour': 'f/4',
    'coucher de soleil': 'f/5.6',
    'nuageux': 'f/5.6',
    'contre-jour': 'f/5.6',
    'intérieur naturel': 'f/5.6',
    'studio': 'f/8',
    'nuit': 'f/4',
    'forêt': 'f/5.6',
    default: 'f/5.6',
  },
  produit: {
    'extérieur ensoleillé': 'f/8',
    'golden hour': 'f/8',
    'coucher de soleil': 'f/8',
    'nuageux': 'f/8',
    'contre-jour': 'f/8',
    'intérieur naturel': 'f/8',
    'studio': 'f/11',
    'nuit': 'f/8',
    'forêt': 'f/8',
    default: 'f/11',
  },
  événement: {
    'extérieur ensoleillé': 'f/4',
    'golden hour': 'f/2.8',
    'coucher de soleil': 'f/2.8',
    'nuageux': 'f/2.8',
    'contre-jour': 'f/2.8',
    'intérieur naturel': 'f/2.8',
    'studio': 'f/4',
    'nuit': 'f/2.8',
    'forêt': 'f/2.8',
    default: 'f/2.8',
  },
  astro: {
    'extérieur ensoleillé': 'f/4',
    'golden hour': 'f/4',
    'coucher de soleil': 'f/4',
    'nuageux': 'f/4',
    'contre-jour': 'f/4',
    'intérieur naturel': 'f/4',
    'studio': 'f/4',
    'nuit': 'f/2.8',
    'forêt': 'f/2.8',
    default: 'f/2.8',
  },
};

const SHUTTER_MAP: Record<PhotoStyle, Record<PhotoEnvironment | 'default', string>> = {
  portrait: {
    'extérieur ensoleillé': '1/1000',
    'golden hour': '1/500',
    'coucher de soleil': '1/250',
    'nuageux': '1/250',
    'contre-jour': '1/500',
    'intérieur naturel': '1/125',
    'studio': '1/160',
    'nuit': '1/100',
    'forêt': '1/125',
    default: '1/250',
  },
  paysage: {
    'extérieur ensoleillé': '1/200',
    'golden hour': '1/60',
    'coucher de soleil': '1/30',
    'nuageux': '1/30',
    'contre-jour': '1/250',
    'intérieur naturel': '1/15',
    'studio': '1/160',
    'nuit': '30s',
    'forêt': '1/60',
    default: '1/125',
  },
  street: {
    'extérieur ensoleillé': '1/500',
    'golden hour': '1/250',
    'coucher de soleil': '1/200',
    'nuageux': '1/250',
    'contre-jour': '1/500',
    'intérieur naturel': '1/125',
    'studio': '1/250',
    'nuit': '1/60',
    'forêt': '1/250',
    default: '1/500',
  },
  macro: {
    'extérieur ensoleillé': '1/250',
    'golden hour': '1/200',
    'coucher de soleil': '1/160',
    'nuageux': '1/160',
    'contre-jour': '1/250',
    'intérieur naturel': '1/125',
    'studio': '1/160',
    'nuit': '1/100',
    'forêt': '1/160',
    default: '1/250',
  },
  produit: {
    'extérieur ensoleillé': '1/200',
    'golden hour': '1/200',
    'coucher de soleil': '1/160',
    'nuageux': '1/160',
    'contre-jour': '1/200',
    'intérieur naturel': '1/60',
    'studio': '1/160',
    'nuit': '1/160',
    'forêt': '1/160',
    default: '1/160',
  },
  événement: {
    'extérieur ensoleillé': '1/1000',
    'golden hour': '1/500',
    'coucher de soleil': '1/500',
    'nuageux': '1/500',
    'contre-jour': '1/500',
    'intérieur naturel': '1/250',
    'studio': '1/500',
    'nuit': '1/100',
    'forêt': '1/500',
    default: '1/500',
  },
  astro: {
    'extérieur ensoleillé': '1/1000',
    'golden hour': '1/500',
    'coucher de soleil': '1/500',
    'nuageux': '1/500',
    'contre-jour': '1/500',
    'intérieur naturel': '1/500',
    'studio': '1/500',
    'nuit': '20s',
    'forêt': '20s',
    default: '20s',
  },
};

const ISO_MAP: Record<PhotoStyle, Record<PhotoEnvironment | 'default', number>> = {
  portrait: {
    'extérieur ensoleillé': 100,
    'golden hour': 200,
    'coucher de soleil': 400,
    'nuageux': 400,
    'contre-jour': 400,
    'intérieur naturel': 800,
    'studio': 100,
    'nuit': 3200,
    'forêt': 1600,
    default: 400,
  },
  paysage: {
    'extérieur ensoleillé': 100,
    'golden hour': 100,
    'coucher de soleil': 100,
    'nuageux': 200,
    'contre-jour': 100,
    'intérieur naturel': 1600,
    'studio': 100,
    'nuit': 100,
    'forêt': 800,
    default: 100,
  },
  street: {
    'extérieur ensoleillé': 200,
    'golden hour': 400,
    'coucher de soleil': 800,
    'nuageux': 400,
    'contre-jour': 400,
    'intérieur naturel': 1600,
    'studio': 200,
    'nuit': 6400,
    'forêt': 1600,
    default: 400,
  },
  macro: {
    'extérieur ensoleillé': 100,
    'golden hour': 200,
    'coucher de soleil': 400,
    'nuageux': 400,
    'contre-jour': 200,
    'intérieur naturel': 800,
    'studio': 100,
    'nuit': 1600,
    'forêt': 800,
    default: 200,
  },
  produit: {
    'extérieur ensoleillé': 100,
    'golden hour': 100,
    'coucher de soleil': 100,
    'nuageux': 100,
    'contre-jour': 100,
    'intérieur naturel': 400,
    'studio': 100,
    'nuit': 100,
    'forêt': 100,
    default: 100,
  },
  événement: {
    'extérieur ensoleillé': 200,
    'golden hour': 400,
    'coucher de soleil': 800,
    'nuageux': 400,
    'contre-jour': 800,
    'intérieur naturel': 1600,
    'studio': 200,
    'nuit': 3200,
    'forêt': 1600,
    default: 800,
  },
  astro: {
    'extérieur ensoleillé': 100,
    'golden hour': 100,
    'coucher de soleil': 100,
    'nuageux': 100,
    'contre-jour': 100,
    'intérieur naturel': 100,
    'studio': 100,
    'nuit': 3200,
    'forêt': 3200,
    default: 3200,
  },
};

const MODE_MAP: Record<PhotoStyle, CameraSettings['mode']> = {
  portrait: 'Av',
  paysage: 'Av',
  street: 'Tv',
  macro: 'M',
  produit: 'M',
  événement: 'Tv',
  astro: 'M',
};

const WB_MAP: Record<PhotoEnvironment, string> = {
  'extérieur ensoleillé': 'Lumière du jour (5500K)',
  'golden hour': 'Ombre (7000K)',
  'coucher de soleil': 'Ombre (7500K)',
  'nuageux': 'Nuageux (6500K)',
  'contre-jour': 'Ensoleillé',
  'intérieur naturel': 'Auto',
  'studio': 'Flash (5500K)',
  'nuit': 'Auto',
  'forêt': 'Ombre (7000K)',
};

const FOCUS_MAP: Record<PhotoStyle, Record<PhotoEnvironment | 'default', string>> = {
  portrait: { default: 'AF-C détection yeux', studio: 'AF-S détection visage', nuit: 'AF-C détection visage', 'extérieur ensoleillé': 'AF-C détection yeux', 'golden hour': 'AF-C détection yeux', 'coucher de soleil': 'AF-C détection visage', nuageux: 'AF-C détection yeux', 'contre-jour': 'AF-S sur visage', 'intérieur naturel': 'AF-C détection visage', forêt: 'AF-C détection visage' },
  paysage: { default: 'AF-S sur sujet principal', studio: 'MF précis', nuit: 'MF infini (∞)', 'extérieur ensoleillé': 'AF-S f/8 hyperfocale', 'golden hour': 'AF-S sur sujet', 'coucher de soleil': 'AF-S sur sujet', nuageux: 'AF-S sur sujet', 'contre-jour': 'AF-S sur sujet', 'intérieur naturel': 'AF-S ou MF', forêt: 'AF-S ou MF' },
  street: { default: 'AF-C Zone large', studio: 'AF-C Zone large', nuit: 'AF-C zone centrale', 'extérieur ensoleillé': 'AF-C Zone large', 'golden hour': 'AF-C Zone large', 'coucher de soleil': 'AF-C Zone large', nuageux: 'AF-C Zone large', 'contre-jour': 'AF-C Zone large', 'intérieur naturel': 'AF-C zone centrale', forêt: 'AF-C Zone large' },
  macro: { default: 'MF avec focus peaking', studio: 'MF précis sur rails', nuit: 'MF avec focus peaking', 'extérieur ensoleillé': 'MF avec focus peaking', 'golden hour': 'MF avec focus peaking', 'coucher de soleil': 'MF avec focus peaking', nuageux: 'MF avec focus peaking', 'contre-jour': 'MF avec focus peaking', 'intérieur naturel': 'MF sur rails', forêt: 'MF avec focus peaking' },
  produit: { default: 'MF précis ou AF-S', studio: 'MF précis ou AF-S', nuit: 'MF précis', 'extérieur ensoleillé': 'AF-S ou MF', 'golden hour': 'AF-S ou MF', 'coucher de soleil': 'AF-S ou MF', nuageux: 'AF-S ou MF', 'contre-jour': 'AF-S ou MF', 'intérieur naturel': 'MF précis ou AF-S', forêt: 'AF-S ou MF' },
  événement: { default: 'AF-C suivi sujet', studio: 'AF-C suivi sujet', nuit: 'AF-C détection visage', 'extérieur ensoleillé': 'AF-C suivi sujet', 'golden hour': 'AF-C suivi sujet', 'coucher de soleil': 'AF-C suivi sujet', nuageux: 'AF-C suivi sujet', 'contre-jour': 'AF-C suivi sujet', 'intérieur naturel': 'AF-C détection visage', forêt: 'AF-C suivi sujet' },
  astro: { default: 'MF infini (∞)', studio: 'MF', nuit: 'MF infini (∞)', 'extérieur ensoleillé': 'AF-S', 'golden hour': 'AF-S', 'coucher de soleil': 'AF-S', nuageux: 'AF-S', 'contre-jour': 'AF-S', 'intérieur naturel': 'MF', forêt: 'MF infini (∞)' },
};

// ─── Main algorithm ────────────────────────────────────────────────────────────

export function computeRecommendation(
  style: PhotoStyle,
  environment: PhotoEnvironment,
  options: UserOptions,
  maxIso = 51200,
  minAperture = 1.4
): RecommendationResult {
  // Get base values
  let aperture =
    (APERTURE_MAP[style][environment] as string | undefined) ??
    APERTURE_MAP[style].default;
  let shutterSpeed =
    (SHUTTER_MAP[style][environment] as string | undefined) ??
    SHUTTER_MAP[style].default;
  let iso =
    (ISO_MAP[style][environment] as number | undefined) ??
    ISO_MAP[style].default;
  const mode = MODE_MAP[style];
  const wb = WB_MAP[environment];
  const focus =
    (FOCUS_MAP[style][environment] as string | undefined) ??
    FOCUS_MAP[style].default;

  const explanations: string[] = [];

  // Apply user option overrides
  if (options.creativeBokeh) {
    const minAp = Math.max(minAperture, 1.2);
    aperture = `f/${minAp}`;
    // Need to compensate with faster shutter
    const currentShutter = parseShutterToSeconds(shutterSpeed);
    shutterSpeed = secondsToShutter(Math.max(currentShutter / 2, 1 / 4000));
    explanations.push(`Bokeh maximal → ouverture à f/${minAp}`);
  }

  if (options.movingSubject) {
    // Ensure shutter is fast enough for motion
    const currentShutter = parseShutterToSeconds(shutterSpeed);
    if (currentShutter > 1 / 250) {
      shutterSpeed = '1/500';
      // May need to bump ISO
      if (iso < 400) iso = Math.min(iso * 2, maxIso);
      explanations.push('Sujet en mouvement → vitesse ≥ 1/500');
    }
  }

  if (options.deepDOF) {
    aperture = 'f/11';
    explanations.push('Profondeur de champ forte → f/11');
  }

  // Cap ISO to camera max
  iso = Math.min(iso, maxIso);

  const baseExplanation = buildExplanation(style, environment, aperture, shutterSpeed, iso);
  const extraNotes = explanations.length > 0 ? ` — ${explanations.join(', ')}` : '';

  const settings: CameraSettings = {
    aperture,
    shutter_speed: shutterSpeed,
    iso,
    mode,
    wb,
    focus,
  };

  return {
    settings,
    explanation: baseExplanation + extraNotes,
    explanation_fr: baseExplanation + extraNotes,
    source: 'algorithm',
    confidence: 0.8,
  };
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function parseShutterToSeconds(shutter: string): number {
  if (shutter.endsWith('s')) return parseFloat(shutter);
  if (shutter.startsWith('1/')) return 1 / parseInt(shutter.slice(2));
  return parseFloat(shutter);
}

function secondsToShutter(seconds: number): string {
  if (seconds >= 1) return `${seconds}s`;
  return `1/${Math.round(1 / seconds)}`;
}

function buildExplanation(
  style: PhotoStyle,
  environment: PhotoEnvironment,
  aperture: string,
  shutter: string,
  iso: number
): string {
  const apertureNum = parseFloat(aperture.replace('f/', ''));
  const shutterSecs = parseShutterToSeconds(shutter);

  const parts: string[] = [];

  if (apertureNum <= 2) parts.push(`${aperture} pour un beau bokeh`);
  else if (apertureNum >= 8) parts.push(`${aperture} pour la netteté maximale`);
  else parts.push(`${aperture} pour l'équilibre bokeh/netteté`);

  if (shutterSecs <= 1 / 500) parts.push(`${shutter} pour figer le mouvement`);
  else if (shutterSecs >= 1) parts.push(`${shutter} pour capter la lumière`);
  else parts.push(`${shutter} pour éviter le flou de bougé`);

  if (iso >= 3200) parts.push(`ISO ${iso} boosté pour la faible lumière`);
  else if (iso <= 100) parts.push(`ISO ${iso} pour image ultra propre`);
  else parts.push(`ISO ${iso}`);

  return parts.join(' · ');
}
