'use client';

import { useEffect, useRef, useCallback } from 'react';
import { useGameStore } from '@/hooks/useGameState';

const B_W = 800;
const B_H = 320;

export default function BattleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  const battleActive = useGameStore((s) => s.battleActive);
  const battleWave = useGameStore((s) => s.battleWave);
  const battleWaveTotal = useGameStore((s) => s.battleWaveTotal);
  const battleCombo = useGameStore((s) => s.battleCombo);
  const battleEnemyHp = useGameStore((s) => s.battleEnemyHp);
  const battleEnemyMaxHp = useGameStore((s) => s.battleEnemyMaxHp);
  const playerHp = useGameStore((s) => s.player.hp);
  const playerMaxHp = useGameStore((s) => s.player.maxHp);
  const targetWord = useGameStore((s) => s.targetWord);
  const battleEnemyEntities = useGameStore((s) => s.battleEnemyEntities);
  const battleLaserEntities = useGameStore((s) => s.battleLaserEntities);
  const battleParticleEntities = useGameStore((s) => s.battleParticleEntities);

  const shoot = useGameStore((s) => s.battleShoot);
  const checkCollisions = useGameStore((s) => s.checkBattleCollisions);
  const setPlayerShipX = useGameStore((s) => {
    // Direct setter for ship X
  });

  // Ship X local state for performance
  const shipXRef = useRef(400);

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    shoot(e.clientX, e.clientY, rect);
  }, [shoot]);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = B_W / rect.width;
    shipXRef.current = Math.max(20, Math.min(B_W - 20, (e.clientX - rect.left) * scaleX));
  }, []);

  // Game loop
  useEffect(() => {
    if (!battleActive) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const loop = () => {
      if (!battleActive) return;
      checkCollisions();

      // Draw
      ctx.fillStyle = '#0a0a1a';
      ctx.fillRect(0, 0, B_W, B_H);

      // Stars
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      for (let i = 0; i < 12; i++) {
        const sy = (Date.now() / 30 + i * 55) % B_H;
        const sx = (i * 75 + 15) % B_W;
        ctx.fillRect(sx, sy, 1.5, 1.5);
      }

      // Ship
      const sx = shipXRef.current;
      ctx.save();
      ctx.fillStyle = 'rgba(16,185,129,0.12)';
      ctx.beginPath();
      ctx.moveTo(sx, B_H - 40);
      ctx.lineTo(sx - 18, B_H - 12);
      ctx.lineTo(sx + 18, B_H - 12);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.moveTo(sx, B_H - 36);
      ctx.lineTo(sx - 12, B_H - 14);
      ctx.lineTo(sx + 12, B_H - 14);
      ctx.closePath(); ctx.fill();
      const jet = 6 + Math.sin(Date.now() / 50) * 3;
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.moveTo(sx - 4, B_H - 14);
      ctx.lineTo(sx, B_H - 14 + jet);
      ctx.lineTo(sx + 4, B_H - 14);
      ctx.closePath(); ctx.fill();
      ctx.restore();

      // Enemies
      const enemies = useGameStore.getState().battleEnemyEntities;
      enemies.forEach((e) => {
        if (!e.alive) return;
        e.x += e.vx; e.y += e.vy; e.pulse += 0.02;
        if (e.x - e.radius < 0 || e.x + e.radius > B_W) e.vx = -e.vx;
        if (e.y - e.radius > B_H) { e.y = -50; e.x = Math.random() * (B_W - 100) + 50; }

        ctx.save();
        ctx.translate(e.x, e.y);
        ctx.fillStyle = '#111827';
        ctx.strokeStyle = 'rgba(99,102,241,0.3)';
        ctx.lineWidth = 5;
        ctx.beginPath();
        for (let k = 0; k < 7; k++) {
          const a = (k / 7) * Math.PI * 2, off = Math.sin(e.pulse + k) * 2, r = e.radius + off;
          const px = Math.cos(a) * r, py = Math.sin(a) * r;
          k === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        }
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = '#818cf8'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 11px Quicksand';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(e.wordObj.word, 0, -10);
        ctx.fillStyle = '#94a3b8';
        ctx.font = '7px Quicksand';
        ctx.fillText(e.wordObj.meaning, 0, 10);
        ctx.restore();
      });

      // Lasers
      const lasers = useGameStore.getState().battleLaserEntities;
      lasers.forEach((l) => {
        if (!l.active) return;
        ctx.save();
        ctx.strokeStyle = 'rgba(251,191,36,0.4)';
        ctx.lineWidth = 5; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(l.x, l.y);
        ctx.lineTo(l.x - l.vx, l.y - l.vy);
        ctx.stroke();
        ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.restore();
      });

      // Particles
      const particles = useGameStore.getState().battleParticleEntities;
      particles.forEach((p) => {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [battleActive, checkCollisions]);

  return (
    <div className="flex flex-col">
      <div className="bg-slate-950/90 border-2 border-indigo-900/50 rounded-2xl overflow-hidden flex flex-col min-h-[400px] scanlines">
        {/* Battle HUD */}
        <div className="flex justify-between items-center px-3 py-1.5 bg-slate-900/80 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <span className="text-lg">{'👾'}</span>
            <div>
              <span className="text-xs font-bold text-white">{'Quái Vật'}</span>
              <div className="w-20 bg-slate-950 rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-red-500 h-full rounded-full transition-all"
                  style={{ width: `${battleEnemyMaxHp > 0 ? (battleEnemyHp / battleEnemyMaxHp) * 100 : 0}%` }}
                />
              </div>
            </div>
          </div>
          <div className="text-center">
            <span className="text-[8px] text-indigo-400 block">🎯 Mục tiêu:</span>
            <span className="text-[10px] font-bold text-yellow-400">{targetWord?.meaning || '...'}</span>
          </div>
          <div className="text-right">
            <span className="text-[9px] text-slate-400">Làn sóng {battleWave}/{battleWaveTotal}</span>
            <div className="text-[8px] text-emerald-400">⚡ Combo: {battleCombo}</div>
          </div>
        </div>

        {/* Canvas */}
        <canvas
          ref={canvasRef}
          width={B_W}
          height={B_H}
          className="w-full bg-slate-950 flex-grow block cursor-crosshair"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          style={{ touchAction: 'none', minHeight: '300px' }}
        />

        {/* HP Bar */}
        <div className="bg-slate-900/80 p-1.5 text-center border-t border-slate-800">
          <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden max-w-xs mx-auto">
            <div
              className="bg-emerald-500 h-full rounded-full transition-all"
              style={{ width: `${playerMaxHp > 0 ? (playerHp / playerMaxHp) * 100 : 0}%` }}
            />
          </div>
          <span className="text-[8px] text-slate-400">❤️ HP: {Math.max(0, playerHp)}/{playerMaxHp}</span>
        </div>
      </div>
    </div>
  );
}
