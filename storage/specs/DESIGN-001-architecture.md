# Architecture Design: MIA

**Design ID**: DESIGN-001
**Feature**: F001 - Multiple Intelligences Assessment
**Version**: 1.0
**Created**: 2025-12-12
**Status**: 📐 Design Phase

---

## 1. C4 Model

### 1.1 Level 1: System Context Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                         SYSTEM CONTEXT                               │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│    ┌──────────┐                              ┌──────────────────┐   │
│    │          │                              │                  │   │
│    │  学習者   │─────── 評価を受ける ────────▶│                  │   │
│    │ (Learner)│                              │       MIA        │   │
│    │          │◀─── 結果・学習提案を見る ────│  Web Application │   │
│    └──────────┘                              │                  │   │
│                                              │                  │   │
│    ┌──────────┐                              └──────────────────┘   │
│    │          │                                       │             │
│    │  教育者   │─────── 学習者の結果を見る ──────────────┘             │
│    │(Educator)│                                                     │
│    │          │                                                     │
│    └──────────┘                                                     │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

**Actors**:
- **学習者 (Learner)**: 多重知能評価を受け、結果を確認する
- **教育者 (Educator)**: 学習者の結果を閲覧（Phase 2）

**External Systems**: 
- なし（MVP時点）
- 将来: 認証サービス、データベース

---

### 1.2 Level 2: Container Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                        CONTAINER DIAGRAM                             │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │                    MIA Web Application                       │    │
│  │                   (React SPA on Vite)                        │    │
│  ├─────────────────────────────────────────────────────────────┤    │
│  │                                                              │    │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │    │
│  │  │   Pages     │  │ Components  │  │   Domain Logic      │  │    │
│  │  │             │  │             │  │                     │  │    │
│  │  │ • Home      │  │ • Question  │  │ • Scoring Engine    │  │    │
│  │  │ • Assess    │  │ • Progress  │  │ • Intelligence Defs │  │    │
│  │  │ • Results   │  │ • Radar     │  │ • Questions Bank    │  │    │
│  │  │             │  │ • Card      │  │ • Recommendations   │  │    │
│  │  └─────────────┘  └─────────────┘  └─────────────────────┘  │    │
│  │                                                              │    │
│  │  ┌─────────────────────────────────────────────────────────┐│    │
│  │  │                   State Management                       ││    │
│  │  │        (React Context + useReducer / Zustand)           ││    │
│  │  └─────────────────────────────────────────────────────────┘│    │
│  │                                                              │    │
│  │  ┌─────────────────────────────────────────────────────────┐│    │
│  │  │                    Local Storage                         ││    │
│  │  │           (Assessment Progress & Results)               ││    │
│  │  └─────────────────────────────────────────────────────────┘│    │
│  │                                                              │    │
│  └─────────────────────────────────────────────────────────────┘    │
│                                                                      │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │                 Static Hosting (Future)                      │    │
│  │          Vercel / Netlify / GitHub Pages                     │    │
│  └─────────────────────────────────────────────────────────────┘    │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

**Containers**:

| Container | Technology | Purpose |
|-----------|------------|---------|
| **Web Application** | React + TypeScript + Vite | SPA providing all user interactions |
| **Local Storage** | Browser LocalStorage | Persist assessment state & results |
| **Static Hosting** | Vercel/Netlify (Future) | Serve static assets |

---

