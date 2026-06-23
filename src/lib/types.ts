// Type definitions for PhotoSet

export interface Camera {
  id: string;
  brand: string;
  model: string;
  sensor_type: 'Full Frame' | 'APS-C' | 'Micro Four Thirds';
  max_iso: number;
  min_aperture: number;
  created_at?: string;
}

export type PhotoStyle =
  | 'portrait'
  | 'paysage'
  | 'street'
  | 'macro'
  | 'produit'
  | 'événement'
  | 'astro';

export type PhotoEnvironment =
  | 'extérieur ensoleillé'
  | 'nuageux'
  | 'golden hour'
  | 'coucher de soleil'
  | 'intérieur naturel'
  | 'studio'
  | 'nuit'
  | 'contre-jour'
  | 'forêt';

export interface CameraSettings {
  aperture: string;         // e.g. "f/2.8"
  shutter_speed: string;    // e.g. "1/500" or "20s"
  iso: number;              // e.g. 400
  mode: 'M' | 'Av' | 'Tv' | 'P';
  wb: string;               // e.g. "Auto" or "Nuageux (6500K)"
  focus: string;            // e.g. "AF-C suivi visage"
}

export interface RecommendationResult {
  settings: CameraSettings;
  explanation: string;
  explanation_fr: string;
  source: 'algorithm' | 'gemini' | 'seed';
  confidence?: number;
}

export interface Scenario {
  id: string;
  name: string;
  style: PhotoStyle;
  environment: PhotoEnvironment;
  settings: CameraSettings;
  explanation: string;
  explanation_fr: string;
  created_at?: string;
}

export interface Preset {
  id: string;
  user_id: string;
  camera_id?: string;
  name: string;
  settings: CameraSettings;
  tags: string[];
  notes?: string;
  created_at: string;
  updated_at: string;
  cameras?: Camera;
}

export interface HistoryEntry {
  id: string;
  user_id: string;
  camera_id?: string;
  scene_description?: string;
  style?: PhotoStyle;
  environment?: PhotoEnvironment;
  settings: CameraSettings;
  explanation?: string;
  tested: boolean;
  rating?: number;
  source: 'algorithm' | 'gemini' | 'seed';
  created_at: string;
  cameras?: Camera;
}

export interface UserOptions {
  movingSubject: boolean;
  deepDOF: boolean;
  creativeBokeh: boolean;
}
