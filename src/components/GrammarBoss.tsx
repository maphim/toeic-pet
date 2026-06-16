'use client';

import { useGameStore } from '@/hooks/useGameState';
import { useState, useEffect } from 'react';

export default function GrammarBoss() {
  const bossActive = useGameStore((s) => s.bossActive);
  const bossHp = useGameStore((s) => s.bossHp);
  const bossMaxHp = useGameStore((s) => s.bossMaxHp);
  const bossPlayerHp = useGameStore((s) => s.bossPlayerHp);
  const bossQIndex = useGameStore((s) => s.bossQIndex);
  const bossAnswer = useGameStore((s) => s.bossAnswer);
  const bossQuestions = useGameStore((s) => s.bossQuestions);
  const [selected, setSelected] = useState<number | null>(null);
  const [showExplain, setShowExplain] = useState(false);
  const question = bossQuestions[bossQIndex];

  useEffect(() => {
    setSelected(null);
    setShowExplain(false);
  }, [bossQIndex]);

  const handleAnswer = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    setShowExplain(true);
    bossAnswer(idx);
    setTimeout(() => {
      setSelected(null);
      setShowExplain(false);
    }, 2000);
  };

  if (!bossActive) return null;

  return (
    <div className="flex flex-col">
      <div className="bg-slate-950/90 border-2 border-amber-500/40 rounded-2xl p-3 min-h-[400px] flex flex-col scanlines">
        {/* Boss header */}
        <div className="flex items-center gap-3 mb-3 pb-2 border-b border-slate-800">
          <div className="w-16 h-16 bg-slate-900 rounded-2xl border-2 border-amber-500/50 flex items-center justify-center text-3xl">
            👹
          </div>
          <div className="flex-grow">
            <h3 className="text-sm font-bold text-amber-400">Grammar Guardian</h3>
            <div className="flex gap-4 mt-1">
              <div className="flex-1">
                <span className="text-[8px] text-slate-400">BOSS HP</span>
                <div className="w-full bg-slate-950 rounded-full h-2 mt-0.5 overflow-hidden">
                  <div
                    className="bg-red-500 h-full rounded-full transition-all"
                    style={{ width: `${bossMaxHp > 0 ? (bossHp / bossMaxHp) * 100 : 0}%` }}
                  />
                </div>
              </div>
              <div className="flex-1">
                <span className="text-[8px] text-slate-400">YOUR HP</span>
                <div className="w-full bg-slate-950 rounded-full h-2 mt-0.5 overflow-hidden">
                  <div
                    className="bg-emerald-500 h-full rounded-full transition-all"
                    style={{ width: `${bossPlayerHp}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Question */}
        {question && (
          <div className="flex-grow flex flex-col justify-center" key={bossQIndex}>
            <div className="text-center mb-3">
              <span className="text-[9px] text-indigo-400 uppercase tracking-wider font-bold">
                ⚔️ Trả lời đúng để tấn công! ({bossQIndex + 1}/{bossQuestions.length})
              </span>
              <p className="text-sm font-bold text-white mt-1">{question.q}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {question.opts.map((opt: string, idx: number) => {
                let cls = 'p-2.5 bg-slate-900 hover:bg-indigo-700 text-slate-200 text-xs font-bold rounded-xl text-left border border-slate-800 hover:border-indigo-500 transition-all';
                if (selected === idx) {
                  if (idx === question.a) {
                    cls = 'p-2.5 bg-emerald-700 text-white text-xs font-bold rounded-xl text-left border border-emerald-400 transition-all';
                  } else {
                    cls = 'p-2.5 bg-rose-700 text-white text-xs font-bold rounded-xl text-left border border-rose-400 transition-all';
                  }
                } else if (selected !== null && idx === question.a) {
                  cls = 'p-2.5 bg-emerald-700 text-white text-xs font-bold rounded-xl text-left border border-emerald-400 transition-all';
                }
                return (
                  <button
                    key={idx}
                    className={cls}
                    disabled={selected !== null}
                    onClick={() => handleAnswer(idx)}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {showExplain && (
              <div className="mt-3 p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-[10px] text-slate-300 leading-relaxed animate-[slideUp_0.3s_ease-out]">
                <strong className="text-indigo-400">💡 {selected === question.a ? '✅ Đúng!' : '❌ Sai!'}</strong>{' '}
                {question.explain}
              </div>
            )}
          </div>
        )}

        {!question && (
          <div className="flex-grow flex items-center justify-center text-[10px] text-slate-500">
            Đang tải câu hỏi...
          </div>
        )}

        <div className="mt-2 pt-2 border-t border-slate-800 text-center text-[9px] text-slate-500">
          Hãy đánh bại Grammar Guardian bằng kiến thức ngữ pháp!
        </div>
      </div>
      <style>{`
        @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
      `}</style>
    </div>
  );
}
