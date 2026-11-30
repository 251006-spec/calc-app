'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function BmiPage() {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');

  const h = Number(height) / 100; // cmをmに変換
  const w = Number(weight);

  // 身長と体重が両方入力されたら計算
  const bmi = h > 0 && w > 0 ? (w / (h * h)).toFixed(1) : null;

  // 判定メッセージ
  const getStatus = (val) => {
    const num = Number(val);
    if (num < 18.5) return '低体重（痩せ型）';
    if (num < 25) return '普通体重';
    return '肥満気味';
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4 space-y-6">
      {/* ナビゲーション */}
      <nav className="flex gap-3 bg-white p-2 rounded-xl shadow-sm">
        <Link href="/" className="px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 font-medium text-sm">
          割引・税込
        </Link>
        <Link href="/bmi" className="px-4 py-2 rounded-lg bg-green-600 text-white font-medium text-sm">
          BMI計算
        </Link>
        <Link href="/dentaku" className="px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 font-medium text-sm">
          電卓
        </Link>
      </nav>

      {/* BMI計算本体 */}
      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-md space-y-5">
        <h1 className="text-xl font-bold text-gray-800 text-center">BMI計算ツール</h1>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">身長（cm）</label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder="例: 170"
            className="w-full border border-gray-300 rounded-lg p-2 text-gray-900"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">体重（kg）</label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="例: 65"
            className="w-full border border-gray-300 rounded-lg p-2 text-gray-900"
          />
        </div>

        <div className="bg-green-50 p-4 rounded-lg text-center space-y-1">
          <p className="text-sm text-gray-600">あなたのBMI</p>
          <p className="text-3xl font-bold text-green-700">{bmi ? bmi : '--'}</p>
          {bmi && <p className="text-sm font-medium text-green-800">{getStatus(bmi)}</p>}
        </div>
      </div>
    </main>
  );
}