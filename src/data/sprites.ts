// Pixel art color palette
export const PAL = {
  br: '#4a2c8a',
  lbr: '#7c3aed',
  w: '#ffffff',
  y: '#fbbf24',
  o: '#f97316',
  pk: '#f472b6',
} as const;

// 16x16 pixel art sprites for pet owl
export const SPRITES: Record<string, string[]> = {
  idle1: [
    'tttttttttttttttt',
    'ttttt.br.br.tttt',
    'tttt.brbrbr.tttt',
    'ttt.brbrbrbr.ttt',
    'ttt.brwbrwbr.ttt',
    'tt.brwwwwwwbr.tt',
    'tt.br..ww..br.tt',
    'tt.br.byy.b.br.tt',
    'tt.brbrbrbrbr.tt',
    'ttt.brbrbrbr.ttt',
    'tttt.brbrbr.tttt',
    'ttt.lblblblb.ttt',
    'tt.lblblblblb.tt',
    'tt.lboooobl.ttt',
    'ttt.boooob.tttt',
    'tttt.boob.ttttt',
  ],
  idle2: [
    'tttttttttttttttt',
    'ttttt.br.br.tttt',
    'tttt.brbrbr.tttt',
    'ttt.brbrbrbr.ttt',
    'ttt.brwbrwbr.ttt',
    'tt.brwwwwwwbr.tt',
    'tt.br.ww.wwbr.tt',
    'tt.br.byy.b.br.tt',
    'tt.brbrbrbrbr.tt',
    'ttt.brbrbrbr.ttt',
    'tttt.brbrbr.tttt',
    'ttt.lblblblb.ttt',
    'tt.lblblblblb.tt',
    'tt.lboooobl.ttt',
    'ttt.boooob.tttt',
    'tttt.boob.ttttt',
  ],
  happy: [
    'tttttttttttttttt',
    'ttttt.br.br.tttt',
    'tttt.brbrbr.tttt',
    'ttt.brbrbrbr.ttt',
    'ttt.br^br^br.ttt',
    'tt.brwwwwwwbr.tt',
    'tt.br.ww.wwbr.tt',
    'tt.br.b.y.b.br.tt',
    'tt.brbrbrbrbr.tt',
    'ttt.brbrbrbr.ttt',
    'tttt.brbrbr.tttt',
    'ttt.lblblblb.ttt',
    'tt.lblblblblb.tt',
    'tt.lboooobl.ttt',
    'ttt.boooob.tttt',
    'tttt.boob.ttttt',
  ],
  sad: [
    'tttttttttttttttt',
    'ttttt.br.br.tttt',
    'tttt.brbrbr.tttt',
    'ttt.brbrbrbr.ttt',
    'ttt.br.b.br.b.br.ttt',
    'tt.br..ww..br.tt',
    'tt.br.w..w.br.tt',
    'tt.br.b.y.b.br.tt',
    'tt.brbrbrbrbr.tt',
    'ttt.brbrbrbr.ttt',
    'tttt.brbrbr.tttt',
    'ttt.lblblblb.ttt',
    'tt.lblblblblb.tt',
    'tt.lboooobl.ttt',
    'ttt.boooob.tttt',
    'tttt.boob.ttttt',
  ],
  love: [
    'tttttttttttttttt',
    'ttttt.br.br.tttt',
    'tttt.brbrbr.tttt',
    'ttt.brbrbrbr.ttt',
    'ttt.brwbrwbr.ttt',
    'tt.brwwwwwwbr.tt',
    'tt.br.ww.wwbr.tt',
    'tt.br.byy.b.br.tt',
    'tt.brbrbrbrbr.tt',
    'ttt.brbrbrbr.ttt',
    'ttt.lblblblb.ttt',
    't.lblblblblblb.t',
    't.lblblblblblb.t',
    'tt.lboooobl.ttt',
    'ttt.boooob.tttt',
    'tttt.boob.ttttt',
  ],
};

export function getPetColor(ch: string): string | null {
  const map: Record<string, string> = {
    'b': PAL.br, 'l': PAL.lbr, 'w': PAL.w,
    'y': PAL.y, 'o': PAL.o, 'p': PAL.pk,
    '.': PAL.br, '^': PAL.w, '-': PAL.br,
  };
  return map[ch] || null;
}

export function drawPetSprite(
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  mood: string,
  frame: number
) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const key = mood === 'idle'
    ? (Math.floor(frame / 15) % 2 === 0 ? 'idle1' : 'idle2')
    : mood;
  const sprite = SPRITES[key];
  if (!sprite) return;

  const scale = 5;
  for (let r = 0; r < 16; r++) {
    for (let c = 0; c < 16; c++) {
      const ch = sprite[r]?.[c] || 't';
      if (ch === 't') continue;
      const cl = getPetColor(ch);
      if (!cl) continue;
      ctx.fillStyle = cl;
      ctx.fillRect(c * scale, r * scale, scale, scale);
    }
  }
  // Cheeks
  ctx.fillStyle = '#f472b6';
  ctx.globalAlpha = 0.5;
  ctx.fillRect(3 * scale, 10 * scale, scale, scale);
  ctx.fillRect(12 * scale, 10 * scale, scale, scale);
  ctx.globalAlpha = 1;
}
