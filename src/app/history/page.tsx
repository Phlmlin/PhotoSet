'use client';

import { useState, useEffect } from 'react';
import { Clock, Star, CheckCircle, ExternalLink } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/components/AuthProvider';
import { HistoryEntry } from '@/lib/types';
import Link from 'next/link';

export default function HistoryPage() {
  const { user, loading: authLoading } = useAuth();
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { setLoading(false); return; }

    supabase
      .from('history')
      .select('*, cameras(brand, model)')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(50)
      .then(({ data }) => {
        setHistory((data as HistoryEntry[]) ?? []);
        setLoading(false);
      });
  }, [user]);

  if (authLoading) {
    return (
      <div className="min-h-dvh bg-zinc-950">
        <div className="h-14 border-b border-zinc-800 glass" />
        <div className="max-w-2xl mx-auto px-4 pt-6 space-y-3">
          {[...Array(4)].map((_, i) => <div key={i} className="h-20 rounded-2xl shimmer" />)}
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-dvh bg-zinc-950">
        <Navbar />
        <div className="max-w-sm mx-auto px-4 pt-16 text-center">
          <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto mb-4">
            <Clock size={24} className="text-zinc-600" />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">Historique</h2>
          <p className="text-zinc-500 text-sm mb-6">Connectez-vous pour voir votre historique.</p>
          <Link href="/auth" className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-500 text-black rounded-xl font-semibold hover:bg-amber-400 transition-colors text-sm">
            Se connecter
          </Link>
        </div>
      </div>
    );
  }

  const SOURCE_BADGE = {
    algorithm: { label: 'Calculé', color: 'bg-blue-500/15 text-blue-400 border-blue-500/20' },
    gemini: { label: 'IA', color: 'bg-violet-500/15 text-violet-400 border-violet-500/20' },
    seed: { label: 'Scénario', color: 'bg-zinc-800 text-zinc-400 border-zinc-700' },
  };

  return (
    <div className="min-h-dvh bg-zinc-950">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 pt-6 pb-24 sm:pb-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-extrabold text-white">Historique</h1>
          <span className="px-2.5 py-1 rounded-full text-xs bg-zinc-900 border border-zinc-800 text-zinc-400">
            {history.length} entrée{history.length !== 1 ? 's' : ''}
          </span>
        </div>

        {loading ? (
          <div className="space-y-2">
            {[...Array(5)].map((_, i) => <div key={i} className="h-20 rounded-xl shimmer" />)}
          </div>
        ) : history.length === 0 ? (
          <div className="text-center py-16 text-zinc-700">
            <Clock size={40} className="mx-auto mb-4 text-zinc-800" />
            <p className="text-sm">Aucun historique pour le moment.</p>
            <p className="text-xs text-zinc-600 mt-1">
              Vos réglages testés apparaîtront ici.
            </p>
            <Link href="/" className="inline-flex items-center gap-1.5 mt-4 text-sm text-amber-400 hover:text-amber-300">
              <ExternalLink size={13} /> Obtenir des réglages
            </Link>
          </div>
        ) : (
          <div className="space-y-2">
            {history.map((entry) => {
              const badge = SOURCE_BADGE[entry.source] ?? SOURCE_BADGE.algorithm;
              return (
                <div key={entry.id} className="glass rounded-xl border border-zinc-800 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className={`px-2 py-0.5 rounded-full text-xs border font-medium ${badge.color}`}>
                          {badge.label}
                        </span>
                        {entry.style && (
                          <span className="text-xs text-zinc-500">{entry.style}</span>
                        )}
                        {entry.environment && (
                          <span className="text-xs text-zinc-600">· {entry.environment}</span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 font-mono">
                        <span className="text-amber-400 font-bold">{entry.settings.aperture}</span>
                        <span className="text-zinc-400">{entry.settings.shutter_speed}</span>
                        <span className="text-zinc-500">ISO {entry.settings.iso}</span>
                        <span className="text-zinc-600">{entry.settings.mode}</span>
                      </div>
                      {entry.cameras && (
                        <p className="text-xs text-zinc-600 mt-1">
                          {entry.cameras.brand} {entry.cameras.model}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-col items-end gap-1.5 shrink-0">
                      {entry.tested && (
                        <CheckCircle size={14} className="text-emerald-500" />
                      )}
                      {entry.rating && (
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={11}
                              className={i < entry.rating! ? 'text-amber-400' : 'text-zinc-700'}
                              fill={i < entry.rating! ? 'currentColor' : 'none'}
                            />
                          ))}
                        </div>
                      )}
                      <p className="text-xs text-zinc-700">
                        {new Date(entry.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
