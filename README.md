# 🐾 TOEIC Pet Adventure

**Học TOEIC từ vựng & ngữ pháp qua game RPG với thú cưng pixel!**

## 🌟 Tính năng

- 🗺️ **Adventure Map** — 8 cấp độ với storyline
- 🦉 **Pixel Pet Companion** — Hootie, cú mèo pixel đồng hành
- 🎯 **Battle Shooter** — Bắn từ vựng đúng để tiêu diệt quái
- 👹 **Grammar Boss** — Đánh bại trùm bằng kiến thức ngữ pháp
- 🤖 **AI Scenarios** — Vùng Đất AI tạo nội dung mới mỗi lần
- 📊 **RPG Progression** — Level, XP, stats, pet evolution
- 📚 **6 Grammar Topics** — SVA, Tenses, Prepositions, Articles, Clauses, Conditionals

## 🚀 Quick Start

```bash
# Install
npm install

# Dev
npm run dev

# Build
npm run build
```

## 🔧 Environment

Copy `.env.example` to `.env.local` and add your Gemini API key (optional):

```
GEMINI_API_KEY=your_key_here
```

## 🏗️ Tech Stack

- **Next.js 15** (App Router, TypeScript)
- **Tailwind CSS 4**
- **Zustand** (state management)
- **Canvas API** (pixel art + shooter game)
- **Web Audio API** (sound effects)
- **SVG** (adventure map)

## 📁 Structure

```
src/
├── app/           # Routes & pages
├── components/    # React components
├── data/          # Game data (levels, sprites, grammar)
├── hooks/         # Game state (zustand store)
├── engine/        # Audio engine
├── types/         # TypeScript types
└── lib/           # Firebase config
```

## 🌐 Deploy on Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

Domain: `toeic-pet.vercel.app`
