# Implementation Tasks: MIA MVP

**Feature**: F001 - Multiple Intelligences Assessment
**Created**: 2025-12-12
**Sprint**: MVP Phase 1

---

## Task Overview

```
Total Tasks: 25
Estimated Time: 3-4 weeks
Priority: P0 (Critical) → P1 (High) → P2 (Medium)
```

---

## Phase 1: Foundation (Week 1)

### 🔧 Setup & Configuration

#### TASK-001: プロジェクト依存関係の追加
**Priority**: P0 | **Estimate**: 0.5h | **Status**: ⬜ Not Started

```bash
# Install dependencies
npm install react-router-dom recharts
npm install -D tailwindcss postcss autoprefixer @types/node
npx tailwindcss init -p
```

**Acceptance Criteria**:
- [ ] Tailwind CSS が設定されている
- [ ] React Router がインストールされている
- [ ] Recharts がインストールされている
- [ ] `npm run dev` が正常に動作する

---

#### TASK-002: ディレクトリ構造の作成
**Priority**: P0 | **Estimate**: 0.5h | **Status**: ⬜ Not Started

```
src/
├── types/
├── domain/
│   ├── intelligences/
│   ├── questions/
│   └── scoring/
├── hooks/
├── context/
├── components/
│   ├── ui/
│   ├── assessment/
│   ├── results/
│   └── layout/
├── pages/
├── services/
└── utils/
```

**Acceptance Criteria**:
- [ ] 上記ディレクトリ構造が作成されている
- [ ] 各ディレクトリに `index.ts` がある

---

#### TASK-003: Tailwind CSS 設定
**Priority**: P0 | **Estimate**: 1h | **Status**: ⬜ Not Started

**Files**:
- `tailwind.config.js` - カスタムカラー、フォント設定
- `src/index.css` - Tailwind directives

**Acceptance Criteria**:
- [ ] Tailwind のユーティリティクラスが動作する
- [ ] カスタムカラーパレットが定義されている
- [ ] レスポンシブブレークポイントが設定されている

---

### 📝 Type Definitions

#### TASK-004: TypeScript 型定義の作成
**Priority**: P0 | **Estimate**: 1h | **Status**: ⬜ Not Started

**Files**:
- `src/types/intelligence.ts`
- `src/types/question.ts`
- `src/types/assessment.ts`
- `src/types/result.ts`

**Acceptance Criteria**:
- [ ] `IntelligenceType` union type が定義されている
- [ ] `Question` interface が定義されている
- [ ] `AssessmentState` interface が定義されている
- [ ] `AssessmentResult` interface が定義されている

---

### 🧠 Domain Layer

#### TASK-005: 8つの知能タイプ定義
**Priority**: P0 | **Estimate**: 2h | **Status**: ⬜ Not Started

**File**: `src/domain/intelligences/definitions.ts`

**Content**:
- 8つの知能タイプの詳細定義
- 日本語/英語名
- 説明文
- 特徴リスト
- 適したキャリア
- 学習戦略

**Acceptance Criteria**:
- [ ] 8つすべての知能タイプが定義されている
- [ ] 各タイプに最低3つの特徴がある
- [ ] 各タイプに最低3つの学習戦略がある

---

#### TASK-006: 質問データの作成
**Priority**: P0 | **Estimate**: 3h | **Status**: ⬜ Not Started

**File**: `src/domain/questions/bank.ts`

**Content**:
- 40問の質問（8領域 × 5問）
- 各質問にID、テキスト、知能タイプを設定

**Sample Questions**:
```typescript
// 言語的知能
{ id: 'ling-01', type: 'linguistic', text: '本を読むのが好きだ' }
{ id: 'ling-02', type: 'linguistic', text: '言葉遊びやダジャレを楽しむ' }

// 論理数学的知能
{ id: 'logi-01', type: 'logical', text: '数字やパズルを解くのが好きだ' }
```

