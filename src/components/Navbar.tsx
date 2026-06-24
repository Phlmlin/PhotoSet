'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Bookmark, Clock, LogIn, LogOut, User, Camera } from 'lucide-react';
import { useAuth } from '@/components/AuthProvider';

export function Navbar() {
  const { user, signOut } = useAuth();
  const pathname = usePathname();
  const [showUserMenu, setShowUserMenu] = useState(false);

  const links = [
    { href: '/', label: 'Réglages', icon: Home },
    { href: '/presets', label: 'Presets', icon: Bookmark },
    { href: '/history', label: 'Historique', icon: Clock },
  ];

  return (
    <nav className="sticky top-0 z-40 border-b border-zinc-800/60 glass">
      <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-900/30">
            <Camera size={14} className="text-black" />
          </div>
          <span className="font-extrabold text-white tracking-tight">
            Photo<span className="gradient-text">Set</span>
          </span>
        </Link>

        {/* Nav links - desktop */}
        <div className="hidden sm:flex items-center gap-1">
          {links.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                pathname === href
                  ? 'bg-zinc-800 text-white'
                  : 'text-zinc-500 hover:text-zinc-200 hover:bg-zinc-900'
              }`}
            >
              <Icon size={14} />
              {label}
            </Link>
          ))}
        </div>

        {/* Auth */}
        <div className="relative">
          {user ? (
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-all text-sm"
            >
              <User size={14} className="text-amber-400" />
              <span className="text-zinc-300 max-w-24 truncate hidden sm:block">
                {user.email?.split('@')[0]}
              </span>
            </button>
          ) : (
            <Link
              href="/auth"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 text-black text-sm font-semibold hover:bg-amber-400 transition-colors"
            >
              <LogIn size={14} />
              <span className="hidden sm:inline">Connexion</span>
            </Link>
          )}

          {showUserMenu && user && (
            <div className="absolute right-0 top-full mt-2 bg-zinc-950/98 backdrop-blur-md border border-zinc-800 rounded-xl shadow-2xl shadow-black/50 w-44 overflow-hidden chip-enter">
              <div className="px-3 py-2 border-b border-zinc-800">
                <p className="text-xs text-zinc-500">Connecté</p>
                <p className="text-sm text-white truncate">{user.email}</p>
              </div>
              <button
                onClick={() => { signOut(); setShowUserMenu(false); }}
                className="w-full flex items-center gap-2 px-3 py-2.5 text-sm text-zinc-400 hover:text-red-400 hover:bg-zinc-900 transition-colors"
              >
                <LogOut size={14} />
                Déconnexion
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Bottom nav - mobile */}
      <div className="sm:hidden flex border-t border-zinc-800/60">
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={`flex-1 flex flex-col items-center gap-0.5 py-2 text-xs font-medium transition-colors ${
              pathname === href ? 'text-amber-400' : 'text-zinc-600 hover:text-zinc-400'
            }`}
          >
            <Icon size={18} />
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
