'use client';

import { useState, useEffect } from 'react';
import { convertJpyToUsd } from '../../utils/calc';

export default function CurrencyPage() {
  const [jpy, setJpy] = useState('');
  const [rate, setRate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Web APIから最新の為替レートを取得
  useEffect(() => {
    fetch('https://open.er-api.com/v6/latest/JPY')
      .then((res) => {
        if (!res.ok) throw new Error('通信エラー');
        return res.json();
      })
      .then((data) => {
        setRate(data.rates.USD);
        setLoading(false);
      })
      .catch(() => {
        setError('為替レートの取得に失敗しました');
        setLoading(false);
      });
  }, []);

  const usd = convertJpyToUsd(jpy, rate);

  return (
    <div>
      <div>
        <h1>日本円 → 米ドル換算</h1>
        <p>Web APIから最新レートを取得して計算します</p>
      </div>

      {loading && <p style={{ textAlign: 'center' }}>最新レートを取得中...</p>}
      {error && <p style={{ textAlign: 'center', color: '#e11d48' }}>{error}</p>}

      {rate && (
        <>
          <div style={{ textAlign: 'center', fontSize: '13px', color: '#475569' }}>
            現在のレート: 1円 = {rate} ドル（1ドル ≈ {Math.round(1 / rate)}円）
          </div>

          <div>
            <label htmlFor="jpy-input">日本円（JPY）</label>
            <div className="relative">
              <input
                id="jpy-input"
                type="number"
                value={jpy}
                onChange={(e) => setJpy(e.target.value)}
                placeholder="10000"
              />
              <span>円</span>
            </div>
          </div>

          <div className="from-blue-50">
            <p>換算結果（米ドル）</p>
            <p>${usd}</p>
          </div>
        </>
      )}
    </div>
  );
}