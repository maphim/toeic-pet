'use client';

import { useGameStore } from '@/hooks/useGameState';
import { LEVELS } from '@/data/levels';

export default function QuestLog() {
  const completedLevels = useGameStore((s) => s.completedLevels);
  const isLevelUnlocked = useGameStore((s) => s.isLevelUnlocked);

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-3 flex-grow">
      <h4 className="text-[10px] font-bold text-white mb-1.5 flex items-center gap-1">
        <svg className="w-3 h-3 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        Nhiệm Vụ
      </h4>
      <div className="space-y-1 text-[8px]">
        {LEVELS.map((lv) => {
          const done = completedLevels.includes(lv.id);
          const unlocked = isLevelUnlocked(lv.id);
          return (
            <div key={lv.id} className="flex items-center gap-1">
              <span className={done ? 'text-emerald-400' : unlocked ? 'text-yellow-400' : 'text-slate-600'}>
                {done ? '✅' : unlocked ? '📌' : '🔒'}
              </span>
              <span className={done ? 'text-emerald-400' : unlocked ? 'text-slate-300' : 'text-slate-600'}>
                {lv.short}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
