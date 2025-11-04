# トランプ神経衰弱ゲーム (TypeScript + React + Storybook)

React 18とTypeScriptで構築されたトランプの神経衰弱ゲームです。機能別のモジュラーアーキテクチャを採用しています。

## デモプレイ
https://yunbow.github.io/react-game-trump-memory/demo/

## 主要機能

### 操作方法
- **カードクリック**: カードをめくる
- **リセットボタン**: ゲームを最初からやり直す
- **もう一度プレイ**: ゲーム完了後に新しいゲームを開始

### ゲーム機能
- 52枚のトランプカードを使用した神経衰弱ゲーム
- カードのペアマッチング（同じ数字のカード）
- ゲーム時間の計測とタイマー表示
- マッチしたペア数のカウント表示
- ゲーム完了時の祝福メッセージ
- レスポンシブデザイン（デスクトップ: 8×7グリッド、モバイル: 6×9グリッド）

## 技術スタック

- **React 18** - UIライブラリ
- **TypeScript** - プログラミング言語
- **Storybook 7** - コンポーネント開発・ドキュメント
- **CSS Modules** - スタイリング
- **Vite** - ビルドツール

## プロジェクト構造

```
src/
├── features/                    # 機能別モジュール
│   └── memory-game/             # 神経衰弱ゲーム機能
│       ├── components/          # 機能専用コンポーネント
│       │   ├── Card/            # トランプカードコンポーネント
│       │   ├── GameBoard/       # カードボード全体
│       │   ├── GameInfo/        # ゲーム情報（タイマー・スコア）
│       │   └── CompletionModal/ # ゲーム完了モーダル
│       ├── TrumpMemoryGame/     # 機能ルートコンポーネント
│       ├── useMemoryGame.ts     # ゲームロジックフック
│       ├── useTimer.ts          # タイマー機能フック
│       └── types.ts             # 機能固有の型定義
├── components/                  # 共通UIコンポーネント
│   ├── Button/                  # 操作ボタン
│   └── Text/                    # テキスト表示
├── stories/                     # Storybook用ストーリー
├── Config.ts                    # ゲーム設定値
├── App.tsx                      # メインアプリ
└── main.tsx                     # エントリーポイント
```

## スクリプト

```bash
# セットアップ
npm install

# 開発サーバー起動
npm run dev

# ビルド
npm run build

# プレビュー
npm run preview

# Storybook起動
npm run storybook

# Storybook ビルド
npm run build-storybook
```

## ライセンス

MIT License