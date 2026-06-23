'use client';

import { useState, useRef } from 'react';
import { Sparkles, Upload, Loader2, X, ImageIcon } from 'lucide-react';
import { RecommendationResult } from '@/lib/types';

interface AIAnalyzerProps {
  onResult: (result: RecommendationResult) => void;
}

export function AIAnalyzer({ onResult }: AIAnalyzerProps) {
  const [description, setDescription] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (file: File | null) => {
    setImageFile(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null);
    }
  };

  const handleAnalyze = async () => {
    if (!description.trim() && !imageFile) return;
    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('description', description || 'Analyze this scene');
      if (imageFile) formData.append('image', imageFile);

      const res = await fetch('/api/analyze', { method: 'POST', body: formData });
      const data = await res.json();

      if (!res.ok || data.error) {
        setError(data.error ?? 'Erreur lors de l\'analyse.');
        return;
      }

      onResult({ ...data, source: 'gemini' });
    } catch (e) {
      setError('Impossible de contacter l\'API DeepSeek. Vérifiez votre clé API.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      {/* Text description */}
      <div className="relative">
        <textarea
          id="scene-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Décris ta scène… Ex: 'Mariage en soirée, salle faiblement éclairée, lumières chaudes dorées, couple dansant, je veux saisir le mouvement…'"
          rows={3}
          className="w-full px-4 py-3 bg-zinc-900/80 border border-zinc-800 rounded-xl text-white placeholder-zinc-500 text-sm resize-none outline-none focus:border-amber-500/50 transition-colors leading-relaxed"
        />
      </div>

      {/* Image upload */}
      <div
        onClick={() => fileRef.current?.click()}
        className={`relative flex items-center gap-3 px-4 py-3 rounded-xl border cursor-pointer transition-all duration-200 ${
          imageFile
            ? 'border-amber-500/40 bg-amber-500/5'
            : 'border-zinc-800 bg-zinc-900/50 hover:border-zinc-700'
        }`}
      >
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={(e) => handleImageChange(e.target.files?.[0] ?? null)}
        />
        {imagePreview ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imagePreview} alt="Preview" className="w-12 h-12 rounded-lg object-cover shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{imageFile?.name}</p>
              <p className="text-xs text-zinc-500">
                {imageFile ? (imageFile.size / 1024).toFixed(0) : 0} KB · Cliquer pour changer
              </p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleImageChange(null);
                if (fileRef.current) fileRef.current.value = '';
              }}
              className="p-1.5 rounded-lg text-zinc-500 hover:text-white hover:bg-zinc-800 transition-colors"
            >
              <X size={14} />
            </button>
          </>
        ) : (
          <>
            <div className="p-2 rounded-lg bg-zinc-800">
              <ImageIcon size={16} className="text-zinc-400" />
            </div>
            <div>
              <p className="text-sm text-zinc-300 font-medium">Ajouter une photo</p>
              <p className="text-xs text-zinc-500">Décris ou photo ta scène → DeepSeek recommande</p>
            </div>
            <Upload size={14} className="text-zinc-600 ml-auto" />
          </>
        )}
      </div>

      {/* Error */}
      {error && (
        <div className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
          ⚠️ {error}
        </div>
      )}

      {/* Analyze button */}
      <button
        id="analyze-btn"
        onClick={handleAnalyze}
        disabled={loading || (!description.trim() && !imageFile)}
        className="w-full flex items-center justify-center gap-2.5 py-4 rounded-xl font-bold text-base transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed bg-gradient-to-r from-violet-600 to-violet-500 hover:from-violet-500 hover:to-violet-400 text-white shadow-lg shadow-violet-900/30 pulse-gold"
      >
        {loading ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Analyse en cours…
          </>
        ) : (
          <>
            <Sparkles size={18} />
            Analyse IA de la scène
          </>
        )}
      </button>
    </div>
  );
}
