'use client';

import { useState } from 'react';

export default function CalculatorAppPage() {
  const [display, setDisplay] = useState('0');
  const [prevValue, setPrevValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);

  const handleNumber = (num) => {
    if (waitingForNewValue) {
      setDisplay(String(num));
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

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

  const calculate = (a, b, op) => {
    if (op === '+') return a + b;
    if (op === '-') return a - b;
    if (op === '×') return a * b;
    if (op === '÷') return b === 0 ? 'エラー' : Number((a / b).toFixed(8));
    return b;
  };

  const handleEqual = () => {
    if (!operator || prevValue === null) return;
    const inputValue = parseFloat(display);
    const result = calculate(prevValue, inputValue, operator);
    setDisplay(String(result));
    setPrevValue(null);
    setOperator(null);
    setWaitingForNewValue(true);
  };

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
    <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-lg border border-slate-100 w-full max-w-md space-y-5">
      <div className="text-center space-y-1">
        <h1 className="text-2xl font-extrabold text-slate-800">電卓</h1>
        <p className="text-xs text-slate-500">四則演算に対応しています</p>
      </div>

      {/* 液晶画面 */}
      <div className="bg-slate-900 text-white text-right text-4xl font-mono p-5 rounded-2xl shadow-inner overflow-x-auto tracking-wider">
        {display}
      </div>

      {/* ボタングリッド */}
      <div className="grid grid-cols-4 gap-3">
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
            className={`py-4 rounded-2xl font-extrabold text-xl transition active:scale-95 ${
              btn === 'C'
                ? 'bg-rose-100 text-rose-600 hover:bg-rose-200'
                : btn === '='
                ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-md'
                : ['+', '-', '×', '÷'].includes(btn)
                ? 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'
                : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
            }`}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}