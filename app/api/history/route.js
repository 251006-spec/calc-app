import { Redis } from '@upstash/redis';
import { NextResponse } from 'next/server';

// 環境変数（UPSTASH_REDIS_REST_URL / TOKEN または KV_REST_API_URL / TOKEN）を自動読み込み
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN,
});

const HISTORY_KEY = 'calc_app_history';

// データベースから計算履歴を取得（GET）
export async function GET() {
  try {
    const history = (await redis.lrange(HISTORY_KEY, 0, 9)) || [];
    return NextResponse.json({ history });
  } catch (error) {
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

    // リストの先頭に追加し、最新10件だけ保持する
    await redis.lpush(HISTORY_KEY, newItem);
    await redis.ltrim(HISTORY_KEY, 0, 9);

    const history = await redis.lrange(HISTORY_KEY, 0, 9);
    return NextResponse.json({ history });
  } catch (error) {
    return NextResponse.json({ error: '保存失敗' }, { status: 500 });
  }
}