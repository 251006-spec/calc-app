'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function CalculatorAppPage() {
  const [display, setDisplay] = useState('0');
  const [prevValue, setPrevValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);

  // 数字ボタン
  const handleNumber = (num) => {
    if (waitingForNewValue) {
      setDisplay(String(num));
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  // 演算子ボタン（+ - × ÷）
  const handleOperator = (nextOp) => {
    const inputValue = parseFloat(display);

    if (prevValue === null) {
      setPrevValue(inputValue);
    } else if (operator) {
      const result = calculate(prevValue, inputValue, operator);
      setDisplay(String(result));
      setPrevValue(result);
    }

    setWaitingForNewValue(true);
    setOperator(nextOp);
  };

  // 実際の計算処理
  const calculate = (a, b, op) => {
    if (op === '+') return a + b;
    if (op === '-') return a - b;
    if (op === '×') return a * b;
    if (op === '÷') return b === 0 ? 'エラー' : Number((a / b).toFixed(8));
    return b;
  };

  // イコール（=）
  const handleEqual = () => {
    if (!operator || prevValue === null) return;
    const inputValue = parseFloat(display);
    const result = calculate(prevValue, inputValue, operator);
    setDisplay(String(result));
    setPrevValue(null);
    setOperator(null);
    setWaitingForNewValue(true);
  };

  // クリア（C）
  const handleClear = () => {
    setDisplay('0');
    setPrevValue(null);
    setOperator(null);
    setWaitingForNewValue(false);
  };

  const buttons = [
    '7', '8', '9', '÷',
    '4', '5', '6', '×',
    '1', '2', '3', '-',
    'C', '0', '=', '+'
  ];

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4 space-y-6">
      {/* ナビゲーション */}
      <nav className="flex gap-3 bg-white p-2 rounded-xl shadow-sm">
        <Link href="/" className="px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 font-medium text-sm">
          割引・税込
        </Link>
        <Link href="/bmi" className="px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 font-medium text-sm">
          BMI計算
        </Link>
        <Link href="/dentaku" className="px-4 py-2 rounded-lg bg-purple-600 text-white font-medium text-sm">
          電卓
        </Link>
      </nav>

      {/* 電卓本体 */}
      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-xs space-y-4">
        <h1 className="text-xl font-bold text-gray-800 text-center">電卓</h1>

        {/* 液晶画面 */}
        <div className="bg-gray-900 text-white text-right text-3xl font-mono p-4 rounded-lg overflow-x-auto">
          {display}
        </div>

        {/* ボタングリッド */}
        <div className="grid grid-cols-4 gap-2">
          {buttons.map((btn) => (
            <button
              key={btn}
              type="button"
              onClick={() => {
                if (btn === 'C') handleClear();
                else if (btn === '=') handleEqual();
                else if (['+', '-', '×', '÷'].includes(btn)) handleOperator(btn);
                else handleNumber(btn);
              }}
              className={`py-3 rounded-lg font-bold text-lg transition ${
                btn === 'C'
                  ? 'bg-red-100 text-red-600 hover:bg-red-200'
                  : btn === '='
                  ? 'bg-purple-600 text-white hover:bg-purple-700'
                  : ['+', '-', '×', '÷'].includes(btn)
                  ? 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}