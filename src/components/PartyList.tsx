'use client';

import { useGameStore } from '@/hooks/useGameState';

export default function PartyList() {
  const player = useGameStore((s) => s.player);
  const petLevel = Math.floor(player.level / 2) + 1;
  const irisUnlocked = player.level >= 2;

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-3">
      <h4 className="text-[10px] font-bold text-white mb-1.5 flex items-center gap-1">
        <svg className="w-3 h-3 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        Đồng Đội
      </h4>
      <div className="space-y-1.5">
        <div className="flex items-center gap-1.5 bg-slate-950/60 rounded-lg p-1.5 border border-indigo-800/30">
          <span>🦉</span>
          <span className="text-[9px] text-slate-300">Hootie <span className="text-indigo-400">Lv.{petLevel}</span></span>
        </div>
        <div className={`flex items-center gap-1.5 bg-slate-950/60 rounded-lg p-1.5 border ${irisUnlocked ? 'border-violet-800/30' : 'border-slate-800'}`}>
          <span>🤖</span>
          <span className={`text-[9px] ${irisUnlocked ? 'text-slate-300' : 'text-slate-500'}`}>
            Iris {irisUnlocked ? <span className="text-violet-400">Lv.{Math.max(1, player.level - 1)}</span> : '(Lv.2 mở khóa)'}
          </span>
        </div>
      </div>
    </div>
  );
}
