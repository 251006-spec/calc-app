import './globals.css';
import Navbar from './Navbar';

export const metadata = {
  title: 'マルチ計算ツール',
  description: '割引・BMI・電卓が使える便利な計算アプリ',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body className="min-h-screen bg-slate-100 text-slate-800 antialiased flex flex-col">
        <Navbar />
        <main className="flex-1 flex flex-col items-center justify-start pt-6 pb-12 px-4">
          {children}
        </main>
      </body>
    </html>
  );
}