# Architecture Decision Records (ADR)

**Project**: MIA
**Created**: 2025-12-12

---

## ADR-001: Use React with TypeScript for Frontend

**Date**: 2025-12-12
**Status**: ✅ Accepted

### Context
MIAはインタラクティブな評価体験を提供するWebアプリケーション。UIの状態管理が複雑で、型安全性が重要。

### Decision
React 18 + TypeScript を採用する。

### Rationale
- **コンポーネントベース**: 再利用可能なUI部品を構築しやすい
- **豊富なエコシステム**: チャートライブラリ等が充実
- **型安全性**: TypeScriptによりバグを早期発見
- **開発体験**: Hot Reloadによる高速な開発サイクル

### Consequences
- ✅ 開発効率の向上
- ✅ 保守性の向上
- ⚠️ 学習コスト（TypeScript未経験者の場合）

---

## ADR-002: Use Vite as Build Tool

**Date**: 2025-12-12
**Status**: ✅ Accepted

### Context
開発サーバーとプロダクションビルドのツールが必要。

### Decision
Vite 6 を採用する。

### Rationale
- **高速な開発サーバー**: ESM ネイティブで即座に起動
- **最適化されたビルド**: Rollupベースの効率的なバンドル
- **React統合**: `@vitejs/plugin-react` で簡単セットアップ
- **モダン**: 最新のWeb標準に対応

### Alternatives Considered
| Tool | Pros | Cons |
|------|------|------|
| Create React App | 簡単 | 遅い、非推奨傾向 |
| Next.js | SSR対応 | 今回は不要、オーバースペック |
| Webpack | 柔軟 | 設定が複雑 |

### Consequences
- ✅ 開発サーバー起動が1秒未満
- ✅ ビルド時間の短縮
- ✅ 設定がシンプル

---

## ADR-003: Use LocalStorage for MVP Data Persistence

**Date**: 2025-12-12
**Status**: ✅ Accepted

### Context
MVPでは評価の進捗と結果を保存する必要がある。バックエンド構築のコストを抑えたい。

### Decision
ブラウザの LocalStorage を使用してデータを永続化する。

### Rationale
- **サーバーレス**: バックエンド不要でMVPを高速にリリース
- **オフライン対応**: ネットワークなしでも動作
- **シンプル**: 追加の依存関係なし
- **匿名評価**: アカウント不要という要件に適合

### Constraints
- 容量制限: 5-10MB（十分）
- デバイス間同期不可（Phase 2で対応）
- ブラウザをクリアすると消失

### Migration Path
Phase 2 でユーザー認証を追加時に、StorageService インターフェースを維持しつつ、API経由のデータ保存に移行。

```typescript
// 抽象化されたインターフェース
interface StorageService {
  saveProgress(state: AssessmentState): Promise<void>;
  loadProgress(): Promise<AssessmentState | null>;
  saveResults(results: AssessmentResult): Promise<void>;
}

// MVP: LocalStorageを使用
class LocalStorageService implements StorageService { ... }

// Phase 2: APIを使用
class ApiStorageService implements StorageService { ... }
```

### Consequences
- ✅ MVPを高速にリリース可能
- ✅ バックエンドコスト削減
- ⚠️ デバイス間同期不可（Phase 2で対応）

---

## ADR-004: Use Recharts for Radar Chart Visualization

**Date**: 2025-12-12
**Status**: ✅ Accepted

### Context
8つの知能領域のスコアをレーダーチャート（スパイダーチャート）で可視化する必要がある。

### Decision
Recharts ライブラリを採用する。

### Rationale
- **React Native**: Reactコンポーネントとして自然に統合
- **レーダーチャート対応**: `<RadarChart>` コンポーネントあり
- **カスタマイズ性**: 色、ラベル、アニメーション等を柔軟に設定
- **レスポンシブ**: 自動的にサイズ調整
- **軽量**: バンドルサイズが比較的小さい

### Alternatives Considered
| Library | Pros | Cons |
|---------|------|------|
| Chart.js + react-chartjs-2 | 人気、ドキュメント豊富 | React統合がやや不自然 |
| Nivo | 美しいデザイン | バンドルサイズ大 |
| Victory | Reactネイティブ | APIがやや複雑 |
| D3.js | 最も柔軟 | 学習コスト高、低レベル |

### Consequences
- ✅ 美しいレーダーチャートを簡単に実装
- ✅ アニメーション対応
- ✅ レスポンシブ対応

---

## ADR-005: Use React Context + useReducer for State Management

