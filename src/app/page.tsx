'use client';

import { useState, useCallback } from 'react';
import { Zap, Maximize2, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { CameraSelector } from '@/components/CameraSelector';
import { QuickSettings } from '@/components/QuickSettings';
import { ResultCard } from '@/components/ResultCard';
import { AIAnalyzer } from '@/components/AIAnalyzer';
import { FieldModeView } from '@/components/FieldModeView';
import { computeRecommendation } from '@/lib/recommendation';
import { Camera, PhotoStyle, PhotoEnvironment, RecommendationResult, UserOptions } from '@/lib/types';
import { useEffect } from 'react';

export default function Home() {
  const [camera, setCamera] = useState<Camera | null>(null);
  const [selectedStyles, setSelectedStyles] = useState<PhotoStyle[]>([]);
  const [selectedEnvs, setSelectedEnvs] = useState<PhotoEnvironment[]>([]);
  const [options, setOptions] = useState<UserOptions>({ movingSubject: false, deepDOF: false, creativeBokeh: false });
  const [result, setResult] = useState<RecommendationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [fieldMode, setFieldMode] = useState(false);
  const [showAI, setShowAI] = useState(false);

  // Register service worker
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
  }, []);

  const canAnalyze = selectedStyles.length > 0 && selectedEnvs.length > 0;

  const handleAnalyze = useCallback(() => {
    if (!canAnalyze) return;
    setLoading(true);

    // Simulate brief processing delay for UX feel
    setTimeout(() => {
      const style = selectedStyles[0];
      const environment = selectedEnvs[0];
      const rec = computeRecommendation(
        style,
        environment,
        options,
        camera?.max_iso ?? 51200,
        camera?.min_aperture ?? 1.4
      );
      setResult(rec);
      setLoading(false);

      // Scroll to result
      setTimeout(() => {
        document.getElementById('result-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }, 400);
  }, [canAnalyze, selectedStyles, selectedEnvs, options, camera]);

  const handleAIResult = useCallback((r: RecommendationResult) => {
    setResult(r);
    setTimeout(() => {
      document.getElementById('result-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  }, []);

  return (
    <div className="min-h-dvh bg-zinc-950">
      <Navbar />

      <main className="max-w-2xl mx-auto px-4 pb-24 sm:pb-8 pt-6">
        {/* Hero */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
            Réglages parfaits en{' '}
            <span className="gradient-text">10 secondes</span>
          </h1>
          <p className="text-zinc-500 text-sm max-w-md mx-auto">
            Sélectionnez votre appareil, votre style et votre environnement → réglages optimaux instantanément
          </p>
        </div>

        {/* Step 1: Camera */}
        <section className="mb-5">
          <div className="flex items-center gap-2 mb-2.5">
            <span className="w-5 h-5 rounded-full bg-amber-500 text-black text-xs font-bold flex items-center justify-center shrink-0">1</span>
            <h2 className="text-sm font-semibold text-zinc-300">Votre appareil photo</h2>
          </div>
          <CameraSelector selected={camera} onSelect={setCamera} />
        </section>

        {/* Step 2: Quick settings */}
        <section className="mb-5 glass rounded-2xl p-5 border border-zinc-800">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-5 rounded-full bg-amber-500 text-black text-xs font-bold flex items-center justify-center shrink-0">2</span>
            <h2 className="text-sm font-semibold text-zinc-300">Style & Environnement</h2>
          </div>
          <QuickSettings
            selectedStyles={selectedStyles}
            selectedEnvs={selectedEnvs}
            options={options}
            onStyleChange={setSelectedStyles}
            onEnvChange={setSelectedEnvs}
            onOptionsChange={setOptions}
          />
        </section>

        {/* Calculate button */}
        <button
          id="calculate-btn"
          onClick={handleAnalyze}
          disabled={!canAnalyze || loading}
          className={`w-full flex items-center justify-center gap-3 py-4 rounded-2xl font-bold text-lg transition-all duration-200 mb-4 ${
            canAnalyze
              ? 'bg-gradient-to-r from-amber-500 to-amber-400 text-black hover:from-amber-400 hover:to-amber-300 shadow-lg shadow-amber-900/40 pulse-gold'
              : 'bg-zinc-900 text-zinc-600 border border-zinc-800 cursor-not-allowed'
          }`}
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
              Calcul en cours…
            </>
          ) : (
            <>
              <Zap size={20} />
              Obtenir les réglages
            </>
          )}
        </button>

        {/* AI Analyzer */}
        <section className="mb-5 glass rounded-2xl border border-zinc-800 overflow-hidden">
          <button
            id="toggle-ai-btn"
            onClick={() => setShowAI(!showAI)}
            className="w-full flex items-center gap-3 px-5 py-4 hover:bg-zinc-900/50 transition-colors"
          >
            <div className="p-1.5 rounded-lg bg-violet-500/15">
              <Sparkles size={16} className="text-violet-400" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm font-semibold text-white">Analyse IA de la scène</p>
              <p className="text-xs text-zinc-500">Décris ou photo ta scène → DeepSeek recommande</p>
            </div>
            {showAI ? (
              <ChevronUp size={16} className="text-zinc-500" />
            ) : (
              <ChevronDown size={16} className="text-zinc-500" />
            )}
          </button>
          {showAI && (
            <div className="px-5 pb-5 border-t border-zinc-800 pt-4 chip-enter">
              <AIAnalyzer onResult={handleAIResult} />
            </div>
          )}
        </section>

        {/* Result */}
        {result && (
          <section id="result-section" className="glass-gold rounded-2xl p-5 border border-amber-500/20">
            <ResultCard
              result={result}
              camera={camera}
              style={selectedStyles[0] ?? null}
              environment={selectedEnvs[0] ?? null}
            />

            {/* Field mode button */}
            <button
              id="field-mode-btn"
              onClick={() => setFieldMode(true)}
              className="mt-4 w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-zinc-700 text-sm font-medium text-zinc-400 hover:text-white hover:border-zinc-600 transition-all duration-200"
            >
              <Maximize2 size={15} />
              Mode terrain — Interface maximisée
            </button>
          </section>
        )}

        {/* Empty state hint */}
        {!result && !loading && (
          <div className="text-center py-12 text-zinc-700">
            <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto mb-4">
              <Zap size={24} className="text-zinc-700" />
            </div>
            <p className="text-sm">Sélectionnez un style et un environnement<br />puis appuyez sur le bouton ⚡</p>
          </div>
        )}
      </main>

      {/* Field Mode overlay */}
      {fieldMode && result && (
        <FieldModeView
          result={result}
          camera={camera}
          style={selectedStyles[0] ?? null}
          environment={selectedEnvs[0] ?? null}
          onClose={() => setFieldMode(false)}
        />
      )}
    </div>
  );
}
