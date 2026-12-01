# マルチ計算ツール（割引・BMI・電卓・ドル換算）

日常生活や買い物で使える4種類の計算機能（割引・税込計算、BMI計算、四則演算電卓、リアルタイム為替換算）を備えたWebアプリケーションです。計算結果をクラウドデータベースに保存し、再読み込みや別の端末からでも履歴を確認できます。

## 使った技術・サービス

* **フロントエンド / フレームワーク**: Next.js (App Router), React, JavaScript, CSS
* **外部 Web API**: ExchangeRate-API (`open.er-api.com`) ※リアルタイムのドル円レート取得に使用
* **データベース**: Vercel Marketplace (Upstash Redis) ※計算履歴の永続化に使用
* **テスト**: Jest, React Testing Library
* **CI/CD・ホスティング**: GitHub Actions (Lint / Test / Build の自動実行), Vercel

## 設計の工夫

1. **計算ロジックの分離と単体テストの実現**
   画面コンポーネントから純粋な計算処理（`utils/calc.js`）を切り出すことで、UIに依存しない単体テストを書きやすくし、保守性を高めました。
2. **サーバーサイド（Route Handlers）経由での安全なDB通信**
   データベースの接続URLやトークンをクライアント側に露出させないよう、Next.js の API Route（`app/api/history/route.js`）を経由してサーバー側で環境変数を読み込み、データの読み書きを行う設計にしました。
3. **共通レイアウトとレスポンシブなUI設計**
   全ページ共通のタブ型ナビゲーション（`Navbar.js`）を `layout.js` に配置し、現在開いているページが視覚的に分かるようにしました。スマートフォンでも押しやすいボタンサイズと余白を確保しています。
4. **GitHub Actions による品質担保**
   `main` ブランチへのプッシュおよびプルリクエスト時に `npm run lint`・`npm test`・`npm run build` を自動実行し、動作不良やビルドエラーが混入しない仕組みを構築しました。