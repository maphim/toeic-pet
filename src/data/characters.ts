export interface Character {
  name: string;
  icon: string;
  title: string;
  color: string;
}

export const CHARACTERS = {
  hootie: { name: 'Hootie', icon: '🦉', title: 'Cú Mèo Đồng Hành', color: 'text-indigo-400' },
  player: { name: 'Hiệp Sĩ TOEIC', icon: '🧑', title: 'Người chơi', color: 'text-emerald-400' },
  iris: { name: 'Iris', icon: '🤖', title: 'Sứ Giả AI', color: 'text-violet-400' },
  slime: { name: 'Vocab Slime', icon: '🟢', title: 'Quái từ vựng', color: 'text-green-400' },
  guardian: { name: 'Grammar Guardian', icon: '👹', title: 'Trùm Ngữ Pháp', color: 'text-amber-400' },
} as const;
