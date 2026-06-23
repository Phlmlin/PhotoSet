'use client';

import { PhotoStyle, PhotoEnvironment, UserOptions } from '@/lib/types';
import {
  User, Mountain, MapPin, Flower2, Package, CalendarDays, Star,
  Sun, Cloud, Sunset, Lamp, Building2, Moon, Contrast, Trees,
  Footprints, Aperture, AlignJustify,
} from 'lucide-react';

interface QuickSettingsProps {
  selectedStyles: PhotoStyle[];
  selectedEnvs: PhotoEnvironment[];
  options: UserOptions;
  onStyleChange: (styles: PhotoStyle[]) => void;
  onEnvChange: (envs: PhotoEnvironment[]) => void;
  onOptionsChange: (opts: UserOptions) => void;
}

const STYLES: { value: PhotoStyle; label: string; icon: React.ReactNode; color: string }[] = [
  { value: 'portrait', label: 'Portrait', icon: <User size={14} />, color: 'rose' },
  { value: 'paysage', label: 'Paysage', icon: <Mountain size={14} />, color: 'emerald' },
  { value: 'street', label: 'Street', icon: <MapPin size={14} />, color: 'blue' },
  { value: 'macro', label: 'Macro', icon: <Flower2 size={14} />, color: 'violet' },
  { value: 'produit', label: 'Produit', icon: <Package size={14} />, color: 'orange' },
  { value: 'événement', label: 'Événement', icon: <CalendarDays size={14} />, color: 'yellow' },
  { value: 'astro', label: 'Astro', icon: <Star size={14} />, color: 'indigo' },
];

const ENVS: { value: PhotoEnvironment; label: string; icon: React.ReactNode }[] = [
  { value: 'extérieur ensoleillé', label: 'Ensoleillé', icon: <Sun size={13} /> },
  { value: 'nuageux', label: 'Nuageux', icon: <Cloud size={13} /> },
  { value: 'golden hour', label: 'Golden Hour', icon: <Sunset size={13} /> },
  { value: 'coucher de soleil', label: 'Coucher soleil', icon: <Sunset size={13} /> },
  { value: 'intérieur naturel', label: 'Intérieur', icon: <Lamp size={13} /> },
  { value: 'studio', label: 'Studio', icon: <Building2 size={13} /> },
  { value: 'nuit', label: 'Nuit', icon: <Moon size={13} /> },
  { value: 'contre-jour', label: 'Contre-jour', icon: <Contrast size={13} /> },
  { value: 'forêt', label: 'Forêt', icon: <Trees size={13} /> },
];

const COLOR_MAP: Record<string, string> = {
  rose: 'bg-rose-500/15 text-rose-300 border-rose-500/30 hover:bg-rose-500/25',
  emerald: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/25',
  blue: 'bg-blue-500/15 text-blue-300 border-blue-500/30 hover:bg-blue-500/25',
  violet: 'bg-violet-500/15 text-violet-300 border-violet-500/30 hover:bg-violet-500/25',
  orange: 'bg-orange-500/15 text-orange-300 border-orange-500/30 hover:bg-orange-500/25',
  yellow: 'bg-yellow-500/15 text-yellow-300 border-yellow-500/30 hover:bg-yellow-500/25',
  indigo: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30 hover:bg-indigo-500/25',
};

const SELECTED_COLOR_MAP: Record<string, string> = {
  rose: 'bg-rose-500/30 text-rose-200 border-rose-400/60',
  emerald: 'bg-emerald-500/30 text-emerald-200 border-emerald-400/60',
  blue: 'bg-blue-500/30 text-blue-200 border-blue-400/60',
  violet: 'bg-violet-500/30 text-violet-200 border-violet-400/60',
  orange: 'bg-orange-500/30 text-orange-200 border-orange-400/60',
  yellow: 'bg-yellow-500/30 text-yellow-200 border-yellow-400/60',
  indigo: 'bg-indigo-500/30 text-indigo-200 border-indigo-400/60',
};

