# Technology Stack

**Project**: MIA (Multiple Intelligences Assessment)
**Last Updated**: 2025-12-12
**Status**: ✅ 決定済み

---

## Overview

MIAは、React + TypeScript + Vite を使用したモダンなSPA（Single Page Application）として構築されます。

## Technology Decisions

### Frontend Stack

| Aspect | Technology | Version | Rationale |
|--------|------------|---------|-----------|
| **Language** | TypeScript | 5.6.x | 型安全性、開発体験向上 |
| **UI Framework** | React | 18.3.x | コンポーネントベース、豊富なエコシステム |
| **Build Tool** | Vite | 6.0.x | 高速な開発サーバー、最適化されたビルド |
| **Styling** | TBD | - | Tailwind CSS or CSS Modules 検討中 |
| **Charts** | TBD | - | Chart.js or Recharts 検討中（レーダーチャート用） |

### State Management

| Aspect | Technology | Rationale |
|--------|------------|-----------|
| **Local State** | React useState/useReducer | シンプルな状態管理 |
| **Global State** | React Context or Zustand | 評価状態の管理（検討中） |

### Backend / Data Storage

| Aspect | Technology | Rationale |
|--------|------------|-----------|
| **Initial MVP** | LocalStorage | アカウント不要の評価用 |
| **Future** | Supabase or Firebase | ユーザー認証、データ永続化（Phase 2） |

### Testing

| Aspect | Technology | Rationale |
|--------|------------|-----------|
| **Unit Tests** | Vitest | Viteとの統合 |
| **Component Tests** | React Testing Library | ユーザー中心のテスト |
| **E2E Tests** | Playwright | ブラウザテスト（Phase 2） |

### Development Tools

| Tool | Purpose |
|------|---------|
| **ESLint** | コード品質 |
| **Prettier** | コードフォーマット |
| **TypeScript** | 型チェック |

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                     Presentation Layer                   │
│   React Components (Pages, UI Components)               │
├─────────────────────────────────────────────────────────┤
│                     Application Layer                    │
│   Custom Hooks, Context, State Management               │
├─────────────────────────────────────────────────────────┤
│                       Domain Layer                       │
│   Intelligence Types, Scoring Logic, Questions          │
├─────────────────────────────────────────────────────────┤
│                    Infrastructure Layer                  │
│   LocalStorage, API Clients (Future)                    │
└─────────────────────────────────────────────────────────┘
```

---

## Directory Structure

```
src/
├── components/          # 再利用可能なUIコンポーネント
│   ├── ui/             # 基本UI要素（Button, Card, etc.）
│   └── assessment/     # 評価関連コンポーネント
├── pages/              # ページコンポーネント
│   ├── Home/           # ホーム画面
│   ├── Assessment/     # 評価画面
│   └── Results/        # 結果画面
├── hooks/              # カスタムフック
├── context/            # React Context
├── domain/             # ドメインロジック
│   ├── intelligences/  # 知能タイプ定義
│   ├── questions/      # 質問データ
│   └── scoring/        # スコア計算ロジック
├── utils/              # ユーティリティ関数
├── types/              # TypeScript型定義
└── assets/             # 静的アセット
```

---

## Key Dependencies (To Add)

### Charts (Radar Chart)
- **recharts** or **chart.js + react-chartjs-2** - レーダーチャート描画

### Styling
- **tailwindcss** - ユーティリティファーストCSS
- **@tailwindcss/typography** - テキストスタイリング

### Routing
- **react-router-dom** - SPA ルーティング

### Icons
- **lucide-react** - アイコンライブラリ

---

## Development Workflow

1. `npm run dev` - 開発サーバー起動
2. `npm run build` - プロダクションビルド
3. `npm run preview` - ビルドプレビュー

---

## Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome for Android)

---

*Tech stack confirmed on 2025-12-12*
