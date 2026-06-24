'use client';

import { useState } from 'react';
import { Copy, Bookmark, Download, Star, Check, Share2, ChevronDown, ChevronUp } from 'lucide-react';
import { RecommendationResult, Camera, PhotoStyle, PhotoEnvironment } from '@/lib/types';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/components/AuthProvider';

interface ResultCardProps {
  result: RecommendationResult;
  camera: Camera | null;
  style: PhotoStyle | null;
  environment: PhotoEnvironment | null;
  fieldMode?: boolean;
  onSaved?: () => void;
}

const MODE_LABEL: Record<string, { label: string; desc: string }> = {
  M: { label: 'Manuel', desc: 'Contrôle total' },
  Av: { label: 'Priorité Av', desc: 'Ouverture first' },
  Tv: { label: 'Priorité Tv', desc: 'Vitesse first' },
  P: { label: 'Programme', desc: 'Auto intelligent' },
};

function SettingBlock({
  label,
  value,
  sub,
  large,
  highlight,
}: {
  label: string;
  value: string;
  sub?: string;
  large?: boolean;
  highlight?: boolean;
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center p-3 rounded-xl ${
        highlight
          ? 'glass-gold'
          : 'bg-zinc-900/60 border border-zinc-800'
      }`}
    >
      <span className={`font-extrabold tracking-tight ${large ? 'text-3xl' : 'text-2xl'} ${highlight ? 'text-amber-400' : 'text-white'}`}>
        {value}
      </span>
      {sub && <span className="text-xs text-zinc-500 mt-0.5">{sub}</span>}
      <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider mt-1">{label}</span>
    </div>
  );
}

export function ResultCard({
  result,
  camera,
  style,
  environment,
  fieldMode = false,
  onSaved,
}: ResultCardProps) {
  const { user } = useAuth();
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const [rating, setRating] = useState(0);
  const [ratingSubmitted, setRatingSubmitted] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [presetName, setPresetName] = useState('');
  const [showSaveModal, setShowSaveModal] = useState(false);

  const { settings, explanation_fr, source } = result;
  const modeInfo = MODE_LABEL[settings.mode] ?? { label: settings.mode, desc: '' };

  // ── Copy ──────────────────────────────────────────────────────────────────
  const handleCopy = () => {
    const brand = camera?.brand ?? '';
    const text = [
      camera ? `📷 ${brand} ${camera.model}` : '',
      `━━━ RÉGLAGES ━━━`,
      `Ouverture : ${settings.aperture}`,
      `Vitesse   : ${settings.shutter_speed}`,
      `ISO       : ${settings.iso}`,
      `Mode      : ${settings.mode} (${modeInfo.label})`,
      `WB        : ${settings.wb}`,
      `Mise au point : ${settings.focus}`,
      ``,
      `💡 ${explanation_fr}`,
      ``,
      `— PhotoSet`,
    ]
      .filter(Boolean)
      .join('\n');

    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  // ── Save preset ──────────────────────────────────────────────────────────
  const handleSavePreset = async () => {
    if (!user) {
      alert('Connectez-vous pour sauvegarder un preset.');
      return;
    }
    if (!presetName.trim()) return;

    const { error } = await supabase.from('presets').insert({
      user_id: user.id,
      camera_id: camera?.id ?? null,
      name: presetName.trim(),
      settings: settings,
      notes: explanation_fr,
    });

    if (!error) {
      setSaved(true);
      setShowSaveModal(false);
      onSaved?.();
    }
  };

  // ── Save to history ───────────────────────────────────────────────────────
  const handleRating = async (r: number) => {
    setRating(r);
    if (!user) return;
    await supabase.from('history').insert({
      user_id: user.id,
      camera_id: camera?.id ?? null,
      scene_description: environment,
      style,
      environment,
      settings,
      explanation: explanation_fr,
      tested: true,
      rating: r,
      source,
    });
    setRatingSubmitted(true);
  };

  // ── Export PDF (print) ───────────────────────────────────────────────────
  const handleExportPDF = () => {
    const w = window.open('', '_blank');
    if (!w) return;
    w.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>PhotoSet — Réglages ${camera ? camera.model : ''}</title>
        <style>
          body { font-family: -apple-system, sans-serif; padding: 40px; color: #111; }
          h1 { font-size: 24px; margin-bottom: 4px; }
          .sub { color: #666; font-size: 14px; margin-bottom: 24px; }
          .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 24px; }
          .cell { border: 1px solid #e5e5e5; border-radius: 8px; padding: 16px; text-align: center; }
          .val { font-size: 28px; font-weight: 800; }
          .lbl { font-size: 11px; color: #888; text-transform: uppercase; letter-spacing: 0.1em; margin-top: 4px; }
          .expl { background: #f9fafb; border-radius: 8px; padding: 16px; font-size: 14px; color: #374151; }
          .footer { margin-top: 24px; font-size: 12px; color: #9ca3af; }
        </style>
      </head>
      <body>
        <h1>📷 ${camera ? `${camera.brand} ${camera.model}` : 'Réglages Photo'}</h1>
        <p class="sub">${style ?? ''} · ${environment ?? ''} — via PhotoSet</p>
        <div class="grid">
          <div class="cell"><div class="val">${settings.aperture}</div><div class="lbl">Ouverture</div></div>
          <div class="cell"><div class="val">${settings.shutter_speed}</div><div class="lbl">Vitesse</div></div>
          <div class="cell"><div class="val">ISO ${settings.iso}</div><div class="lbl">Sensibilité</div></div>
          <div class="cell"><div class="val">${settings.mode}</div><div class="lbl">Mode</div></div>
          <div class="cell"><div class="val" style="font-size:14px">${settings.wb}</div><div class="lbl">Balance blancs</div></div>
          <div class="cell"><div class="val" style="font-size:12px">${settings.focus}</div><div class="lbl">Mise au point</div></div>
        </div>
        <div class="expl">💡 ${explanation_fr}</div>
        <div class="footer">Généré par PhotoSet · ${new Date().toLocaleDateString('fr-FR')}</div>
      </body>
      </html>
    `);
    w.document.close();
    w.print();
  };

  return (
    <div className={`result-reveal ${fieldMode ? 'field-mode' : ''}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-bold text-white text-lg leading-tight">
            Réglages recommandés
          </h2>
          <p className="text-xs text-zinc-500 mt-0.5">
            {source === 'gemini' ? '✨ Analyse IA' : source === 'seed' ? '📚 Bibliothèque' : '⚡ Calculé'}
            {camera && ` · ${camera.brand} ${camera.model}`}
          </p>
        </div>
        <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${
          source === 'gemini'
            ? 'bg-violet-500/15 text-violet-300 border-violet-500/30'
            : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
        }`}>
          {settings.mode}
        </span>
      </div>

      {/* Main settings grid */}
      <div className={`grid gap-2 mb-4 ${fieldMode ? 'grid-cols-2' : 'grid-cols-3'}`}>
        <SettingBlock label="Ouverture" value={settings.aperture} highlight large={fieldMode} />
        <SettingBlock label="Vitesse" value={settings.shutter_speed} large={fieldMode} />
        <SettingBlock label="ISO" value={String(settings.iso)} large={fieldMode} />
        <SettingBlock label="Mode" value={settings.mode} sub={modeInfo.label} />
        <SettingBlock label="WB" value={settings.wb.split(' ')[0]} sub={settings.wb.includes('(') ? settings.wb.match(/\(([^)]+)\)/)?.[1] : undefined} />
        <SettingBlock label="Focus" value={settings.focus.split(' ').slice(0, 2).join(' ')} sub={settings.focus.split(' ').slice(2).join(' ')} />
      </div>

      {/* Explanation */}
      <div className="glass-gold rounded-xl p-4 mb-4">
        <p className="text-sm text-amber-100/90 leading-relaxed">
          💡 {explanation_fr}
        </p>
        {showDetails && (
          <div className="mt-3 pt-3 border-t border-amber-500/20 space-y-1">
            <p className="text-xs text-amber-200/70"><strong>Balance des blancs :</strong> {settings.wb}</p>
            <p className="text-xs text-amber-200/70"><strong>Mise au point :</strong> {settings.focus}</p>
            <p className="text-xs text-amber-200/70"><strong>Mode :</strong> {settings.mode} — {modeInfo.desc}</p>
          </div>
        )}
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="flex items-center gap-1 mt-2 text-xs text-amber-400/70 hover:text-amber-400 transition-colors"
        >
          {showDetails ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          {showDetails ? 'Moins de détails' : 'Plus de détails'}
        </button>
      </div>

      {/* Action buttons */}
      <div className="grid grid-cols-4 gap-2 mb-4">
        <button
          id="copy-settings-btn"
          onClick={handleCopy}
          className={`flex flex-col items-center gap-1.5 py-2.5 rounded-xl border text-xs font-medium transition-all duration-200 ${
            copied
              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'
              : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-white'
          }`}
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied ? 'Copié!' : 'Copier'}
        </button>

        <button
          id="save-preset-btn"
          onClick={() => user ? setShowSaveModal(true) : alert('Connectez-vous pour sauvegarder.')}
          className={`flex flex-col items-center gap-1.5 py-2.5 rounded-xl border text-xs font-medium transition-all duration-200 ${
            saved
              ? 'bg-amber-500/15 border-amber-500/40 text-amber-400'
              : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-white'
          }`}
        >
          <Bookmark size={16} />
          {saved ? 'Sauvé!' : 'Sauver'}
        </button>

        <button
          id="export-pdf-btn"
          onClick={handleExportPDF}
          className="flex flex-col items-center gap-1.5 py-2.5 rounded-xl border bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-white text-xs font-medium transition-all duration-200"
        >
          <Download size={16} />
          Export
        </button>

        <button
          id="share-btn"
          onClick={() => {
            if (navigator.share) {
              navigator.share({ title: 'PhotoSet', text: `Réglages: ${settings.aperture} · ${settings.shutter_speed} · ISO ${settings.iso}` });
            } else handleCopy();
          }}
          className="flex flex-col items-center gap-1.5 py-2.5 rounded-xl border bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-white text-xs font-medium transition-all duration-200"
        >
          <Share2 size={16} />
          Partager
        </button>
      </div>

      {/* Rating */}
      <div className="flex items-center gap-3 px-1">
        <span className="text-xs text-zinc-500">J&apos;ai testé :</span>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((r) => (
            <button
              key={r}
              id={`rating-${r}-btn`}
              onClick={() => !ratingSubmitted && handleRating(r)}
              disabled={ratingSubmitted}
              className={`transition-all duration-150 ${
                r <= rating ? 'text-amber-400 scale-110' : 'text-zinc-700 hover:text-zinc-400'
              } ${ratingSubmitted ? 'cursor-default' : 'cursor-pointer hover:scale-110'}`}
            >
              <Star size={18} fill={r <= rating ? 'currentColor' : 'none'} />
            </button>
          ))}
        </div>
        {ratingSubmitted && (
          <span className="text-xs text-emerald-400 animate-pulse">Merci !</span>
        )}
      </div>

      {/* Save preset modal */}
      {showSaveModal && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-end sm:items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-zinc-950/98 backdrop-blur-md border border-zinc-700 rounded-2xl p-6 w-full max-w-sm chip-enter">
            <h3 className="font-bold text-white mb-4">Sauvegarder le preset</h3>
            <input
              type="text"
              placeholder="Nom du preset (ex: Portrait douce lumière)"
              value={presetName}
              onChange={(e) => setPresetName(e.target.value)}
              className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-xl text-white placeholder-zinc-500 outline-none focus:border-amber-500/50 mb-4 text-sm"
              autoFocus
              onKeyDown={(e) => e.key === 'Enter' && handleSavePreset()}
            />
            <div className="flex gap-2">
              <button
                onClick={() => setShowSaveModal(false)}
                className="flex-1 py-2.5 rounded-xl border border-zinc-700 text-zinc-400 text-sm hover:border-zinc-600"
              >
                Annuler
              </button>
              <button
                onClick={handleSavePreset}
                disabled={!presetName.trim()}
                className="flex-1 py-2.5 rounded-xl bg-amber-500 text-black font-semibold text-sm hover:bg-amber-400 transition-colors disabled:opacity-50"
              >
                Sauvegarder
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