### 1.3 Level 3: Component Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                       COMPONENT DIAGRAM                              │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  PAGES                                                              │
│  ┌─────────────┐  ┌─────────────────┐  ┌─────────────────────────┐  │
│  │  HomePage   │  │ AssessmentPage  │  │     ResultsPage         │  │
│  │             │  │                 │  │                         │  │
│  │ • Hero      │  │ • QuestionCard  │  │ • RadarChart            │  │
│  │ • StartBtn  │  │ • ProgressBar   │  │ • IntelligenceCards     │  │
│  │ • Features  │  │ • Navigation    │  │ • Recommendations       │  │
│  │             │  │ • AnswerOptions │  │ • ShareButtons          │  │
│  └──────┬──────┘  └────────┬────────┘  └────────────┬────────────┘  │
│         │                  │                        │               │
│         └──────────────────┼────────────────────────┘               │
│                            │                                        │
│                            ▼                                        │
│  STATE MANAGEMENT                                                   │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                   AssessmentContext                          │   │
│  │                                                              │   │
│  │  state: {                                                    │   │
│  │    currentQuestion: number                                   │   │
│  │    answers: Map<questionId, score>                           │   │
│  │    isComplete: boolean                                       │   │
│  │    results: IntelligenceScores | null                        │   │
│  │  }                                                           │   │
│  │                                                              │   │
│  │  actions: startAssessment, answerQuestion, calculateResults  │   │
│  └──────────────────────────────────────────────────────────────┘   │
│                            │                                        │
│                            ▼                                        │
│  DOMAIN LAYER                                                       │
│  ┌──────────────┐  ┌──────────────┐  ┌────────────────────────┐    │
│  │ Intelligence │  │   Question   │  │    ScoringEngine       │    │
│  │   Types      │  │    Bank      │  │                        │    │
│  │              │  │              │  │ • calculateScores()    │    │
│  │ 8 domains    │  │ 40 questions │  │ • normalizeScores()    │    │
│  │ definitions  │  │ with mapping │  │ • identifyStrengths()  │    │
│  └──────────────┘  └──────────────┘  └────────────────────────┘    │
│                                                                      │
│  INFRASTRUCTURE                                                      │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                   StorageService                             │   │
│  │                                                              │   │
│  │  • saveProgress(state)                                       │   │
│  │  • loadProgress(): state | null                              │   │
│  │  • saveResults(results)                                      │   │
│  │  • clearAll()                                                │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 2. Data Models

### 2.1 Intelligence Type

```typescript
// 8つの知能タイプ
type IntelligenceType =
  | 'linguistic'        // 言語的知能
  | 'logical'           // 論理数学的知能
  | 'spatial'           // 空間的知能
  | 'bodily'            // 身体運動的知能
  | 'musical'           // 音楽的知能
  | 'interpersonal'     // 対人的知能
  | 'intrapersonal'     // 内省的知能
  | 'naturalistic';     // 博物的知能

interface IntelligenceDefinition {
  type: IntelligenceType;
  nameJa: string;           // 日本語名
  nameEn: string;           // 英語名
  description: string;      // 説明
  icon: string;             // アイコン識別子
  color: string;            // テーマカラー
  characteristics: string[]; // 特徴
  careers: string[];        // 適した職業
  learningStrategies: string[]; // 学習戦略
}
```

### 2.2 Question

```typescript
interface Question {
  id: string;                    // 一意ID (e.g., "q-linguistic-01")
  intelligenceType: IntelligenceType;
  textJa: string;                // 質問文（日本語）
  textEn?: string;               // 質問文（英語）
  order: number;                 // 表示順
}

// リッカート尺度の回答
type LikertScore = 1 | 2 | 3 | 4 | 5;
// 1: まったく当てはまらない
// 2: あまり当てはまらない
// 3: どちらともいえない
// 4: やや当てはまる
// 5: とても当てはまる
```

### 2.3 Assessment State

```typescript
interface Answer {
  questionId: string;
  score: LikertScore;
  timestamp: Date;
}

interface AssessmentState {
  sessionId: string;             // セッション識別子
  startedAt: Date;
  currentQuestionIndex: number;
  answers: Answer[];
  isComplete: boolean;
  completedAt?: Date;
}
```

### 2.4 Results

```typescript
interface IntelligenceScore {
  type: IntelligenceType;
  rawScore: number;      // 5-25 (5問 × 1-5点)
  normalizedScore: number; // 0-100
  rank: number;          // 1-8 (順位)
}

interface AssessmentResult {
  sessionId: string;
  completedAt: Date;
  scores: IntelligenceScore[];
  strengths: IntelligenceType[];     // Top 3
  growthAreas: IntelligenceType[];   // Bottom 3
  duration: number;                   // 所要時間(秒)
}
```

---

## 3. Screen Flow (Wireframe)