**Acceptance Criteria**:
- [ ] 40問すべてが作成されている
- [ ] 各知能タイプに5問ずつ割り当てられている
- [ ] 質問文が明確で回答しやすい

---

#### TASK-007: スコア計算ロジック
**Priority**: P0 | **Estimate**: 2h | **Status**: ⬜ Not Started

**Files**:
- `src/domain/scoring/calculator.ts`
- `src/domain/scoring/normalizer.ts`

**Functions**:
```typescript
calculateRawScores(answers: Answer[], questions: Question[]): RawScore[]
normalizeScores(rawScores: RawScore[]): NormalizedScore[]
rankScores(scores: NormalizedScore[]): RankedScore[]
identifyStrengths(scores: RankedScore[], topN: number): IntelligenceType[]
identifyGrowthAreas(scores: RankedScore[], bottomN: number): IntelligenceType[]
```

**Acceptance Criteria**:
- [ ] 正規化スコアが0-100の範囲
- [ ] ランキングが正しくソートされている
- [ ] 強み/弱みが正しく特定される
- [ ] ユニットテストがパスする

---

## Phase 2: Core Components (Week 2)

### 🎨 UI Components

#### TASK-008: 基本UIコンポーネント
**Priority**: P0 | **Estimate**: 2h | **Status**: ⬜ Not Started

**Files**:
- `src/components/ui/Button.tsx`
- `src/components/ui/Card.tsx`
- `src/components/ui/ProgressBar.tsx`
- `src/components/ui/Container.tsx`

**Acceptance Criteria**:
- [ ] Button に variant（primary, secondary, outline）がある
- [ ] Card にシャドウとパディングがある
- [ ] ProgressBar がアニメーションする
- [ ] すべてのコンポーネントがレスポンシブ

---

#### TASK-009: レイアウトコンポーネント
**Priority**: P1 | **Estimate**: 1h | **Status**: ⬜ Not Started

**Files**:
- `src/components/layout/Header.tsx`
- `src/components/layout/Footer.tsx`
- `src/components/layout/Layout.tsx`

**Acceptance Criteria**:
- [ ] Header にロゴとナビゲーションがある
- [ ] Footer にコピーライトがある
- [ ] Layout が全ページで共通使用される

---

#### TASK-010: 質問カードコンポーネント
**Priority**: P0 | **Estimate**: 2h | **Status**: ⬜ Not Started

**File**: `src/components/assessment/QuestionCard.tsx`

**Props**:
```typescript
interface QuestionCardProps {
  question: Question;
  selectedScore?: LikertScore;
  onAnswer: (score: LikertScore) => void;
}
```

**Acceptance Criteria**:
- [ ] 質問文が表示される
- [ ] 5段階のリッカート尺度が選択可能
- [ ] 選択済みの回答がハイライトされる
- [ ] モバイルでタップしやすい

---

#### TASK-011: リッカート尺度コンポーネント
**Priority**: P0 | **Estimate**: 1.5h | **Status**: ⬜ Not Started

**File**: `src/components/assessment/LikertScale.tsx`

**Features**:
- 5つの選択肢（1-5）
- ラベル表示（まったく当てはまらない〜とても当てはまる）
- キーボードアクセシビリティ

**Acceptance Criteria**:
- [ ] 5つの選択肢が横並び表示
- [ ] モバイルでは縦並びにレスポンシブ
- [ ] 選択時にアニメーション
- [ ] キーボード操作可能

---

#### TASK-012: レーダーチャートコンポーネント
**Priority**: P0 | **Estimate**: 3h | **Status**: ⬜ Not Started

**File**: `src/components/results/RadarChart.tsx`

**Props**:
```typescript
interface RadarChartProps {
  scores: IntelligenceScore[];
  size?: 'sm' | 'md' | 'lg';
  showLabels?: boolean;
  animated?: boolean;
}
```

**Acceptance Criteria**:
- [ ] 8つの軸がラベル付きで表示
- [ ] スコアに応じた形状が描画される
- [ ] アニメーションで表示される
- [ ] レスポンシブにサイズ調整

