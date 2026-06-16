'use client';

import { create } from 'zustand';
import { GameState, ScreenName, CollectedWord, Word, BattleEnemy, BattleLaser, BattleParticle } from '@/types/game';
import { LEVELS } from '@/data/levels';
import { GRAMMAR_TOPICS } from '@/data/grammarTopics';
import { playSound } from '@/engine/sounds';

// XP table
const getXpToNext = (level: number) => Math.floor(200 * Math.pow(1.4, level - 1));

export interface GameStore extends GameState {
  // Pet
  petMood: 'idle' | 'happy' | 'sad' | 'love' | 'sleep';
  petFrame: number;
  petSpeech: string;
  isPetTalking: boolean;
  petSpeechQueue: string[];

  // Battle entities (not serializable via zustand, kept here for simplicity)
  battleEnemyEntities: BattleEnemy[];
  battleLaserEntities: BattleLaser[];
  battleParticleEntities: BattleParticle[];
  targetWord: Word | null;
  playerShipX: number;

  // Story
  storyLineIndex: number;

  // Actions
  setScreen: (s: ScreenName) => void;
  setPetMood: (m: 'idle' | 'happy' | 'sad' | 'love' | 'sleep') => void;
  petSay: (text: string, duration?: number) => void;
  advancePetSpeech: () => void;
  tickPetFrame: () => void;

  enterLevel: (idx: number) => void;
  advanceStory: () => void;
  skipStory: () => void;
  completeStudy: () => void;

  // Battle
  startBattle: () => void;
  startBattleWave: () => void;
  battleShoot: (clientX: number, clientY: number, rect: DOMRect) => void;
  checkBattleCollisions: () => void;
  playerHit: (dmg: number) => void;
  enemyHit: (dmg: number) => void;

  // Boss
  startBossFight: () => void;
  bossAnswer: (chosen: number) => void;

  // Result
  showResult: (won: boolean) => void;

  // Level up
  addXp: (amount: number) => void;
  addScore: (amount: number) => void;

  // Init
  initGame: () => void;

  // Map
  isLevelUnlocked: (id: number) => boolean;
  isLevelCompleted: (id: number) => boolean;
}