```
┌─────────────────────────────────────────────────────────────────────┐
│                         SCREEN FLOW                                  │
└─────────────────────────────────────────────────────────────────────┘

  ┌───────────────┐
  │   HomePage    │
  │               │
  │ [診断を始める] │──────────────────────────────────┐
  └───────────────┘                                   │
                                                      ▼
                                         ┌────────────────────────┐
                                         │   AssessmentPage       │
                                         │                        │
                                         │ ┌────────────────────┐ │
                                         │ │ Progress: 1/40     │ │
                                         │ └────────────────────┘ │
                                         │                        │
                                         │ ┌────────────────────┐ │
                                         │ │ Question Card      │ │
                                         │ │                    │ │
                                         │ │ "本を読むのが好きだ"│ │
                                         │ │                    │ │
                                         │ │ ○ 1 ○ 2 ○ 3 ○ 4 ○ 5│ │
                                         │ └────────────────────┘ │
                                         │                        │
                                         │   [← 戻る] [次へ →]    │
                                         └───────────┬────────────┘
                                                     │
                                                     │ (40問完了後)
                                                     ▼
                                         ┌────────────────────────┐
                                         │    ResultsPage         │
                                         │                        │
                                         │ ┌────────────────────┐ │
                                         │ │   Radar Chart      │ │
                                         │ │      ⬡             │ │
                                         │ └────────────────────┘ │
                                         │                        │
                                         │ 🏆 あなたの強み:       │
                                         │ 1. 言語的知能 (85)     │
                                         │ 2. 対人的知能 (78)     │
                                         │ 3. 音楽的知能 (72)     │
                                         │                        │
                                         │ 📈 成長の機会:         │
                                         │ 1. 空間的知能 (45)     │
                                         │                        │
                                         │ [詳細を見る] [共有]    │
                                         │ [もう一度診断する]     │
                                         └────────────────────────┘
```

---

## 4. Directory Structure (Implementation)

```
src/
├── main.tsx                    # Entry point
├── App.tsx                     # Root component with routing
├── index.css                   # Global styles
│
├── types/                      # TypeScript type definitions
│   ├── intelligence.ts         # IntelligenceType, IntelligenceDefinition
│   ├── question.ts             # Question, LikertScore
│   ├── assessment.ts           # AssessmentState, Answer
│   └── result.ts               # IntelligenceScore, AssessmentResult
│
├── domain/                     # Business logic (pure functions)
│   ├── intelligences/
│   │   ├── definitions.ts      # 8 intelligence definitions
│   │   └── index.ts
│   ├── questions/
│   │   ├── bank.ts             # 40 questions data
│   │   └── index.ts
│   └── scoring/
│       ├── calculator.ts       # Score calculation logic
│       ├── normalizer.ts       # Score normalization
│       └── index.ts
│
├── hooks/                      # Custom React hooks
│   ├── useAssessment.ts        # Assessment state management
│   ├── useLocalStorage.ts      # LocalStorage wrapper
│   └── useResults.ts           # Results computation
│
├── context/                    # React Context
│   └── AssessmentContext.tsx   # Global assessment state
│
├── components/                 # React components
│   ├── ui/                     # Generic UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── ProgressBar.tsx
│   │   └── index.ts
│   ├── assessment/             # Assessment-specific components
│   │   ├── QuestionCard.tsx
│   │   ├── LikertScale.tsx
│   │   ├── NavigationButtons.tsx
│   │   └── index.ts
│   ├── results/                # Results-specific components
│   │   ├── RadarChart.tsx
│   │   ├── IntelligenceCard.tsx
│   │   ├── StrengthsList.tsx
│   │   ├── RecommendationCard.tsx
│   │   └── index.ts
│   └── layout/                 # Layout components
│       ├── Header.tsx
│       ├── Footer.tsx
│       └── index.ts
│
├── pages/                      # Page components
│   ├── HomePage.tsx
│   ├── AssessmentPage.tsx
│   ├── ResultsPage.tsx
│   └── index.ts
│
├── services/                   # Infrastructure services
│   └── storage.ts              # LocalStorage operations
│
└── utils/                      # Utility functions
    ├── shuffle.ts              # Array shuffling
    └── format.ts               # Formatting helpers
```

