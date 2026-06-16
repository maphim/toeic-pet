'use client';

import { useGameStore } from '@/hooks/useGameState';
import { LEVELS } from '@/data/levels';
import { CHARACTERS } from '@/data/characters';
import { useEffect, useState } from 'react';

export default function StoryDialogue() {
  const currentLevelIndex = useGameStore((s) => s.currentLevelIndex);
  const storyLineIndex = useGameStore((s) => s.storyLineIndex);
  const advanceStory = useGameStore((s) => s.advanceStory);
  const skipStory = useGameStore((s) => s.skipStory);
  const [animKey, setAnimKey] = useState(0);

  const level = currentLevelIndex !== null ? LEVELS[currentLevelIndex] : null;
  const line = level ? level.story[storyLineIndex] : null;
  const char = line ? CHARACTERS[line.char] : CHARACTERS.hootie;

  useEffect(() => {
    setAnimKey((k) => k + 1);
  }, [storyLineIndex]);

  if (!level || !line) return null;

  return (
    <div className="flex flex-col">
      <div className="bg-slate-950/90 border-2 border-indigo-900/50 rounded-2xl p-4 min-h-[400px] flex flex-col scanlines">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-slate-900 rounded-2xl border-2 border-indigo-700/50 flex items-center justify-center text-2xl">
            {char.icon}
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">{char.name}</h3>
            <span className={`text-[9px] ${char.color}`}>{char.title}</span>
          </div>
          <button
            onClick={skipStory}
            className="ml-auto px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-[10px] text-slate-300"
          >
            ⏭ Bỏ qua
          </button>
        </div>
        <div className="flex-grow flex flex-col justify-center">
          <div className="p-4 bg-slate-900 border border-indigo-800/30 rounded-xl min-h-[100px] flex items-center">
            <p key={animKey} className="text-sm text-slate-200 leading-relaxed animate-[slideUp_0.4s_ease-out_forwards]">
              {line.text}
            </p>
          </div>
        </div>
        <button
          onClick={advanceStory}
          className="mt-3 px-5 py-2.5 bg-indigo-700 hover:bg-indigo-600 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all mx-auto"
        >
          Tiếp theo <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
        </button>
      </div>
      <style>{`
        @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
      `}</style>
    </div>
  );
}
