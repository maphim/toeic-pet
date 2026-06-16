'use client';

import { useGameStore } from '@/hooks/useGameState';
import { useEffect, useState } from 'react';

export default function Header() {
  const player = useGameStore((s) => s.player);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <header className="bg-slate-900/90 backdrop-blur-sm border-b border-indigo-900/60 px-3 py-1.5 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="text-indigo-400 font-bold text-lg">🐾</span>
          <h1 className="text-base font-bold text-white" style={{ fontFamily: "'Fredoka One', cursive" }}>
            TOEIC PET ADVENTURE
          </h1>
          <span className="text-[8px] bg-indigo-700 text-white px-1.5 py-0.5 rounded-full">RPG</span>
        </div>
        <div className="flex items-center gap-2 text-xs">
          {mounted && (
            <>
              <span className="text-slate-400">🧑 Lv.<span>{player.level}</span></span>
              <span className="text-yellow-400">⭐<span>{player.score}</span></span>
            </>
          )}
          <div className="flex px-2 py-0.5 bg-slate-800/60 rounded-lg gap-1 text-[9px] text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>Online</span>
          </div>
        </div>
      </div>
    </header>
  );
}
