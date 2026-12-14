import { render, screen, fireEvent, act } from '@testing-library/react';
import { calculateTaxedPrice, calculateBmi, convertJpyToUsd } from '../utils/calc';
import HomePage from '../app/page';
import BmiPage from '../app/bmi/page';
import CalculatorAppPage from '../app/dentaku/page';

// 1. ロジックのテスト（純粋関数）
describe('計算ロジックの単体テスト', () => {
  test('1. 割引と消費税の計算が正しく行われる', () => {
    // 1000円の20%オフ(800円)に消費税10%で880円
    expect(calculateTaxedPrice(1000, 20, 10)).toBe(880);
  });

  test('2. BMIの計算が正しく行われる', () => {
    // 170cm, 65kg -> 22.5
    expect(calculateBmi(170, 65)).toBe('22.5');
  });

  test('3. 日本円から米ドルへの換算が正しく行われる', () => {
    // 10000円 × 0.0065 = 65.00ドル
    expect(convertJpyToUsd(10000, 0.0065)).toBe('65.00');
  });
});

// 2. 画面のテスト（表示・操作）
describe('画面表示とユーザー操作のテスト', () => {
  test('4. 割引・税込計算画面で金額を入力すると結果が更新される', async () => {
    await act(async () => {
      render(<HomePage />);
    });

    const priceInput = screen.getByPlaceholderText('1000');
    fireEvent.change(priceInput, { target: { value: '2000' } });
    // 2000円の10%税込 = 2,200 円
    expect(screen.getByText(/2,200/)).toBeInTheDocument();
  });

  test('5. BMI計算画面で身長と体重を入力するとBMIと判定が表示される', () => {
    render(<BmiPage />);
    fireEvent.change(screen.getByPlaceholderText('170'), { target: { value: '170' } });
    fireEvent.change(screen.getByPlaceholderText('65'), { target: { value: '65' } });
    expect(screen.getByText('22.5')).toBeInTheDocument();
    expect(screen.getByText('普通体重（標準）')).toBeInTheDocument();
  });

  test('6. 電卓画面で「7」「+」「8」「=」を押すと「15」が表示される', () => {
    render(<CalculatorAppPage />);
    fireEvent.click(screen.getByText('7'));
    fireEvent.click(screen.getByText('+'));
    fireEvent.click(screen.getByText('8'));
    fireEvent.click(screen.getByText('='));
    expect(screen.getByText('15')).toBeInTheDocument();
  });
});