import Redis from 'ioredis';
import { NextResponse } from 'next/server';

// 環境変数 REDIS_URL を使って接続
const redis = new Redis(process.env.REDIS_URL);

const HISTORY_KEY = 'calc_app_history';

// データベースから計算履歴を取得（GET）
export async function GET() {
  try {
    const rawList = await redis.lrange(HISTORY_KEY, 0, 9);
    const history = rawList.map((item) => JSON.parse(item));
    return NextResponse.json({ history });
  } catch (error) {
    console.error('Redis GET error:', error);
    return NextResponse.json({ history: [], error: '取得失敗' }, { status: 500 });
  }
}

// データベースに計算結果を保存（POST）
export async function POST(request) {
  try {
    const { text } = await request.json();
    if (!text) {
      return NextResponse.json({ error: 'データが空です' }, { status: 400 });
    }

    const newItem = {
      id: Date.now(),
      text,
      createdAt: new Date().toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' }),
    };

    // 文字列に変換してリストの先頭に追加し、最新10件だけ保持する
    await redis.lpush(HISTORY_KEY, JSON.stringify(newItem));
    await redis.ltrim(HISTORY_KEY, 0, 9);

    const rawList = await redis.lrange(HISTORY_KEY, 0, 9);
    const history = rawList.map((item) => JSON.parse(item));
    return NextResponse.json({ history });
  } catch (error) {
    console.error('Redis POST error:', error);
    return NextResponse.json({ error: '保存失敗' }, { status: 500 });
  }
}