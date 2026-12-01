// 割引・税込計算
export function calculateTaxedPrice(price, discount, taxRate) {
  const p = Number(price) || 0;
  const d = Number(discount) || 0;
  const discounted = Math.floor(p * (1 - d / 100));
  return Math.floor(discounted * (1 + taxRate / 100));
}

// BMI計算
export function calculateBmi(heightCm, weightKg) {
  const h = Number(heightCm) / 100;
  const w = Number(weightKg);
  if (h <= 0 || w <= 0) return null;
  return (w / (h * h)).toFixed(1);
}

// 円→ドル換算
export function convertJpyToUsd(jpy, rate) {
  const amount = Number(jpy) || 0;
  if (!rate || amount <= 0) return '0.00';
  return (amount * rate).toFixed(2);
}