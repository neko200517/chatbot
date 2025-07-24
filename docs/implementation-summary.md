# チャットボットアプリ 実装まとめ

## 概要

- LINEライクなデザインのチャットボットアプリ。
- Next.js（App Router）、TypeScript、Zustand、Tailwind CSS、lucide-reactアイコンを使用。
- レスポンシブ対応：PCではスマホ実機風の枠、スマホでは全画面チャットUI。

## 主なUI・デザイン

- 背景色は #4CC764 のグリーン単色。
- PCではグレーのベゼル・スピーカー・ホームバー付きのスマホ枠内にチャットウィンドウを表示。
- スマホではチャットウィンドウのみ全画面表示。
- ヘッダーはLINE Forest Green（#06C755）、白文字。
- 送信ボタンはSendアイコン（lucide-react）、LINEグリーン基調。
- ユーザーの吹き出しはLINEグリーン、AIはグレー。
- スクロールバーは非表示（スクロールは可能）。
- タイムスタンプ表示あり。

## 技術構成

- Next.js（App Router構成）
- Zustand + persistでチャット履歴をローカルストレージ保存
- Tailwind CSSでデザイン
- lucide-reactでアイコン

## 主なカスタマイズ・工夫点

- Zustand persistのhydration検知でローディング表示
- レスポンシブでPC/スマホのUI切り替え
- スマホ枠はTailwindとdivで再現
- スクロールバー非表示のためのCSS追加
- 送信ボタンをアイコン化
- 吹き出し・ボタン・ヘッダーなどLINE公式カラーに準拠

---

ご要望に応じてさらにカスタマイズ可能です。
