'use client';

import { useGameStore } from '@/hooks/useGameState';

export default function PlayerInfo() {
  const player = useGameStore((s) => s.player);

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-3">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-10 h-10 bg-indigo-900/60 rounded-xl border border-indigo-700/50 flex items-center justify-center text-lg">
          🧑
        </div>
        <div>
          <h4 className="text-xs font-bold text-white">Hiệp Sĩ TOEIC</h4>
          <span className="text-[8px] text-indigo-400">Lv.{player.level}</span>
        </div>
      </div>
      <div className="space-y-1 text-[9px]">
        <div className="flex justify-between">
          <span className="text-slate-400">❤️ HP</span>
          <span className="text-emerald-400">{player.hp}/{player.maxHp}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">⚔️ ATK</span>
          <span className="text-yellow-400">{player.atk}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">🛡️ DEF</span>
          <span className="text-blue-400">{player.def}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">✨ XP</span>
          <span className="text-indigo-400">{player.xp}/{player.xpToNext}</span>
        </div>
      </div>
      {/* XP Bar */}
      <div className="w-full mt-2 bg-slate-950 rounded-full h-1.5 overflow-hidden">
        <div
          className="bg-indigo-500 h-full rounded-full transition-all"
          style={{ width: `${(player.xp / player.xpToNext) * 100}%` }}
        />
      </div>
    </div>
  );
}
