'use client';

import { useEffect } from 'react';
import Header from '@/components/Header';
import PetCanvas from '@/components/PetCanvas';
import SpeechBubble from '@/components/SpeechBubble';
import AdventureMap from '@/components/AdventureMap';
import StoryDialogue from '@/components/StoryDialogue';
import StudyCards from '@/components/StudyCards';
import BattleCanvas from '@/components/BattleCanvas';
import GrammarBoss from '@/components/GrammarBoss';
import ResultScreen from '@/components/ResultScreen';
import PlayerInfo from '@/components/PlayerInfo';
import PartyList from '@/components/PartyList';
import QuestLog from '@/components/QuestLog';
import { useGameStore } from '@/hooks/useGameState';

export default function Home() {
  const screen = useGameStore((s) => s.screen);
  const initGame = useGameStore((s) => s.initGame);

  useEffect(() => {
    initGame();
  }, [initGame]);

  return (
    <>
      <Header />

      <main className="max-w-6xl mx-auto p-2 flex flex-col lg:flex-row gap-2">
        {/* LEFT: Pet + Quest */}
        <div className="lg:w-[180px] flex flex-col gap-2 order-2 lg:order-1">
          <PetCanvas />
          <SpeechBubble />
          <button
            onClick={() => {
              const store = useGameStore.getState();
              store.setPetMood('love');
              store.petSay('🥰 Cảm ơn bạn! Mình thích được vỗ về lắm!');
              setTimeout(() => store.setPetMood('idle'), 2000);
            }}
            className="py-1 bg-indigo-900/40 border border-indigo-800/30 rounded-xl text-[9px] text-slate-300 hover:bg-indigo-800/40 transition-all"
          >
            👋 Vỗ về Hootie
          </button>
        </div>

        {/* CENTER: Main Game Area */}
        <div className="flex-grow flex flex-col gap-2 order-1 lg:order-2 min-h-[500px]">
          {screen === 'map' && <AdventureMap />}
          {screen === 'story' && <StoryDialogue />}
          {screen === 'study' && <StudyCards />}
          {screen === 'battle' && <BattleCanvas />}
          {screen === 'boss' && <GrammarBoss />}
          {screen === 'result' && <ResultScreen />}

          {/* Map HP/XP bars (shown on map only) */}
          {screen === 'map' && <StatsBar />}
        </div>

        {/* RIGHT: Character info + Inventory */}
        <div className="lg:w-[200px] flex flex-col gap-2 order-3">
          <PlayerInfo />
          <PartyList />
          <QuestLog />
        </div>
      </main>
    </>
  );
}

function StatsBar() {
  const player = useGameStore((s) => s.player);

  return (
    <div className="flex gap-2">
      <div className="flex-1 bg-slate-900/50 rounded-xl p-2 border border-slate-800 text-center">
        <span className="text-[8px] text-slate-400">❤️ HP</span>
        <div className="w-full bg-slate-950 rounded-full h-2 mt-0.5 overflow-hidden">
          <div
            className="bg-emerald-500 h-full rounded-full transition-all"
            style={{ width: `${(player.hp / player.maxHp) * 100}%` }}
          />
        </div>
      </div>
      <div className="flex-1 bg-slate-900/50 rounded-xl p-2 border border-slate-800 text-center">
        <span className="text-[8px] text-slate-400">✨ XP</span>
        <div className="w-full bg-slate-950 rounded-full h-2 mt-0.5 overflow-hidden">
          <div
            className="bg-indigo-500 h-full rounded-full transition-all"
            style={{ width: `${(player.xp / player.xpToNext) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
