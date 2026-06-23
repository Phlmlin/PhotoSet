'use client';

import { RecommendationResult, Camera, PhotoStyle, PhotoEnvironment } from '@/lib/types';
import { X, Maximize2 } from 'lucide-react';

interface FieldModeViewProps {
  result: RecommendationResult;
  camera: Camera | null;
  style: PhotoStyle | null;
  environment: PhotoEnvironment | null;
  onClose: () => void;
}

export function FieldModeView({ result, camera, style, environment, onClose }: FieldModeViewProps) {
  const { settings } = result;

  return (
    <div className="fixed inset-0 z-50 bg-zinc-950 flex flex-col p-4 select-none">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-amber-500">MODE TERRAIN</p>
          {camera && (
            <p className="text-sm text-zinc-400">{camera.brand} {camera.model}</p>
          )}
        </div>
        <button
          onClick={onClose}
          className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600"
        >
          <X size={20} />
        </button>
      </div>

      {/* Big settings */}
      <div className="flex-1 flex flex-col justify-center gap-3">
        {/* Row 1: Key settings */}
        <div className="grid grid-cols-3 gap-3">
          <BigBlock label="OUVERTURE" value={settings.aperture} accent />
          <BigBlock label="VITESSE" value={settings.shutter_speed} />
          <BigBlock label="ISO" value={String(settings.iso)} />
        </div>

        {/* Row 2: Mode, WB */}
        <div className="grid grid-cols-2 gap-3">
          <BigBlock label="MODE" value={settings.mode} />
          <BigBlock label="WB" value={settings.wb.split(' ')[0]} sub={settings.wb.includes('(') ? settings.wb.match(/\(([^)]+)\)/)?.[1] : undefined} />
        </div>

        {/* Focus */}
        <div className="glass-gold rounded-2xl p-4 text-center">
          <p className="text-xs font-semibold text-amber-500 uppercase tracking-wider mb-1">Mise au point</p>
          <p className="text-xl font-bold text-white">{settings.focus}</p>
        </div>
      </div>

      {/* Explanation */}
      <div className="mt-4 p-4 bg-zinc-900/80 rounded-2xl border border-zinc-800">
        <p className="text-sm text-zinc-300 leading-relaxed text-center">{result.explanation_fr}</p>
      </div>

      {/* Context */}
      {(style || environment) && (
        <div className="flex items-center justify-center gap-2 mt-3">
          {style && (
            <span className="px-3 py-1 rounded-full text-xs bg-zinc-800 text-zinc-400">{style}</span>
          )}
          {environment && (
            <span className="px-3 py-1 rounded-full text-xs bg-zinc-800 text-zinc-400">{environment}</span>
          )}
        </div>
      )}
    </div>
  );
}

function BigBlock({
  label,
  value,
  sub,
  accent,
}: {
  label: string;
  value: string;
  sub?: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-2xl py-4 px-2 ${
        accent ? 'glass-gold' : 'bg-zinc-900 border border-zinc-800'
      }`}
    >
      <span
        className={`font-black tracking-tight leading-none field-mode-value ${
          accent ? 'text-amber-400' : 'text-white'
        }`}
      >
        {value}
      </span>
      {sub && <span className="text-xs text-zinc-500 mt-1">{sub}</span>}
      <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500 mt-1.5">
        {label}
      </span>
    </div>
  );
}
