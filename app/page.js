'use client';

import { useState } from 'react';

export default function HomePage() {
  const [price, setPrice] = useState('');
  const [discount, setDiscount] = useState('');
  const [taxRate, setTaxRate] = useState(10);

  const numericPrice = Number(price) || 0;
  const numericDiscount = Number(discount) || 0;
  const discountedPrice = Math.floor(numericPrice * (1 - numericDiscount / 100));
  const finalPrice = Math.floor(discountedPrice * (1 + taxRate / 100));

  return (
    <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-lg border border-slate-100 w-full max-w-md space-y-6">
      <div className="text-center space-y-1">
        <h1 className="text-2xl font-extrabold text-slate-800">割引・税込計算</h1>
        <p className="text-xs text-slate-500">金額と割引率を入力してください</p>
      </div>

      {/* 元値の入力 */}
      <div className="space-y-2">
        <label className="block text-sm font-bold text-slate-700">元の金額</label>
        <div className="relative">
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="1000"
            className="w-full bg-slate-50 border-2 border-slate-200 focus:border-blue-500 focus:bg-white focus:outline-none rounded-xl p-3.5 pr-10 text-lg font-bold text-slate-900 transition"
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">
            円
          </span>
        </div>
      </div>

      {/* 割引率の入力 */}
      <div className="space-y-2">
        <label className="block text-sm font-bold text-slate-700">割引率</label>
        <div className="relative">
          <input
            type="number"
            value={discount}
            onChange={(e) => setDiscount(e.target.value)}
            placeholder="20"
            className="w-full bg-slate-50 border-2 border-slate-200 focus:border-blue-500 focus:bg-white focus:outline-none rounded-xl p-3.5 pr-10 text-lg font-bold text-slate-900 transition"
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">
            % OFF
          </span>
        </div>
      </div>

      {/* 税率の選択 */}
      <div className="space-y-2">
        <label className="block text-sm font-bold text-slate-700">消費税率</label>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setTaxRate(10)}
            className={`py-3.5 rounded-xl font-bold border-2 transition ${
              taxRate === 10
                ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            10%（標準）
          </button>
          <button
            type="button"
            onClick={() => setTaxRate(8)}
            className={`py-3.5 rounded-xl font-bold border-2 transition ${
              taxRate === 8
                ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            8%（軽減）
          </button>
        </div>
      </div>

      {/* 計算結果 */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 p-5 rounded-2xl text-center space-y-1">
        <p className="text-xs font-bold text-blue-600 uppercase tracking-wider">
          お支払い金額（税込）
        </p>
        <p className="text-4xl font-extrabold text-blue-900">
          {finalPrice.toLocaleString()} <span className="text-xl font-bold">円</span>
        </p>
      </div>
    </div>
  );
}