function Chip({
  label,
  icon,
  selected,
  onClick,
  colorClass,
  selectedColorClass,
}: {
  label: string;
  icon: React.ReactNode;
  selected: boolean;
  onClick: () => void;
  colorClass: string;
  selectedColorClass: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-150 chip-enter ${
        selected ? selectedColorClass : colorClass
      }`}
    >
      {icon}
      {label}
      {selected && <span className="ml-0.5 opacity-70">✓</span>}
    </button>
  );
}

function Toggle({
  label,
  description,
  icon,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  icon: React.ReactNode;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={`flex items-center gap-3 w-full p-3 rounded-xl border transition-all duration-200 text-left ${
        checked
          ? 'bg-amber-500/10 border-amber-500/40 text-amber-300'
          : 'bg-zinc-900/50 border-zinc-800 text-zinc-400 hover:border-zinc-700'
      }`}
    >
      <div className={`p-1.5 rounded-lg ${checked ? 'bg-amber-500/20' : 'bg-zinc-800'}`}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium">{label}</p>
        <p className="text-xs opacity-70 truncate">{description}</p>
      </div>
      <div
        className={`w-9 h-5 rounded-full relative transition-colors duration-200 ${
          checked ? 'bg-amber-500' : 'bg-zinc-700'
        }`}
      >
        <div
          className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform duration-200 ${
            checked ? 'translate-x-4' : 'translate-x-0.5'
          }`}
        />
      </div>
    </button>
  );
}

export function QuickSettings({
  selectedStyles,
  selectedEnvs,
  options,
  onStyleChange,
  onEnvChange,
  onOptionsChange,
}: QuickSettingsProps) {
  const toggleStyle = (s: PhotoStyle) => {
    if (selectedStyles.includes(s)) {
      onStyleChange(selectedStyles.filter((x) => x !== s));
    } else {
      onStyleChange([...selectedStyles, s]);
    }
  };

  const toggleEnv = (e: PhotoEnvironment) => {
    if (selectedEnvs.includes(e)) {
      onEnvChange(selectedEnvs.filter((x) => x !== e));
    } else {
      onEnvChange([...selectedEnvs, e]);
    }
  };

  return (
    <div className="space-y-5">
      {/* Style chips */}
      <div>
        <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2.5">
          Style de photo
        </label>
        <div className="flex flex-wrap gap-2">
          {STYLES.map((s) => (
            <Chip
              key={s.value}
              label={s.label}
              icon={s.icon}
              selected={selectedStyles.includes(s.value)}
              onClick={() => toggleStyle(s.value)}
              colorClass={`${COLOR_MAP[s.color]} border`}
              selectedColorClass={`${SELECTED_COLOR_MAP[s.color]} border`}
            />
          ))}
        </div>
      </div>

      {/* Environment chips */}
      <div>
        <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2.5">
          Environnement
        </label>
        <div className="flex flex-wrap gap-2">
          {ENVS.map((e) => (
            <Chip
              key={e.value}
              label={e.label}
              icon={e.icon}
              selected={selectedEnvs.includes(e.value)}
              onClick={() => toggleEnv(e.value)}
              colorClass="bg-zinc-800/80 text-zinc-300 border border-zinc-700 hover:bg-zinc-700/80"
              selectedColorClass="bg-amber-500/15 text-amber-300 border border-amber-500/40"
            />
          ))}
        </div>
      </div>

      {/* Options toggles */}
      <div>
        <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2.5">
          Options rapides
        </label>
        <div className="space-y-2">
          <Toggle
            label="Sujet en mouvement"
            description="Sport, enfants, animaux → vitesse prioritaire"
            icon={<Footprints size={14} />}
            checked={options.movingSubject}
            onChange={(v) => onOptionsChange({ ...options, movingSubject: v })}
          />
          <Toggle
            label="Profondeur de champ forte"
            description="Tout net, de l'avant à l'arrière-plan"
            icon={<AlignJustify size={14} />}
            checked={options.deepDOF}
            onChange={(v) => onOptionsChange({ ...options, deepDOF: v })}
          />
          <Toggle
            label="Bokeh maximum"
            description="Flou artistique, ouverture à fond"
            icon={<Aperture size={14} />}
            checked={options.creativeBokeh}
            onChange={(v) => onOptionsChange({ ...options, creativeBokeh: v })}
          />
        </div>
      </div>
    </div>
  );
}
