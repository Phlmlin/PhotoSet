// Offline seed data - mirrors what's in Supabase but available without network

import { Camera, Scenario } from '@/lib/types';

export const SEED_CAMERAS: Camera[] = [
  { id: 'canon-r6-ii', brand: 'Canon', model: 'EOS R6 Mark II', sensor_type: 'Full Frame', max_iso: 204800, min_aperture: 1.8 },
  { id: 'canon-r5', brand: 'Canon', model: 'EOS R5', sensor_type: 'Full Frame', max_iso: 51200, min_aperture: 1.2 },
  { id: 'canon-r10', brand: 'Canon', model: 'EOS R10', sensor_type: 'APS-C', max_iso: 32000, min_aperture: 3.5 },
  { id: 'sony-a7rv', brand: 'Sony', model: 'A7R V', sensor_type: 'Full Frame', max_iso: 32000, min_aperture: 1.4 },
  { id: 'sony-a7iv', brand: 'Sony', model: 'A7 IV', sensor_type: 'Full Frame', max_iso: 51200, min_aperture: 1.8 },
  { id: 'sony-zve10', brand: 'Sony', model: 'ZV-E10', sensor_type: 'APS-C', max_iso: 32000, min_aperture: 3.5 },
  { id: 'nikon-z8', brand: 'Nikon', model: 'Z8', sensor_type: 'Full Frame', max_iso: 102400, min_aperture: 1.2 },
  { id: 'nikon-z6iii', brand: 'Nikon', model: 'Z6 III', sensor_type: 'Full Frame', max_iso: 64000, min_aperture: 1.8 },
  { id: 'fuji-xt5', brand: 'Fujifilm', model: 'X-T5', sensor_type: 'APS-C', max_iso: 51200, min_aperture: 1.4 },
  { id: 'fuji-x100vi', brand: 'Fujifilm', model: 'X100VI', sensor_type: 'APS-C', max_iso: 51200, min_aperture: 2.0 },
  { id: 'om-5', brand: 'OM System', model: 'OM-5', sensor_type: 'Micro Four Thirds', max_iso: 25600, min_aperture: 1.8 },
  { id: 'panasonic-g9ii', brand: 'Panasonic', model: 'Lumix G9 II', sensor_type: 'Micro Four Thirds', max_iso: 25600, min_aperture: 1.7 },
];

export const SEED_SCENARIOS: Scenario[] = [
  {
    id: 's1', name: 'Portrait lumière naturelle douce', style: 'portrait', environment: 'intérieur naturel',
    settings: { aperture: 'f/1.8', shutter_speed: '1/125', iso: 800, mode: 'Av', wb: 'Auto', focus: 'AF-C Suivi visage' },
    explanation: 'Wide aperture creates beautiful bokeh. Medium shutter freeze normal movement.',
    explanation_fr: 'Grande ouverture pour un beau bokeh. Vitesse moyenne pour figer les légers mouvements. ISO élevé pour la lumière intérieure.',
  },
  {
    id: 's2', name: 'Paysage au lever du soleil', style: 'paysage', environment: 'golden hour',
    settings: { aperture: 'f/8', shutter_speed: '1/60', iso: 100, mode: 'M', wb: 'Nuageux (6000K)', focus: 'AF-S sur sujet principal' },
    explanation: 'Small aperture for maximum sharpness. Low ISO for clean image.',
    explanation_fr: 'Petite ouverture pour une netteté maximale. ISO bas pour image propre.',
  },
  {
    id: 's3', name: 'Street photo dynamique', style: 'street', environment: 'extérieur ensoleillé',
    settings: { aperture: 'f/5.6', shutter_speed: '1/500', iso: 400, mode: 'Tv', wb: 'Lumière du jour', focus: 'AF-C Zone large' },
    explanation: 'Priority shutter speed to freeze decisive moment.',
    explanation_fr: 'Priorité vitesse pour figer le moment décisif. Ouverture modérée pour conserver le contexte.',
  },
  {
    id: 's4', name: 'Bokeh maximal portrait créatif', style: 'portrait', environment: 'extérieur ensoleillé',
    settings: { aperture: 'f/1.4', shutter_speed: '1/2000', iso: 100, mode: 'Av', wb: 'Auto', focus: 'AF-C détection yeux' },
    explanation: 'Maximum aperture for extreme bokeh. Fast shutter to compensate bright sun.',
    explanation_fr: 'Ouverture maximum pour bokeh extrême. Vitesse rapide pour compenser le soleil à f/1.4.',
  },
  {
    id: 's5', name: 'Astro - Voie Lactée', style: 'astro', environment: 'nuit',
    settings: { aperture: 'f/2.8', shutter_speed: '20s', iso: 3200, mode: 'M', wb: '3200K', focus: 'MF infini (∞)' },
    explanation: 'Wide aperture to collect starlight. 20s rule to avoid star trails.',
    explanation_fr: 'Grande ouverture pour capter la lumière des étoiles. Règle des 20s pour éviter les traînées.',
  },
];
