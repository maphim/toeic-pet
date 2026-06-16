// ===== Core Game Types =====

export interface Word {
  word: string;
  ipa: string;
  meaning: string;
  example: string;
}

export interface CollectedWord extends Word {
  leitnerBox: number;
  nextReviewTime: number;
}

export interface StoryLine {
  char: keyof typeof import('@/data/characters').CHARACTERS;
  text: string;
}

export interface Level {
  id: number;
  name: string;
  short: string;
  x: number;
  y: number;
  unlockLevel?: number;
  desc: string;
  monsters: string[];
  vocabTheme: string;
  bossTopic: number;
  icon: string;
  enemyIcon: string;
  story: StoryLine[];
  words: Word[];
  xpReward: number;
  scoreReward: number;
  isAIGenerated?: boolean;
  isFinal?: boolean;
}

export interface GrammarQuestion {
  q: string;
  opts: string[];
  a: number;
  explain: string;
}

export interface GrammarTopic {
  id: string;
  name: string;
  icon: string;
  questions: GrammarQuestion[];
}

export interface BattleEnemy {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  wordObj: Word;
  pulse: number;
  alive: boolean;
}

export interface BattleLaser {
  x: number;
  y: number;
  vx: number;
  vy: number;
  active: boolean;
}

export interface BattleParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  r: number;
  color: string;
}

export type PetMood = 'idle' | 'happy' | 'sad' | 'love' | 'sleep';

export type ScreenName = 'map' | 'story' | 'study' | 'battle' | 'boss' | 'result';

export interface PlayerStats {
  level: number;
  xp: number;
  xpToNext: number;
  score: number;
  hp: number;
  maxHp: number;
  atk: number;
  def: number;
}

export interface GameState {
  screen: ScreenName;
  player: PlayerStats;
  completedLevels: number[];
  currentLevelIndex: number | null;
  collectedWords: CollectedWord[];
  // Battle
  battleWave: number;
  battleWaveTotal: number;
  battleEnemyHp: number;
  battleEnemyMaxHp: number;
  battleCombo: number;
  battleActive: boolean;
  // Boss
  bossActive: boolean;
  bossHp: number;
  bossMaxHp: number;
  bossPlayerHp: number;
  bossQIndex: number;
  bossQuestions: any[];
}