export const useGameStore = create<GameStore>((set, get) => ({
  // Initial state
  screen: 'map',
  player: { level: 1, xp: 0, xpToNext: 200, score: 0, hp: 100, maxHp: 100, atk: 10, def: 5 },
  completedLevels: [],
  currentLevelIndex: null,
  collectedWords: [],
  battleWave: 0,
  battleWaveTotal: 3,
  battleEnemyHp: 100,
  battleEnemyMaxHp: 100,
  battleCombo: 0,
  battleActive: false,
  bossActive: false,
  bossHp: 100,
  bossMaxHp: 100,
  bossPlayerHp: 100,
  bossQIndex: 0,
  bossQuestions: [],
  petMood: 'idle',
  petFrame: 0,
  petSpeech: '🦉 Chào mừng đến TOEIC Pet Adventure! Chọn cấp trên bản đồ nhé!',
  isPetTalking: false,
  petSpeechQueue: [],
  battleEnemyEntities: [],
  battleLaserEntities: [],
  battleParticleEntities: [],
  targetWord: null,
  playerShipX: 400,
  storyLineIndex: 0,

  setScreen: (s) => set({ screen: s }),

  setPetMood: (m) => set({ petMood: m }),

  petSay: (text, duration = 3500) => {
    const state = get();
    if (state.isPetTalking) {
      set({ petSpeechQueue: [...state.petSpeechQueue, text] });
      return;
    }
    set({ isPetTalking: true, petSpeech: '' });
    let i = 0;
    const el = document.getElementById('pet-speech');
    if (!el) { set({ petSpeech: text }); return; }
    const interval = setInterval(() => {
      if (i < text.length) {
        el.textContent += text[i];
        i++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          const s = get();
          if (s.petSpeechQueue.length > 0) {
            const next = s.petSpeechQueue.shift()!;
            set({ isPetTalking: false, petSpeechQueue: [...s.petSpeechQueue] });
            get().petSay(next, duration);
          } else {
            set({ isPetTalking: false });
            const messages = ['🦉 Tiếp tục học nào!', '✨ Bạn làm được mà!', '🌟 Cố gắng thêm chút nữa!'];
            el.textContent = messages[Math.floor(Math.random() * messages.length)];
          }
        }, duration);
      }
    }, 25);
  },

  advancePetSpeech: () => {
    const s = get();
    if (s.petSpeechQueue.length > 0) {
      const next = s.petSpeechQueue.shift()!;
      get().petSay(next);
    }
  },

  tickPetFrame: () => set({ petFrame: get().petFrame + 1 }),

  enterLevel: (idx) => {
    set({ currentLevelIndex: idx, storyLineIndex: 0 });
    get().setScreen('story');
    get().petSay('📖 Câu chuyện bắt đầu!', 2000);
  },

  advanceStory: () => {
    const s = get();
    const level = LEVELS[s.currentLevelIndex!];
    if (!level) return;
    const next = s.storyLineIndex + 1;
    if (next >= level.story.length) {
      get().setScreen('study');
      get().petSay('📚 Học từ vựng trước khi chiến đấu nhé!', 3000);
      return;
    }
    set({ storyLineIndex: next });
  },

  skipStory: () => {
    const s = get();
    const level = LEVELS[s.currentLevelIndex!];
    if (!level) return;
    set({ storyLineIndex: level.story.length });
    get().setScreen('study');
    get().petSay('📚 Học từ vựng trước khi chiến đấu nhé!', 3000);
  },

  completeStudy: () => {
    get().startBattle();
  },

  // === BATTLE ===
  startBattle: () => {
    const lv = LEVELS[get().currentLevelIndex!];
    if (!lv) return;
    set({
      screen: 'battle',
      battleWave: 0,
      battleCombo: 0,
      battleActive: true,
      battleEnemyHp: 100,
      battleEnemyMaxHp: 100,
      player: { ...get().player, hp: get().player.maxHp },
      battleLaserEntities: [],
      battleParticleEntities: [],
      playerShipX: 400,
    });
    get().startBattleWave();
    get().petSay(`⚔️ Chiến đấu với ${lv.monsters[0]}! Bắn từ đúng để tiêu diệt!`, 3000);
  },

  startBattleWave: () => {
    const s = get();
    const lv = LEVELS[s.currentLevelIndex!];
    if (!lv) return;
    const wave = s.battleWave + 1;
    if (wave > s.battleWaveTotal) {
      set({ battleActive: false });
      get().startBossFight();
      return;
    }
    const maxHp = 80 + wave * 20;
    const words = [...lv.words].sort(() => Math.random() - 0.5);
    const targetIdx = Math.floor(Math.random() * words.length);
    const B_W = 800;
    const enemies: BattleEnemy[] = words.map((w, i) => ({
      x: 80 + (i * 120) % (B_W - 100),
      y: Math.random() * -80 - 20,
      vx: (Math.random() - 0.5) * 1.2,
      vy: 0.8 + Math.random() * 0.5,
      radius: 38,
      wordObj: w,
      pulse: Math.random() * Math.PI,
      alive: true,
    }));
    set({
      battleWave: wave,
      battleEnemyHp: maxHp,
      battleEnemyMaxHp: maxHp,
      battleEnemyEntities: enemies,
      targetWord: words[targetIdx],
      battleLaserEntities: [],
      battleParticleEntities: [],
      playerShipX: 400,
    });
  },

  battleShoot: (clientX, clientY, rect) => {
    const s = get();
    if (!s.battleActive) return;
    const scaleX = 800 / rect.width;
    const scaleY = 320 / rect.height;
    const cx = (clientX - rect.left) * scaleX;
    const cy = (clientY - rect.top) * scaleY;
    playSound('laser');
    const shipX = s.playerShipX;
    const laser: BattleLaser = {
      x: shipX, y: 295,
      vx: (cx - shipX) * 0.08,
      vy: -12,
      active: true,
    };
    set({ battleLaserEntities: [...s.battleLaserEntities, laser] });
  },

  checkBattleCollisions: () => {
    const s = get();
    if (!s.battleActive) return;
    const lasers = [...s.battleLaserEntities];
    const enemies = [...s.battleEnemyEntities];
    let particles = [...s.battleParticleEntities];
    let combo = s.battleCombo;
    let hp = s.player.hp;
    let enemyHp = s.battleEnemyHp;
    let battleActive: boolean = s.battleActive;
    let targetWord = s.targetWord;
    let laserChanged = false;

    for (let i = lasers.length - 1; i >= 0; i--) {
      const l = lasers[i];
      if (!l.active) continue;
      // Move laser
      l.x += l.vx;
      l.y += l.vy;
      if (l.y < 0 || l.y > 320) { l.active = false; laserChanged = true; continue; }

      for (let j = 0; j < enemies.length; j++) {
        const e = enemies[j];
        if (!e.alive) continue;
        if (Math.hypot(l.x - e.x, l.y - e.y) < e.radius) {
          l.active = false;
          laserChanged = true;
          // Particles
          for (let k = 0; k < 6; k++) {
            particles.push({
              x: e.x, y: e.y,
              vx: (Math.random() - 0.5) * 4,
              vy: (Math.random() - 0.5) * 4,
              alpha: 1, r: Math.random() * 2 + 1,
              color: '#818cf8',
            });
          }
          if (e.wordObj.word === targetWord?.word) {
            playSound('correct');
            combo++;
            e.alive = false;
            enemyHp -= 25 + combo * 2;
            if (enemyHp <= 0) {
              const alive = enemies.filter(ee => ee.alive);
              if (alive.length === 0) {
                if (s.battleWave >= s.battleWaveTotal) {
                  battleActive = false;
                  setTimeout(() => get().startBossFight(), 500);
                } else {
                  setTimeout(() => get().startBattleWave(), 500);
                }
              } else {
                targetWord = alive[Math.floor(Math.random() * alive.length)].wordObj;
              }
            }
          } else {
            playSound('wrong');
            combo = 0;
            hp -= 10;
            if (hp <= 0) {
              battleActive = false;
              get().petSay('😢 Thua rồi! Học lại và thử nhé!', 3000);
              setTimeout(() => get().showResult(false), 1000);
            }
          }
          break;
        }
      }
    }

    // Update particles
    particles = particles.filter(p => p.alpha > 0);
    particles.forEach(p => { p.x += p.vx; p.y += p.vy; p.alpha -= 0.04; });

    set({
      battleLaserEntities: laserChanged ? lasers.filter(l => l.active) : lasers,
      battleEnemyEntities: enemies,
      battleParticleEntities: particles,
      battleCombo: combo,
      battleEnemyHp: enemyHp,
      targetWord: targetWord!,
      battleActive,
      player: { ...s.player, hp: Math.max(0, hp) },
    });
  },

  playerHit: (dmg) => {
    const s = get();
    const hp = Math.max(0, s.player.hp - dmg);
    set({ player: { ...s.player, hp } });
  },

  enemyHit: (dmg) => {
    const s = get();
    const newHp = Math.max(0, s.battleEnemyHp - dmg);
    set({ battleEnemyHp: newHp });
  },

  // === BOSS ===
  startBossFight: () => {
    const s = get();
    const lv = LEVELS[s.currentLevelIndex!];
    if (!lv) return;
    playSound('boss');

    let allQuestions = GRAMMAR_TOPICS.flatMap(t => t.questions);
    if (lv.bossTopic === -1) {
      // Final boss: mix all
    } else if (lv.isAIGenerated) {
      const rt = GRAMMAR_TOPICS[Math.floor(Math.random() * GRAMMAR_TOPICS.length)];
      allQuestions = rt.questions;
    } else {
      allQuestions = GRAMMAR_TOPICS[lv.bossTopic]?.questions || allQuestions;
    }
    const bossQs = allQuestions.sort(() => Math.random() - 0.5).slice(0, 5);

    set({
      screen: 'boss',
      bossActive: true,
      bossQIndex: 0,
      bossHp: bossQs.length * 20,
      bossMaxHp: bossQs.length * 20,
      bossPlayerHp: 100,
      bossQuestions: bossQs,
    });
    get().petSay('👹 GRAMMAR GUARDIAN xuất hiện! Trả lời đúng để tấn công!', 4000);
  },

  bossAnswer: (chosen) => {
    const s = get();
    if (!s.bossActive) return;
    // Access bossQuestions from store
    const bossQs = s.bossQuestions || [];
    const q = bossQs[s.bossQIndex];
    if (!q) return;
    const correct = chosen === q.a;
    const newHp = correct ? s.bossHp - 20 : s.bossHp;
    const playerHp = correct ? s.bossPlayerHp : s.bossPlayerHp - 25;

    if (correct) {
      playSound('correct');
      get().petSay(`✅ ${q.explain}`, 3000);
      set({ petMood: 'happy' });
    } else {
      playSound('wrong');
      get().petSay(`❌ ${q.explain}`, 4000);
      set({ petMood: 'sad' });
    }

    if (playerHp <= 0) {
      set({ bossActive: false, bossPlayerHp: 0 });
      setTimeout(() => get().showResult(false), 1500);
      return;
    }

    const nextIdx = s.bossQIndex + 1;
    if (nextIdx >= bossQs.length || newHp <= 0) {
      set({ bossActive: false, bossHp: 0 });
      get().petSay('🎉 Grammar Guardian bị đánh bại!', 4000);
      setTimeout(() => get().showResult(true), 1500);
      return;
    }

    set({
      bossHp: newHp,
      bossPlayerHp: playerHp,
      bossQIndex: nextIdx,
    });
    setTimeout(() => set({ petMood: 'idle' }), 1500);
  },

  // === RESULT ===
  showResult: (won) => {
    const s = get();
    const lv = LEVELS[s.currentLevelIndex!];
    if (!lv) return;

    set({ screen: 'result' });

    if (won) {
      const xp = lv.xpReward + (lv.isFinal ? 300 : 0);
      const score = lv.scoreReward + (lv.isFinal ? 500 : 0);
      const newWords = lv.words.filter(w => !s.collectedWords.some(cw => cw.word === w.word));
      const collected: CollectedWord[] = [
        ...s.collectedWords,
        ...newWords.map(w => ({ ...w, leitnerBox: 1, nextReviewTime: Date.now() + 60000 })),
      ];
      set({ collectedWords: collected });
      get().addXp(xp);
      get().addScore(score);
      set({ completedLevels: [...new Set([...s.completedLevels, lv.id])] });
      get().setPetMood('happy');
      get().petSay(lv.isFinal ? '🏆 BẠN LÀ TOEIC MASTER!' : `🎉 Chiến thắng! +${xp}XP!`, 5000);
      playSound('levelup');
    } else {
      get().addXp(10);
      get().addScore(20);
      get().petSay('😢 Thất bại là mẹ thành công! Thử lại nhé!', 3000);
      set({ petMood: 'sad' });
      setTimeout(() => set({ petMood: 'idle' }), 2000);
    }
  },

  addXp: (amount) => {
    const s = get();
    let { level, xp } = s.player;
    let xpToNext = getXpToNext(level);
    xp += amount;
    while (xp >= xpToNext) {
      xp -= xpToNext;
      level++;
      xpToNext = getXpToNext(level);
      // Level up bonuses
      const maxHp = s.player.maxHp + 20;
      const hp = maxHp;
      const atk = s.player.atk + 3;
      const def = s.player.def + 2;
      set({
        player: { ...s.player, level, xp, xpToNext, maxHp, hp, atk, def },
      });
      get().petSay(`🎊 LÊN CẤP Lv.${level}!`, 4000);
      playSound('levelup');
    }
    set({ player: { ...s.player, level, xp, xpToNext } });
  },

  addScore: (amount) => set({ player: { ...get().player, score: get().player.score + amount } }),

  isLevelUnlocked: (id) => {
    if (id === 0) return true;
    const lv = LEVELS.find(l => l.id === id);
    if (!lv) return false;
    return get().completedLevels.includes(lv.unlockLevel!);
  },

  isLevelCompleted: (id) => get().completedLevels.includes(id),

  initGame: () => {
    get().petSay('🦉 Chào mừng đến TOEIC Pet Adventure! Chọn cấp trên bản đồ nhé! 🌟');
  },
}));