**Date**: 2025-12-12
**Status**: ✅ Accepted

### Context
評価の進捗状態をアプリケーション全体で共有する必要がある。

### Decision
React Context と useReducer フックを組み合わせて状態管理を行う。

### Rationale
- **ビルトイン**: 追加ライブラリ不要
- **十分な機能**: 今回の規模では十分
- **予測可能**: Reducer パターンで状態遷移が明確
- **デバッグ容易**: 状態変更がアクション経由で追跡可能

### Alternatives Considered
| Library | Pros | Cons |
|---------|------|------|
| Redux | 強力、DevTools | オーバースペック、ボイラープレート多 |
| Zustand | シンプル、軽量 | 追加依存関係 |
| Jotai | アトミック | 学習コスト |
| Recoil | Facebook製 | メンテナンス不安 |

### Structure

```typescript
// Actions
type AssessmentAction =
  | { type: 'START_ASSESSMENT' }
  | { type: 'ANSWER_QUESTION'; questionId: string; score: LikertScore }
  | { type: 'GO_PREVIOUS' }
  | { type: 'COMPLETE_ASSESSMENT' }
  | { type: 'RESET_ASSESSMENT' };

// Reducer
function assessmentReducer(state: AssessmentState, action: AssessmentAction): AssessmentState {
  switch (action.type) {
    case 'START_ASSESSMENT':
      return { ...initialState, startedAt: new Date() };
    case 'ANSWER_QUESTION':
      return { ...state, answers: [...state.answers, { questionId: action.questionId, score: action.score }] };
    // ...
  }
}
```

### Consequences
- ✅ 依存関係を最小化
- ✅ 状態遷移が明確
- ⚠️ 大規模になった場合はZustandへの移行を検討

---

## ADR-006: Use Tailwind CSS for Styling

**Date**: 2025-12-12
**Status**: 🟡 Proposed

### Context
UIのスタイリング手法を決定する必要がある。

### Decision
Tailwind CSS を採用する。

### Rationale
- **ユーティリティファースト**: 一貫したデザインを高速に構築
- **レスポンシブ**: `sm:`, `md:`, `lg:` プレフィックスで簡単対応
- **カスタマイズ**: `tailwind.config.js` で色やスペーシングを統一
- **パージ**: 未使用クラスを自動削除、バンドルサイズ最小

### Alternatives Considered
| Approach | Pros | Cons |
|----------|------|------|
| CSS Modules | スコープ化 | 設計に時間がかかる |
| styled-components | コンポーネント指向 | ランタイムコスト |
| Vanilla CSS | シンプル | スケールしない |
| shadcn/ui | 美しいコンポーネント | Tailwind + Radix前提 |

### Consequences
- ✅ 開発速度向上
- ✅ 一貫したデザイン
- ⚠️ HTML がやや冗長になる

---

## ADR-007: Question Design - 5 Questions per Intelligence Type

**Date**: 2025-12-12
**Status**: ✅ Accepted

### Context
各知能領域に何問の質問を用意するか決定する必要がある。

### Decision
各知能領域に5問、合計40問（8領域 × 5問）とする。

### Rationale
- **所要時間**: 40問 × 15秒 = 10分（ユーザーの集中力を考慮）
- **信頼性**: 5問あれば統計的に意味のある評価が可能
- **バランス**: すべての領域を均等に評価
- **完了率**: 長すぎると離脱率が上がる

### Research Basis
- 多重知能診断の先行研究では、5-10問/領域が一般的
- リッカート尺度（5段階）との組み合わせで十分な分散を確保

### Scoring Formula
```
rawScore = sum(5 answers)  // 5-25
normalizedScore = ((rawScore - 5) / 20) * 100  // 0-100
```

### Consequences
- ✅ 10-15分で完了（目標達成）
- ✅ 全領域を均等に評価
- ⚠️ 詳細な分析には限界あり（Pro版で拡張問題を提供可能）

---

## ADR Index

| ADR | Title | Status |
|-----|-------|--------|
| ADR-001 | React + TypeScript | ✅ Accepted |
| ADR-002 | Vite as Build Tool | ✅ Accepted |
| ADR-003 | LocalStorage for MVP | ✅ Accepted |
| ADR-004 | Recharts for Visualization | ✅ Accepted |
| ADR-005 | React Context + useReducer | ✅ Accepted |
| ADR-006 | Tailwind CSS | 🟡 Proposed |
| ADR-007 | 5 Questions per Type | ✅ Accepted |
