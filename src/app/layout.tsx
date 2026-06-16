import type { Metadata } from 'next';
import { Quicksand } from 'next/font/google';
import './globals.css';

const quicksand = Quicksand({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'TOEIC Pet Adventure — RPG Học TOEIC',
  description: 'Học TOEIC từ vựng & ngữ pháp qua game RPG với thú cưng pixel! Adventure map, grammar boss, AI scenarios.',
  keywords: ['TOEIC', 'học tiếng Anh', 'game', 'RPG', 'pixel art', 'ngữ pháp', 'từ vựng'],
  openGraph: {
    title: 'TOEIC Pet Adventure',
    description: 'Học TOEIC qua game RPG với thú cưng pixel!',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Fredoka+One&family=Quicksand:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className={`${quicksand.className} bg-grid min-h-screen`}>
        {children}
      </body>
    </html>
  );
}
