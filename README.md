# 📷 PhotoSet — Réglages photo en 10 secondes

Une app web mobile-first PWA pour les photographes qui veulent les meilleurs réglages instantanément.

## Stack

- **Frontend**: Next.js 15 App Router + TypeScript + Tailwind CSS 4
- **Backend**: Supabase (Auth + Database + RLS)
- **AI**: DeepSeek API (deepseek-chat + deepseek-vl2 vision)
- **Icons**: Lucide React
- **Deploy**: Vercel

## Fonctionnalités

- 🎯 Sélecteur d'appareil photo avec recherche (Canon, Sony, Nikon, Fujifilm…)
- 🎨 Chips multi-sélection : Style (portrait, paysage, street, macro, astro…)
- 🌤 Chips multi-sélection : Environnement (ensoleillé, golden hour, nuit, studio…)
- ⚡ Options : sujet en mouvement, profondeur de champ forte, bokeh max
- ✨ Analyse IA via Gemini Vision (texte + photo)
- 📊 Grande carte de résultat : ouverture, vitesse, ISO, mode, WB, focus
- 💾 Copier (formaté), Sauvegarder preset, Exporter PDF, Partager
- ⭐ Rating "J'ai testé"
- 🔐 Auth Supabase + presets sauvegardés + historique
- 📱 PWA + Mode hors-ligne
- 🔦 Mode Terrain : interface géante pour le terrain

## Installation

```bash
npm install
```

## Configuration

Copiez `.env.local.example` en `.env.local` et renseignez vos clés :

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
DEEPSEEK_API_KEY=your_deepseek_key
```

## Développement

```bash
npm run dev
```

## Déploiement Vercel

```bash
vercel deploy
```

N'oubliez pas d'ajouter les variables d'environnement dans Vercel Dashboard.

## Base de données

Le schéma Supabase inclut :
- `cameras` : 12 appareils populaires (Canon, Sony, Nikon, Fujifilm, OM System, Panasonic)
- `scenarios` : 15 scénarios réalistes avec réglages bi-lingues
- `presets` : presets utilisateur (RLS)
- `history` : historique des réglages (RLS)