---

#### TASK-013: 知能カードコンポーネント
**Priority**: P1 | **Estimate**: 1.5h | **Status**: ⬜ Not Started

**File**: `src/components/results/IntelligenceCard.tsx`

**Features**:
- 知能タイプ名とアイコン
- スコア表示（バー or 数値）
- 展開して詳細説明を表示

**Acceptance Criteria**:
- [ ] アイコンとスコアが表示される
- [ ] クリックで詳細が展開される
- [ ] 強み/弱みで色分け

---

### 🔄 State Management

#### TASK-014: Assessment Context の作成
**Priority**: P0 | **Estimate**: 2h | **Status**: ⬜ Not Started

**File**: `src/context/AssessmentContext.tsx`

**State**:
```typescript
interface AssessmentState {
  status: 'idle' | 'in-progress' | 'completed';
  currentQuestionIndex: number;
  answers: Answer[];
  results: AssessmentResult | null;
}
```

**Actions**:
- `startAssessment()`
- `answerQuestion(questionId, score)`
- `goToPrevious()`
- `goToNext()`
- `completeAssessment()`
- `resetAssessment()`

**Acceptance Criteria**:
- [ ] Context Provider が作成されている
- [ ] useAssessment フックが作成されている
- [ ] すべてのアクションが正しく動作する

---

#### TASK-015: LocalStorage 永続化
**Priority**: P1 | **Estimate**: 1.5h | **Status**: ⬜ Not Started

**Files**:
- `src/services/storage.ts`
- `src/hooks/useLocalStorage.ts`

**Functions**:
```typescript
saveAssessmentProgress(state: AssessmentState): void
loadAssessmentProgress(): AssessmentState | null
saveAssessmentResult(result: AssessmentResult): void
loadAssessmentResults(): AssessmentResult[]
clearAll(): void
```

**Acceptance Criteria**:
- [ ] 進捗が自動保存される
- [ ] ブラウザを閉じても復元できる
- [ ] 結果が履歴として保存される

---

## Phase 3: Pages & Routing (Week 3)

### 📄 Pages

#### TASK-016: React Router 設定
**Priority**: P0 | **Estimate**: 1h | **Status**: ⬜ Not Started

**File**: `src/App.tsx`

**Routes**:
```
/           → HomePage
/assessment → AssessmentPage
/results    → ResultsPage
/results/:id → ResultsPage (特定の結果)
```

**Acceptance Criteria**:
- [ ] すべてのルートが動作する
- [ ] 404 ページが表示される
- [ ] ナビゲーションがスムーズ

---

#### TASK-017: ホームページ
**Priority**: P0 | **Estimate**: 2h | **Status**: ⬜ Not Started

**File**: `src/pages/HomePage.tsx`

**Sections**:
- ヒーローセクション（タイトル、説明、CTAボタン）
- 8つの知能の簡単な紹介
- 評価の流れ説明

**Acceptance Criteria**:
- [ ] 「診断を始める」ボタンが動作する
- [ ] 8つの知能アイコンが表示される
- [ ] モバイルでレスポンシブ

---

#### TASK-018: 評価ページ
**Priority**: P0 | **Estimate**: 3h | **Status**: ⬜ Not Started

**File**: `src/pages/AssessmentPage.tsx`

**Features**:
- プログレスバー
- 質問カード（現在の質問を表示）
- ナビゲーション（前へ/次へ）
- 回答の保存

**Acceptance Criteria**:
- [ ] 40問がすべて表示される
- [ ] 進捗バーが更新される
- [ ] 前後の質問に移動できる
- [ ] 回答が保持される

---

#### TASK-019: 結果ページ
**Priority**: P0 | **Estimate**: 3h | **Status**: ⬜ Not Started

**File**: `src/pages/ResultsPage.tsx`

**Features**:
- レーダーチャート
- 強みトップ3
- 成長機会トップ3
- 各知能の詳細カード
- 学習戦略の提案
- もう一度診断するボタン