---

## 5. Key Algorithms

### 5.1 Score Calculation

```typescript
function calculateScores(answers: Answer[], questions: Question[]): IntelligenceScore[] {
  // 1. 知能タイプごとにグループ化
  const groupedByType = groupBy(answers, (a) => 
    questions.find(q => q.id === a.questionId)?.intelligenceType
  );
  
  // 2. 各タイプの合計スコアを計算
  const rawScores = Object.entries(groupedByType).map(([type, typeAnswers]) => ({
    type: type as IntelligenceType,
    rawScore: sum(typeAnswers.map(a => a.score)), // 5-25
  }));
  
  // 3. 正規化 (0-100)
  const normalizedScores = rawScores.map(s => ({
    ...s,
    normalizedScore: Math.round(((s.rawScore - 5) / 20) * 100),
  }));
  
  // 4. ランク付け
  const ranked = sortBy(normalizedScores, 'normalizedScore', 'desc')
    .map((s, i) => ({ ...s, rank: i + 1 }));
  
  return ranked;
}
```

### 5.2 Question Shuffling

```typescript
function prepareQuestions(allQuestions: Question[]): Question[] {
  // 知能タイプごとにグループ化
  const byType = groupBy(allQuestions, 'intelligenceType');
  
  // 各タイプ内でシャッフル
  const shuffledByType = Object.values(byType).map(qs => shuffle(qs));
  
  // インターリーブ（交互に配置）して偏りを防ぐ
  return interleave(...shuffledByType);
}
```

---

## 6. State Management Flow

```
┌─────────────────────────────────────────────────────────────────────┐
│                    STATE MANAGEMENT FLOW                             │
└─────────────────────────────────────────────────────────────────────┘

User Action          Dispatch              Reducer               State
─────────────────────────────────────────────────────────────────────
                                                                
[Start Assessment] ──▶ START_ASSESSMENT ──▶ {                   
                                             currentIndex: 0,   
                                             answers: [],       
                                             isComplete: false  
                                           }                    
                                                                
[Select Answer] ────▶ ANSWER_QUESTION ───▶ {                    
                       { questionId,         answers: [...,     
                         score }             { questionId,      
                                               score }],        
                                             currentIndex: +1   
                                           }                    
                                                                
[Complete All] ─────▶ COMPLETE_ASSESSMENT ▶ {                   
                                             isComplete: true,  
                                             results: {...}     
                                           }                    
                                                                
[Restart] ──────────▶ RESET_ASSESSMENT ──▶ initial state        
```

---

## 7. API Contract (Future)

MVP ではAPIは不要（LocalStorage使用）。Phase 2 以降のAPI設計:

```typescript
// POST /api/assessments
interface CreateAssessmentRequest {
  userId?: string;  // Optional for anonymous
}
interface CreateAssessmentResponse {
  sessionId: string;
  questions: Question[];
}

// PUT /api/assessments/:sessionId/answers
interface SubmitAnswerRequest {
  questionId: string;
  score: LikertScore;
}

// POST /api/assessments/:sessionId/complete
interface CompleteAssessmentResponse {
  results: AssessmentResult;
  shareableUrl: string;
}

// GET /api/assessments/:sessionId/results
interface GetResultsResponse {
  results: AssessmentResult;
}
```

---

## 8. Traceability Matrix

| Requirement | Component | Test |
|-------------|-----------|------|
| REQ-001 (評価開始) | AssessmentPage, useAssessment | test-assessment-flow |
| REQ-002 (質問形式) | LikertScale, QuestionCard | test-likert-scale |
| REQ-003 (進捗表示) | ProgressBar | test-progress-bar |
| REQ-004 (中断・再開) | StorageService, useLocalStorage | test-persistence |
| REQ-005 (スコア計算) | scoring/calculator | test-scoring |
| REQ-006 (レーダーチャート) | RadarChart | test-radar-chart |
| REQ-007 (強み・弱み) | scoring/calculator | test-ranking |

---

## Approval

| Role | Name | Date | Signature |
|------|------|------|-----------|
| Architect | | | |
| Tech Lead | | | |
