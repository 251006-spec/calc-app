'use client';

import { useState } from 'react';

export default function BmiPage() {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');

  const h = Number(height) / 100;
  const w = Number(weight);
  const bmi = h > 0 && w > 0 ? (w / (h * h)).toFixed(1) : null;

  const getStatus = (val) => {
    const num = Number(val);
    if (num < 18.5) return { label: '低体重（痩せ型）', color: 'text-sky-700 bg-sky-100' };
    if (num < 25) return { label: '普通体重（標準）', color: 'text-emerald-700 bg-emerald-100' };
    return { label: '肥満気味', color: 'text-amber-700 bg-amber-100' };
  };

  const status = bmi ? getStatus(bmi) : null;

  return (
    <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-lg border border-slate-100 w-full max-w-md space-y-6">
      <div className="text-center space-y-1">
        <h1 className="text-2xl font-extrabold text-slate-800">BMI計算ツール</h1>
        <p className="text-xs text-slate-500">身長と体重から肥満度を判定します</p>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-bold text-slate-700">身長</label>
        <div className="relative">
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder="170"
            className="w-full bg-slate-50 border-2 border-slate-200 focus:border-emerald-500 focus:bg-white focus:outline-none rounded-xl p-3.5 pr-12 text-lg font-bold text-slate-900 transition"
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">
            cm
          </span>
        </div>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-bold text-slate-700">体重</label>
        <div className="relative">
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="65"
            className="w-full bg-slate-50 border-2 border-slate-200 focus:border-emerald-500 focus:bg-white focus:outline-none rounded-xl p-3.5 pr-12 text-lg font-bold text-slate-900 transition"
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">
            kg
          </span>
        </div>
      </div>

      <div className="bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100 p-5 rounded-2xl text-center space-y-2">
        <p className="text-xs font-bold text-emerald-600 uppercase tracking-wider">あなたのBMI</p>
        <p className="text-4xl font-extrabold text-emerald-900">{bmi ? bmi : '--'}</p>
        {status && (
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${status.color}`}>
            {status.label}
          </span>
        )}
      </div>
    </div>
  );
}