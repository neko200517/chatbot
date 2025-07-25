# チャットボットアプリ 実装まとめ

## 概要

- LINEライクなデザインのチャットボットアプリ。
- Next.js（App Router）、TypeScript、Zustand、Tailwind CSS、lucide-reactアイコンを使用。
- レスポンシブ対応：PCではスマホ実機風の枠、スマホでは全画面チャットUI。
- OpenAI APIはNext.jsのAPIルート（/api/openai）経由でサーバーサイドから呼び出し、APIキーはクライアントに公開されない。
- importエイリアス（@/）で管理しやすい構成。
- 型定義・hooks・ロジック・UIをfeatures配下で機能ごとに分離。

## 主なUI・デザイン

- 背景色は #4CC764 のグリーン単色。
- PCではグレーのベゼル・スピーカー・ホームバー付きのスマホ枠内にチャットウィンドウを表示。
- スマホではチャットウィンドウのみ全画面表示。
- ヘッダーはLINE Forest Green（#06C755）、白文字。
- 送信ボタンはSendアイコン（lucide-react）、LINEグリーン基調。
- ユーザーの吹き出しはLINEグリーン、AIはグレー。
- スクロールバーは非表示（スクロールは可能）。
- タイムスタンプ表示あり。
- AI返信時のみサウンド通知（public/sounds/notify.mp3、送信直後のみ再生）。

## 技術構成

- Next.js（App Router構成）
- Zustand + persistでチャット履歴をローカルストレージ保存
- Tailwind CSSでデザイン
- lucide-reactでアイコン
- API連携は/api/openai（サーバーサイドプロキシ）経由
- importエイリアス（@/）
- features配下で機能ごとにcomponents, hooks, store, typesを分離

### ディレクトリ例

- src/features/
  - chat/
    - components/
    - hooks/
    - store/
    - types/
    - index.ts
  - settings/
    - components/
    - hooks/
    - store/
    - index.ts
- src/components/ui/ ... 汎用UIコンポーネント
- src/lib/ ... クライアント用APIラッパー

## 主なカスタマイズ・工夫点

- Zustand persistのhydration検知でローディング表示
- レスポンシブでPC/スマホのUI切り替え
- スマホ枠はTailwindとdivで再現
- スクロールバー非表示のためのCSS追加
- 送信ボタンをアイコン化
- 吹き出し・ボタン・ヘッダーなどLINE公式カラーに準拠
- AI返信時のみサウンド通知（送信直後のみ効果音再生）
- APIキーはサーバーのみで管理し、クライアントからは見えない
- importエイリアス（@/）で保守性向上
- 型・ロジック・UIの責務分離（features配下で機能ごとに整理）

---

ご要望に応じてさらにカスタマイズ可能です。
