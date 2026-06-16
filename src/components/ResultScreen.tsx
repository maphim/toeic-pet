'use client';

import { useGameStore } from '@/hooks/useGameState';
import { LEVELS } from '@/data/levels';

export default function ResultScreen() {
  const screen = useGameStore((s) => s.screen);
  const currentLevelIndex = useGameStore((s) => s.currentLevelIndex);
  const player = useGameStore((s) => s.player);
  const completedLevels = useGameStore((s) => s.completedLevels);
  const setScreen = useGameStore((s) => s.setScreen);

  if (screen !== 'result') return null;

  const level = currentLevelIndex !== null ? LEVELS[currentLevelIndex] : null;
  const won = level ? completedLevels.includes(level.id) : false;

  const xpReward = level ? level.xpReward + (level.isFinal ? 300 : 0) : 10;
  const scoreReward = level ? level.scoreReward + (level.isFinal ? 500 : 0) : 20;

  return (
    <div className="flex flex-col">
      <div className="bg-slate-950/90 border-2 border-emerald-500/30 rounded-2xl p-4 min-h-[400px] flex flex-col items-center justify-center text-center scanlines">
        <div className="text-5xl mb-3">{won ? '🏆' : '💔'}</div>
        <h2 className={`text-lg font-bold ${won ? 'text-emerald-400' : 'text-rose-400'}`}>
          {won ? '🎉 CHIẾN THẮNG!' : '😢 THẤT BẠI'}
        </h2>
        <p className="text-xs text-slate-400 mt-1 max-w-md">
          {won
            ? level?.isFinal
              ? '🥇 BẠN ĐÃ TRỞ THÀNH TOEIC MASTER!'
              : `✅ Hoàn thành ${level?.name}!`
            : 'Không sao! Thất bại là mẹ thành công! Học lại và thử nhé! 💪'}
        </p>

        <div className="grid grid-cols-3 gap-3 my-4 w-full max-w-sm">
          <div className="bg-slate-900 rounded-xl p-2">
            <span className="text-[8px] text-slate-400 block">⭐ Kinh nghiệm</span>
            <span className="text-sm font-bold text-yellow-400">+{won ? xpReward : 10}</span>
          </div>
          <div className="bg-slate-900 rounded-xl p-2">
            <span className="text-[8px] text-slate-400 block">🌟 Điểm</span>
            <span className="text-sm font-bold text-indigo-400">+{won ? scoreReward : 20}</span>
          </div>
          <div className="bg-slate-900 rounded-xl p-2">
            <span className="text-[8px] text-slate-400 block">🎯 Cấp</span>
            <span className="text-sm font-bold text-emerald-400">Lv.{player.level}</span>
          </div>
        </div>

        <button
          onClick={() => setScreen('map')}
          className="px-6 py-2.5 bg-indigo-700 hover:bg-indigo-600 font-bold rounded-xl text-xs transition-all"
        >
          🗺️ Về Bản Đồ
        </button>
      </div>
    </div>
  );
}
