'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function HomePage() {
  const [price, setPrice] = useState('');
  const [discount, setDiscount] = useState('0');
  const [taxRate, setTaxRate] = useState(10);

  const numericPrice = Number(price) || 0;
  const numericDiscount = Number(discount) || 0;
  const discountedPrice = Math.floor(numericPrice * (1 - numericDiscount / 100));
  const finalPrice = Math.floor(discountedPrice * (1 + taxRate / 100));

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4 space-y-6">
      {/* ページ遷移ナビゲーション */}
      <nav className="flex gap-3 bg-white p-2 rounded-xl shadow-sm">
        <Link href="/" className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium text-sm">
          割引・税込
        </Link>
        <Link href="/bmi" className="px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 font-medium text-sm">
          BMI計算
        </Link>
        <Link href="/dentaku" className="px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 font-medium text-sm">
          電卓
        </Link>
      </nav>

      {/* 割引・税込計算ツール本体 */}
      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-md space-y-5">
        <h1 className="text-xl font-bold text-gray-800 text-center">
          割引・税込計算ツール
        </h1>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">元の金額（円）</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="例: 1000"
            className="w-full border border-gray-300 rounded-lg p-2 text-gray-900"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">割引率（%）</label>
          <input
            type="number"
            value={discount}
            onChange={(e) => setDiscount(e.target.value)}
            placeholder="例: 20"
            className="w-full border border-gray-300 rounded-lg p-2 text-gray-900"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">消費税率</label>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setTaxRate(10)}
              className={`flex-1 py-2 rounded-lg border ${
                taxRate === 10 ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-300'
              }`}
            >
              10%
            </button>
            <button
              type="button"
              onClick={() => setTaxRate(8)}
              className={`flex-1 py-2 rounded-lg border ${
                taxRate === 8 ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-300'
              }`}
            >
              8%（軽減税率）
            </button>
          </div>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg text-center space-y-1">
          <p className="text-sm text-gray-600">お支払い金額（税込）</p>
          <p className="text-3xl font-bold text-blue-700">{finalPrice.toLocaleString()} 円</p>
        </div>
      </div>
    </main>
  );
}