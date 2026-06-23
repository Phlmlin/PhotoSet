'use client';

import { useState, useEffect } from 'react';
import { Bookmark, Trash2, Copy, ExternalLink } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/components/AuthProvider';
import { Preset } from '@/lib/types';
import Link from 'next/link';

export default function PresetsPage() {
  const { user, loading: authLoading } = useAuth();
  const [presets, setPresets] = useState<Preset[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { setLoading(false); return; }

    supabase
      .from('presets')
      .select('*, cameras(brand, model)')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        setPresets((data as Preset[]) ?? []);
        setLoading(false);
      });
  }, [user]);

  const handleDelete = async (id: string) => {
    if (!confirm('Supprimer ce preset ?')) return;
    await supabase.from('presets').delete().eq('id', id);
    setPresets((prev) => prev.filter((p) => p.id !== id));
  };

  const handleCopy = (preset: Preset) => {
    const s = preset.settings;
    const text = [
      `📷 ${preset.name}`,
      `━━━ RÉGLAGES ━━━`,
      `Ouverture : ${s.aperture}`,
      `Vitesse   : ${s.shutter_speed}`,
      `ISO       : ${s.iso}`,
      `Mode      : ${s.mode}`,
      `WB        : ${s.wb}`,
      `Focus     : ${s.focus}`,
      preset.notes ? `\n💡 ${preset.notes}` : '',
      `\n— PhotoSet`,
    ].filter(Boolean).join('\n');
    navigator.clipboard.writeText(text);
  };

  if (authLoading) return <LoadingState />;

  if (!user) {
    return (
      <div className="min-h-dvh bg-zinc-950">
        <Navbar />
        <div className="max-w-sm mx-auto px-4 pt-16 text-center">
          <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto mb-4">
            <Bookmark size={24} className="text-zinc-600" />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">Vos presets</h2>
          <p className="text-zinc-500 text-sm mb-6">
            Connectez-vous pour accéder à vos presets sauvegardés.
          </p>
          <Link href="/auth" className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-500 text-black rounded-xl font-semibold hover:bg-amber-400 transition-colors text-sm">
            Se connecter
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-zinc-950">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 pt-6 pb-24 sm:pb-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-extrabold text-white">Mes Presets</h1>
          <span className="px-2.5 py-1 rounded-full text-xs bg-zinc-900 border border-zinc-800 text-zinc-400">
            {presets.length} preset{presets.length !== 1 ? 's' : ''}
          </span>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-24 rounded-2xl shimmer" />
            ))}
          </div>
        ) : presets.length === 0 ? (
          <div className="text-center py-16 text-zinc-700">
            <Bookmark size={40} className="mx-auto mb-4 text-zinc-800" />
            <p className="text-sm">Aucun preset sauvegardé encore.</p>
            <p className="text-xs text-zinc-600 mt-1">
              Obtenez des réglages sur la page principale et cliquez sur &quot;Sauver&quot;.
            </p>
            <Link href="/" className="inline-flex items-center gap-1.5 mt-4 text-sm text-amber-400 hover:text-amber-300">
              <ExternalLink size={13} /> Aller sur la page d&apos;accueil
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {presets.map((preset) => (
              <div key={preset.id} className="glass rounded-2xl border border-zinc-800 p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-white">{preset.name}</h3>
                    {preset.cameras && (
                      <p className="text-xs text-zinc-500 mt-0.5">
                        {preset.cameras.brand} {preset.cameras.model}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleCopy(preset)}
                      className="p-1.5 rounded-lg text-zinc-500 hover:text-white hover:bg-zinc-800 transition-colors"
                    >
                      <Copy size={14} />
                    </button>
                    <button
                      onClick={() => handleDelete(preset.id)}
                      className="p-1.5 rounded-lg text-zinc-500 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-6 gap-1.5">
                  {[
                    { l: 'Av', v: preset.settings.aperture },
                    { l: 'Tv', v: preset.settings.shutter_speed },
                    { l: 'ISO', v: String(preset.settings.iso) },
                    { l: 'Mode', v: preset.settings.mode },
                    { l: 'WB', v: preset.settings.wb.split(' ')[0] },
                    { l: 'Focus', v: preset.settings.focus.split(' ')[0] },
                  ].map((item) => (
                    <div key={item.l} className="flex flex-col items-center p-2 rounded-lg bg-zinc-900 border border-zinc-800">
                      <span className="font-bold text-white text-sm truncate w-full text-center">{item.v}</span>
                      <span className="text-zinc-600 text-xs">{item.l}</span>
                    </div>
                  ))}
                </div>
                {preset.notes && (
                  <p className="text-xs text-zinc-500 mt-3 line-clamp-2">💡 {preset.notes}</p>
                )}
                <p className="text-xs text-zinc-700 mt-2">
                  {new Date(preset.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                </p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="min-h-dvh bg-zinc-950">
      <div className="h-14 border-b border-zinc-800 glass" />
      <div className="max-w-2xl mx-auto px-4 pt-6">
        <div className="h-8 w-36 rounded-lg shimmer mb-6" />
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => <div key={i} className="h-32 rounded-2xl shimmer" />)}
        </div>
      </div>
    </div>
  );
}
