'use client';

export default function SpeechBubble() {
  return (
    <div className="speech-bubble p-2 min-h-[60px] flex flex-col" id="speech-bubble-wrapper">
      <style>{`
        .speech-bubble {
          position: relative;
          background: #1a1a3a;
          border: 2px solid #8b5cf6;
          border-radius: 12px;
        }
        .speech-bubble::after {
          content: '';
          position: absolute;
          bottom: -10px; left: 30px;
          width: 0; height: 0;
          border-left: 10px solid transparent;
          border-right: 10px solid transparent;
          border-top: 10px solid #8b5cf6;
        }
        .speech-bubble::before {
          content: '';
          position: absolute;
          bottom: -7px; left: 31px;
          width: 0; height: 0;
          border-left: 9px solid transparent;
          border-right: 9px solid transparent;
          border-top: 9px solid #1a1a3a;
        }
      `}</style>
      <span className="text-[7px] text-indigo-400 uppercase font-bold">Hootie</span>
      <p id="pet-speech" className="text-[10px] text-slate-300 leading-relaxed flex-grow">
        🦉 Chào mừng!
      </p>
    </div>
  );
}
