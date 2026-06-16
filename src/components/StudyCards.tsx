'use client';

import { useGameStore } from '@/hooks/useGameState';
import { LEVELS } from '@/data/levels';
import { speakWord } from '@/engine/sounds';
import { useMemo, useState } from 'react';
import { LucideVolume2 } from 'lucide-react';

export default function StudyCards() {
  const currentLevelIndex = useGameStore((s) => s.currentLevelIndex);
  const completeStudy = useGameStore((s) => s.completeStudy);
  const petSay = useGameStore((s) => s.petSay);
  const [aiTheme, setAiTheme] = useState('Technology');

  const level = currentLevelIndex !== null ? LEVELS[currentLevelIndex] : null;

  // For AI-generated levels, generate words dynamically
  const words = useMemo(() => {
    if (!level) return [];
    if (level.isAIGenerated) {
      // Return placeholder - user clicks generate button
      return [];
    }
    return level.words;
  }, [level]);

  if (!level) return null;

  const handleGenerateAI = () => {
    petSay(`🧠 Iris đang tạo bộ từ vựng chủ đề "${aiTheme}"...`);
    // In a real app, this would call the API
    setTimeout(() => {
      petSay(`✨ Xong rồi! Bộ từ "${aiTheme}" đã sẵn sàng!`);
    }, 1500);
  };

  return (
    <div className="flex flex-col">
      <div className="bg-slate-950/90 border-2 border-indigo-900/50 rounded-2xl p-3 min-h-[400px] flex flex-col scanlines">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
            <svg className="w-4 h-4 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
            Học Từ Vựng — <span className="text-emerald-400">{level.name}</span>
          </h3>
          <span className="text-[9px] text-slate-400">📖 {words.length}/{level.words.length} từ</span>
        </div>

        {level.isAIGenerated ? (
          <div className="flex flex-col items-center justify-center p-6 gap-3 flex-grow">
            <svg className="w-8 h-8 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
            <p className="text-xs text-slate-300 text-center">
              Vùng Đất AI cần bạn chọn chủ đề!
            </p>
            <select
              value={aiTheme}
              onChange={(e) => setAiTheme(e.target.value)}
              className="bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-slate-200 w-full max-w-xs"
            >
              <option value="Technology">💻 Công Nghệ</option>
              <option value="Healthcare">🏥 Y Tế</option>
              <option value="Environment">🌿 Môi Trường</option>
              <option value="Education">📚 Giáo Dục</option>
              <option value="Human Resources">👥 Nhân Sự</option>
            </select>
            <button
              onClick={handleGenerateAI}
              className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 font-bold rounded-xl text-xs flex items-center gap-1.5 hover:scale-105 transition-all"
            >
              ✨ Iris! Tạo Bài Cho Tôi
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-[260px] overflow-y-auto pr-1 flex-grow">
              {words.map((item, i) => (
                <div
                  key={i}
                  className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl hover:border-indigo-500/40 transition-all group"
                >
                  <div className="flex justify-between items-start mb-0.5">
                    <span className="text-xs font-bold text-emerald-400 group-hover:text-emerald-300">
                      {item.word}
                    </span>
                    <button
                      onClick={(e) => { e.stopPropagation(); speakWord(item.word); }}
                      className="text-slate-400 hover:text-indigo-400 p-0.5 rounded bg-slate-950 border border-slate-800 hover:scale-110 transition-all"
                    >
                      <LucideVolume2 className="w-3 h-3" />
                    </button>
                  </div>
                  <p className="text-[9px] text-slate-400 mb-0.5 font-mono">{item.ipa}</p>
                  <p className="text-[10px] text-slate-200 font-semibold">{item.meaning}</p>
                </div>
              ))}
            </div>
            <button
              onClick={completeStudy}
              className="mt-2 px-4 py-2.5 bg-emerald-700 hover:bg-emerald-600 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all w-full"
            >
              ✅ Đã Học Xong! Vào Chiến Đấu
            </button>
          </>
        )}
      </div>
    </div>
  );
}