**Acceptance Criteria**:
- [ ] レーダーチャートが正しく表示される
- [ ] 強み/弱みが強調される
- [ ] 各知能の詳細が見られる
- [ ] 再診断が可能

---

## Phase 4: Polish & Testing (Week 4)

### ✨ UX Improvements

#### TASK-020: アニメーション追加
**Priority**: P2 | **Estimate**: 2h | **Status**: ⬜ Not Started

**Features**:
- ページ遷移アニメーション
- 質問カードのスライドイン
- レーダーチャートの描画アニメーション
- ボタンのホバーエフェクト

**Acceptance Criteria**:
- [ ] 遷移がスムーズ
- [ ] 過度なアニメーションでない
- [ ] パフォーマンスに影響しない

---

#### TASK-021: レスポンシブ最適化
**Priority**: P1 | **Estimate**: 2h | **Status**: ⬜ Not Started

**Breakpoints**:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

**Acceptance Criteria**:
- [ ] すべてのページがモバイルで快適
- [ ] タッチ操作に最適化
- [ ] フォントサイズが適切

---

#### TASK-022: アクセシビリティ対応
**Priority**: P1 | **Estimate**: 2h | **Status**: ⬜ Not Started

**Features**:
- キーボードナビゲーション
- スクリーンリーダー対応（aria-label）
- 十分なコントラスト比
- フォーカス表示

**Acceptance Criteria**:
- [ ] Tab キーで操作可能
- [ ] スクリーンリーダーで読み上げ可能
- [ ] WCAG 2.1 AA 準拠

---

### 🧪 Testing

#### TASK-023: ユニットテスト
**Priority**: P1 | **Estimate**: 3h | **Status**: ⬜ Not Started

**Test Files**:
- `src/domain/scoring/calculator.test.ts`
- `src/domain/scoring/normalizer.test.ts`
- `src/hooks/useAssessment.test.ts`

**Acceptance Criteria**:
- [ ] スコア計算のテストがパス
- [ ] 正規化のテストがパス
- [ ] カバレッジ 80% 以上

---

#### TASK-024: コンポーネントテスト
**Priority**: P2 | **Estimate**: 2h | **Status**: ⬜ Not Started

**Test Files**:
- `src/components/assessment/QuestionCard.test.tsx`
- `src/components/results/RadarChart.test.tsx`

**Acceptance Criteria**:
- [ ] コンポーネントがレンダリングされる
- [ ] ユーザー操作が正しく動作する

---

#### TASK-025: E2E テスト
**Priority**: P2 | **Estimate**: 2h | **Status**: ⬜ Not Started

**Scenarios**:
1. ホームから評価開始
2. 40問すべて回答
3. 結果ページ表示確認
4. 再診断

**Acceptance Criteria**:
- [ ] 全フロー通過
- [ ] エラーなし

---

## Task Summary

| Phase | Tasks | Estimated Hours |
|-------|-------|-----------------|
| Phase 1: Foundation | TASK-001 〜 007 | 10h |
| Phase 2: Components | TASK-008 〜 015 | 14.5h |
| Phase 3: Pages | TASK-016 〜 019 | 9h |
| Phase 4: Polish | TASK-020 〜 025 | 13h |
| **Total** | **25 tasks** | **46.5h** |

---

## Dependencies

```
TASK-001 ─┬─▶ TASK-003 ─▶ TASK-008
          │
          └─▶ TASK-004 ─▶ TASK-005 ─▶ TASK-006
                      │
                      └─▶ TASK-007 ─▶ TASK-014

TASK-008 ─▶ TASK-010 ─▶ TASK-018
         │
         └─▶ TASK-012 ─▶ TASK-019

TASK-014 ─▶ TASK-015 ─▶ TASK-018
```

---

## Definition of Done

各タスク完了の基準:
- [ ] コードがレビュー済み
- [ ] TypeScript エラーなし
- [ ] 関連テストがパス
- [ ] レスポンシブ確認済み
- [ ] 機能が要件を満たしている
