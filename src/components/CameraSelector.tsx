'use client';

import { useState, useEffect, useRef } from 'react';
import { Search, Camera as CameraIcon, ChevronDown } from 'lucide-react';
import { Camera } from '@/lib/types';
import { supabase } from '@/lib/supabase';
import { SEED_CAMERAS } from '@/lib/data/seed-data';

interface CameraSelectorProps {
  selected: Camera | null;
  onSelect: (camera: Camera) => void;
}

export function CameraSelector({ selected, onSelect }: CameraSelectorProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [cameras, setCameras] = useState<Camera[]>(SEED_CAMERAS);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Fetch from Supabase and override seed data
    supabase
      .from('cameras')
      .select('*')
      .order('brand')
      .then(({ data }) => {
        if (data && data.length > 0) setCameras(data);
      });
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery('');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filtered = cameras.filter(
    (c) =>
      `${c.brand} ${c.model}`.toLowerCase().includes(query.toLowerCase())
  );

  const brandGroups = filtered.reduce<Record<string, Camera[]>>((acc, cam) => {
    if (!acc[cam.brand]) acc[cam.brand] = [];
    acc[cam.brand].push(cam);
    return acc;
  }, {});

  return (
    <div ref={ref} className="relative w-full">
      <button
        id="camera-selector-btn"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl glass border border-zinc-800 hover:border-amber-500/50 transition-all duration-200 focus-gold text-left group"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <CameraIcon size={18} className="text-amber-500 shrink-0" />
        <div className="flex-1 min-w-0">
          {selected ? (
            <>
              <span className="block text-sm text-zinc-400 leading-none mb-0.5">{selected.brand}</span>
              <span className="block font-semibold text-white truncate">{selected.model}</span>
            </>
          ) : (
            <span className="text-zinc-400">Choisir votre appareil…</span>
          )}
        </div>
        {selected && (
          <span className="px-2 py-0.5 rounded text-xs font-mono bg-zinc-800 text-zinc-400 shrink-0">
            {selected.sensor_type === 'Full Frame' ? 'FF' : selected.sensor_type === 'APS-C' ? 'APS-C' : 'MFT'}
          </span>
        )}
        <ChevronDown
          size={16}
          className={`text-zinc-500 shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-zinc-950/98 backdrop-blur-md border border-zinc-800 rounded-xl shadow-2xl shadow-black/50 z-50 overflow-hidden chip-enter">
          {/* Search */}
          <div className="p-2 border-b border-zinc-800">
            <div className="flex items-center gap-2 px-3 py-2 bg-zinc-900 rounded-lg">
              <Search size={14} className="text-zinc-500 shrink-0" />
              <input
                type="text"
                placeholder="Rechercher (Canon, Sony…)"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="flex-1 bg-transparent text-sm text-white placeholder-zinc-500 outline-none"
                autoFocus
              />
            </div>
          </div>

          {/* Camera list */}
          <div className="max-h-72 overflow-y-auto p-2 space-y-1" role="listbox">
            {Object.entries(brandGroups).map(([brand, cams]) => (
              <div key={brand}>
                <div className="px-3 py-1 text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                  {brand}
                </div>
                {cams.map((cam) => (
                  <button
                    key={cam.id}
                    role="option"
                    aria-selected={selected?.id === cam.id}
                    onClick={() => {
                      onSelect(cam);
                      setOpen(false);
                      setQuery('');
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-colors duration-150 ${
                      selected?.id === cam.id
                        ? 'bg-amber-500/15 text-amber-400 border border-amber-500/20'
                        : 'hover:bg-zinc-800 text-zinc-200'
                    }`}
                  >
                    <span className="font-medium">{cam.model}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-zinc-500 font-mono">ISO {cam.max_iso.toLocaleString()}</span>
                      <span className="px-1.5 py-0.5 rounded text-xs bg-zinc-800 text-zinc-400 font-mono">
                        {cam.sensor_type === 'Full Frame' ? 'FF' : cam.sensor_type === 'APS-C' ? 'APS-C' : 'MFT'}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            ))}
            {filtered.length === 0 && (
              <div className="px-3 py-6 text-center text-zinc-500 text-sm">
                Aucun appareil trouvé pour « {query} »
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
