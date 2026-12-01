'use client';

import { useState, useEffect } from 'react';
import { calculateTaxedPrice } from '../utils/calc';

export default function HomePage() {
  const [price, setPrice] = useState('');
  const [discount, setDiscount] = useState('');
  const [taxRate, setTaxRate] = useState(10);
  const [history, setHistory] = useState([]);
  const [saving, setSaving] = useState(false);

  const finalPrice = calculateTaxedPrice(price, discount, taxRate);

  // 初回表示時にデータベースから履歴を取得
  useEffect(() => {
    fetch('/api/history')
      .then((res) => res.json())
      .then((data) => {
        if (data.history) setHistory(data.history);
      })
      .catch(() => {});
  }, []);

  // データベースへ計算結果を保存
  const handleSave = async () => {
    if (!price || Number(price) <= 0) return;
    setSaving(true);
    const text = `${Number(price).toLocaleString()}円 (${Number(discount) || 0}%OFF / 税${taxRate}%) → ${finalPrice.toLocaleString()}円`;

    try {
      const res = await fetch('/api/history', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      const data = await res.json();
      if (data.history) setHistory(data.history);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div>
        <h1>割引・税込計算</h1>
        <p>金額と割引率を入力してください</p>
      </div>

      <div>
        <label>元の金額</label>
        <div className="relative">
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="1000"
          />
          <span>円</span>
        </div>
      </div>

      <div>
        <label>割引率</label>
        <div className="relative">
          <input
            type="number"
            value={discount}
            onChange={(e) => setDiscount(e.target.value)}
            placeholder="20"
          />
          <span>% OFF</span>
        </div>
      </div>

      <div>
        <label>消費税率</label>
        <div className="grid-cols-2">
          <button
            type="button"
            onClick={() => setTaxRate(10)}
            className={taxRate === 10 ? 'bg-blue-600' : ''}
          >
            10%（標準）
          </button>
          <button
            type="button"
            onClick={() => setTaxRate(8)}
            className={taxRate === 8 ? 'bg-blue-600' : ''}
          >
            8%（軽減）
          </button>
        </div>
      </div>

      <div className="from-blue-50">
        <p>お支払い金額（税込）</p>
        <p>{finalPrice.toLocaleString()} 円</p>
      </div>

      {/* クラウドDB保存ボタン */}
      <button
        type="button"
        onClick={handleSave}
        disabled={saving || !price}
        style={{
          width: '100%',
          padding: '14px',
          borderRadius: '12px',
          border: 'none',
          backgroundColor: !price ? '#cbd5e1' : '#0f172a',
          color: '#ffffff',
          fontWeight: 'bold',
          fontSize: '15px',
          cursor: !price ? 'not-allowed' : 'pointer',
        }}
      >
        {saving ? '保存中...' : '計算結果をクラウドに保存'}
      </button>

      {/* データベースから取得した履歴一覧 */}
      <div style={{ marginTop: '8px', borderTop: '1px solid #e2e8f0', paddingTop: '16px' }}>
        <p style={{ fontSize: '13px', fontWeight: 'bold', color: '#475569', marginBottom: '8px' }}>
          クラウド保存履歴（別端末・再読込でも保持）
        </p>
        {history.length === 0 ? (
          <p style={{ fontSize: '12px', color: '#94a3b8', textAlign: 'center' }}>
            まだ保存された履歴はありません
          </p>
        ) : (
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {history.map((item) => (
              <li
                key={item.id}
                style={{
                  backgroundColor: '#f8fafc',
                  padding: '10px 12px',
                  borderRadius: '10px',
                  fontSize: '13px',
                  border: '1px solid #e2e8f0',
                }}
              >
                <div style={{ fontWeight: 'bold', color: '#1e293b' }}>{item.text}</div>
                <div style={{ fontSize: '11px', color: '#64748b', marginTop: '2px' }}>
                  {item.createdAt}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}