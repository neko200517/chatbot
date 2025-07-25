# チャットボットアプリ（LINE風UI）

このプロジェクトは、Next.js + TypeScript + Zustand + Tailwind CSS で構築されたLINE風チャットボットアプリです。

## 主な特徴

- ユーザーの入力にAIが自動応答
- LINEライクなデザイン（グリーン基調、吹き出しUI、スマホ枠）
- レスポンシブ対応（PCはスマホ枠、スマホは全画面）
- ローカルストレージに会話履歴を保存
- タイムスタンプ表示
- スクロールバー非表示
- サウンド通知（AI返信時のみ効果音再生）
- OpenAI APIはサーバーサイド経由で安全に利用
- importエイリアス（@/）で保守性向上

## サウンド通知について

- `public/sounds/notify.mp3` の効果音ファイルを同梱
- ユーザーが送信ボタンを押した直後、AIからの返信が来たタイミングでのみ効果音が鳴ります
- 画面リロードや履歴クリア時には鳴りません

## セットアップ手順

1. リポジトリをクローン
2. 依存パッケージをインストール

```bash
npm install
# または
yarn install
```

3. OpenAI APIキーを設定

プロジェクトルートに `.env.local` を作成し、以下のように記述してください。

```
OPENAI_API_KEY=sk-xxxxxxx
```

※ `.env.local` は `.gitignore` に含めてください。

4. 開発サーバーを起動

```bash
npm run dev
# または
yarn dev
```

5. ブラウザで [http://localhost:3000](http://localhost:3000) を開く

## 技術構成

- Next.js（App Router）
- TypeScript
- Zustand + persist
- Tailwind CSS
- lucide-react（アイコン）
- OpenAI API（/api/openai 経由）

## ディレクトリ構成（抜粋）

- `src/features/chat/` ... チャット機能（UI, hooks, store, types）
- `src/features/settings/` ... 設定機能
- `src/components/ui/` ... 汎用UI
- `src/lib/` ... クライアント用APIラッパー
- `public/sounds/notify.mp3` ... サウンド通知用効果音

## カスタマイズ例

- サウンドファイルを差し替える場合は `public/sounds/notify.mp3` を変更してください
- UIカラーやレイアウトは Tailwind CSS で柔軟に調整可能です

---

ご要望に応じてさらにカスタマイズ可能です。
