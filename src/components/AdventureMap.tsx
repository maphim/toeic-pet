'use client';

import { useEffect, useMemo } from 'react';
import { LEVELS } from '@/data/levels';
import { useGameStore } from '@/hooks/useGameState';

export default function AdventureMap() {
  const enterLevel = useGameStore((s) => s.enterLevel);
  const isLevelUnlocked = useGameStore((s) => s.isLevelUnlocked);
  const isLevelCompleted = useGameStore((s) => s.isLevelCompleted);
  const completedLevels = useGameStore((s) => s.completedLevels);
  const petSay = useGameStore((s) => s.petSay);

  const handleNodeClick = (lv: typeof LEVELS[0]) => {
    if (!isLevelUnlocked(lv.id)) {
      petSay(`🔒 Mở khóa ${lv.name} bằng cách hoàn thành cấp trước!`);
      return;
    }
    if (isLevelCompleted(lv.id)) {
      petSay(`✅ ${lv.name} đã hoàn thành! Chọn cấp khác nhé!`);
      return;
    }
    enterLevel(lv.id);
  };

  // Find highest completed level for player marker
  const markerLevel = useMemo(() => {
    const completed = LEVELS.filter(l => completedLevels.includes(l.id));
    return completed.length > 0 ? completed[completed.length - 1] : LEVELS[0];
  }, [completedLevels]);

  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between mb-1">
        <h2 className="text-sm font-bold text-white flex items-center gap-1.5">
          <svg className="w-4 h-4 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" /></svg>
          Bản Đồ Phiêu Lưu
        </h2>
        <span className="text-[9px] text-slate-400 bg-slate-800/60 px-2 py-0.5 rounded-full">
          📍 {LEVELS.find(l => l.id === (completedLevels.includes(7) ? 7 : markerLevel.id))?.name || 'Làng Khởi Đầu'}
        </span>
      </div>
      <div className="bg-slate-950/90 border-2 border-indigo-900/50 rounded-2xl p-3 overflow-x-auto">
        <div className="relative min-w-[580px]">
          <svg viewBox="0 0 580 320" className="w-full h-auto">
            {/* Connections */}
            {[
              [0, 1], [1, 2], [2, 3], [1, 4],
              [2, 5], [4, 5], [4, 6], [5, 7], [6, 7],
            ].map(([from, to]) => {
              const f = LEVELS[from], t = LEVELS[to];
              const unlocked = t && (t.unlockLevel === undefined || completedLevels.includes(t.unlockLevel));
              return (
                <line
                  key={`conn-${from}-${to}`}
                  x1={f?.x} y1={f?.y} x2={t?.x} y2={t?.y}
                  className="map-connector"
                  stroke={unlocked ? '#8b5cf6' : '#1e293b'}
                  strokeWidth={2}
                  strokeDasharray={unlocked ? 'none' : '4 4'}
                  opacity={unlocked ? 1 : 0.3}
                />
              );
            })}
            {/* Nodes */}
            {LEVELS.map((lv) => {
              const unlocked = isLevelUnlocked(lv.id);
              const done = isLevelCompleted(lv.id);
              return (
                <g
                  key={lv.id}
                  className="map-node"
                  style={{ cursor: unlocked && !done ? 'pointer' : 'default' }}
                  onClick={() => handleNodeClick(lv)}
                >
                  <circle
                    cx={lv.x} cy={lv.y}
                    r={done ? 22 : 18}
                    fill={done ? '#10b981' : unlocked ? '#4f46e5' : '#1e293b'}
                    stroke={done ? '#34d399' : unlocked ? '#818cf8' : '#475569'}
                    strokeWidth={2}
                  />
                  <text x={lv.x} y={lv.y + 4} textAnchor="middle" fontSize={done ? 16 : 12} dominantBaseline="central">
                    {done ? '✅' : (lv.icon || '📍')}
                  </text>
                  <text x={lv.x} y={lv.y + 30} textAnchor="middle" fontSize={9} fill={unlocked ? '#94a3b8' : '#475569'} fontWeight={600}>
                    {lv.short}
                  </text>
                  {!unlocked && (
                    <text x={lv.x} y={lv.y - 4} textAnchor="middle" fontSize={14} dominantBaseline="central">🔒</text>
                  )}
                </g>
              );
            })}
          </svg>
          {/* Player Marker */}
          <div
            className="absolute w-8 h-8 bg-emerald-500/90 rounded-full border-2 border-emerald-300 shadow-lg shadow-emerald-500/30 flex items-center justify-center text-sm font-bold transition-all duration-500 z-10"
            style={{
              left: markerLevel.x - 16,
              top: markerLevel.y - 16,
              display: 'flex',
            }}
          >
            🧑
          </div>
        </div>
      </div>
      <style>{`
        .map-node { transition: all 0.3s cubic-bezier(0.4,0,0.2,1); }
        .map-node:hover { transform: scale(1.08); filter: brightness(1.2); }
        .map-connector { transition: all 0.3s; }
      `}</style>
    </div>
  );
}
