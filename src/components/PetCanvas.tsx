'use client';

import { useEffect, useRef } from 'react';
import { useGameStore } from '@/hooks/useGameState';
import { drawPetSprite } from '@/data/sprites';

export default function PetCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const petMood = useGameStore((s) => s.petMood);
  const petFrame = useGameStore((s) => s.petFrame);
  const tickPetFrame = useGameStore((s) => s.tickPetFrame);
  const player = useGameStore((s) => s.player);

  useEffect(() => {
    const interval = setInterval(() => tickPetFrame(), 50);
    return () => clearInterval(interval);
  }, [tickPetFrame]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    drawPetSprite(ctx, canvas, petMood, petFrame);
  }, [petMood, petFrame]);

  const petLevel = Math.floor(player.level / 2) + 1;

  const moodNames: Record<string, string> = {
    idle: '😊 Vui', happy: '🥳 Hí hửng', sad: '😢 Buồn', love: '🥰 Yêu',
  };

  return (
    <div className="bg-slate-900/80 border border-indigo-800/40 rounded-2xl p-2.5 flex flex-col items-center">
      <div className="flex items-center gap-1 mb-1">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
        <span className="text-[8px] text-indigo-300 font-bold">Hootie 🦉 Lv.{petLevel}</span>
      </div>
      <canvas
        ref={canvasRef}
        width={80}
        height={80}
        className="w-20 h-20 image-rendering-pixelated rounded-xl bg-slate-950/60 border border-indigo-900/50"
        style={{ imageRendering: 'pixelated' }}
      />
      <div className="flex gap-1 mt-1.5 w-full">
        <div className="flex-1 bg-slate-950/60 rounded p-1 text-center">
          <span className="text-[7px] text-slate-400">❤️</span>
          <span className="text-[8px] text-emerald-400 font-bold block">{moodNames[petMood] || '😊'}</span>
        </div>
        <div className="flex-1 bg-slate-950/60 rounded p-1 text-center">
          <span className="text-[7px] text-slate-400">⚔️</span>
          <span className="text-[8px] text-yellow-400 font-bold block">{2 + petLevel}</span>
        </div>
      </div>
    </div>
  );
}
