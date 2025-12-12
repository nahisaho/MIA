# Feature: Multiple Intelligences Assessment (MIA)

**Feature ID**: F001
**Version**: 1.0
**Created**: 2025-12-12
**Status**: 📝 Requirements Definition

---

## 1. Overview

### 1.1 Feature Summary

ガードナーの多重知能理論（Multiple Intelligences Theory）に基づいて、学習者の8つの知能領域を評価し、個人の強みと成長機会を可視化するWebアプリケーション。

### 1.2 Background - 多重知能理論とは

ハワード・ガードナー（Howard Gardner）が1983年に提唱した理論で、人間の知能は単一のIQではなく、8つ（+1）の独立した知能領域で構成されるとする。

#### 8つの知能領域

| # | 知能タイプ | 英語名 | 説明 |
|---|-----------|--------|------|
| 1 | **言語的知能** | Linguistic | 言葉を効果的に使う能力（読む、書く、話す） |
| 2 | **論理数学的知能** | Logical-Mathematical | 論理的思考、数学的推論、問題解決能力 |
| 3 | **空間的知能** | Spatial | 視覚・空間的に世界を認識する能力 |
| 4 | **身体運動的知能** | Bodily-Kinesthetic | 身体を使って表現・問題解決する能力 |
| 5 | **音楽的知能** | Musical | 音楽のリズム、音程、音色を認識・創造する能力 |
| 6 | **対人的知能** | Interpersonal | 他者を理解し、効果的に関わる能力 |
| 7 | **内省的知能** | Intrapersonal | 自己を理解し、自己調整する能力 |
| 8 | **博物的知能** | Naturalistic | 自然界のパターンを認識・分類する能力 |

---

## 2. Problem Statement

### 2.1 現状の課題

1. **画一的な評価**: 従来のIQテストは言語・論理数学的知能に偏重
2. **強みの見落とし**: 他の知能領域での才能が見過ごされがち
3. **学習スタイルの不一致**: 自分に合った学習方法がわからない
4. **自己理解の不足**: 学習者が自身の強み・弱みを把握できていない

### 2.2 解決アプローチ

- 8つの知能領域を包括的に評価
- 視覚的なレーダーチャートで強み・弱みを可視化
- 各知能領域に適した学習戦略を提案
- 継続的な成長をトラッキング

---

## 3. Target Users

### 3.1 Primary User: 学習者（Self-Learner）

**Demographics**:
- **年齢層**: 中学生〜社会人（13歳〜65歳）
- **目的**: 自己理解、学習効率の向上
- **技術レベル**: 一般的なWebアプリ利用者

**Goals**:
- 自分の知能プロファイルを理解したい
- 強みを活かした学習方法を知りたい
- 弱みを補強する方法を学びたい

**Pain Points**:
- 自分に合った学習方法がわからない
- 努力しても成果が出ない分野がある
- 自分の潜在能力を把握できていない

### 3.2 Secondary User: 教育者（Educator）

**Demographics**:
- **役割**: 教師、塾講師、トレーナー
- **目的**: 学習者の特性に合わせた指導
- **技術レベル**: 基本的なPC操作

**Goals**:
- 学習者の知能プロファイルを把握
- 個別最適化された指導計画を立案
- クラス全体の傾向を分析

---

## 4. Functional Requirements (EARS Format)

### 4.1 Assessment System

#### REQ-001: 評価開始
```
WHEN a user starts an assessment,
the system SHALL present questions for all 8 intelligence domains
in a randomized order.
```

#### REQ-002: 質問形式
```
The system SHALL provide 5-10 questions per intelligence domain,
using a 5-point Likert scale (1: Strongly Disagree - 5: Strongly Agree).
```

#### REQ-003: 進捗表示
```
WHILE a user is taking an assessment,
the system SHALL display a progress indicator
showing the current question number and total questions.
```

#### REQ-004: 中断・再開
```
IF a user leaves the assessment before completion,
THEN the system SHALL save the progress
and allow resuming from where they left off.
```

### 4.2 Results & Visualization

#### REQ-005: スコア計算
```
WHEN an assessment is completed,
the system SHALL calculate normalized scores (0-100)
for each of the 8 intelligence domains.
```

#### REQ-006: レーダーチャート表示
```
WHEN displaying assessment results,
the system SHALL render an interactive radar chart
visualizing scores across all 8 intelligence domains.
```

#### REQ-007: 強み・弱み特定
```
The system SHALL identify the top 3 strengths (highest scores)
and top 3 growth opportunities (lowest scores)
from the assessment results.
```

#### REQ-008: 詳細説明
```
WHEN a user selects an intelligence domain in the results,
the system SHALL display:
- Domain description
- User's score with interpretation
- Recommended learning strategies
- Suitable career paths
```

### 4.3 Learning Recommendations

#### REQ-009: 学習戦略提案
```
WHEN results are displayed,
the system SHALL provide personalized learning strategies
based on the user's intelligence profile.
```

#### REQ-010: リソース推薦
```
WHERE external resources are available,
the system SHALL recommend relevant books, courses, or activities
for each intelligence domain.
```

### 4.4 User Management

#### REQ-011: アカウント不要の評価
```
The system SHALL allow users to take assessments
without creating an account (anonymous mode).
```

#### REQ-012: 結果保存（登録ユーザー）
```
WHERE a user has an account,
the system SHALL save assessment history
and allow tracking progress over time.
```

#### REQ-013: 結果共有
```
WHEN a user requests to share results,
the system SHALL generate a shareable link or downloadable PDF
containing the assessment summary.
```

### 4.5 Accessibility & UX

#### REQ-014: レスポンシブデザイン
```
The system SHALL be fully responsive
and usable on desktop, tablet, and mobile devices.
```

#### REQ-015: 多言語対応
```
The system SHALL support Japanese as the primary language,
with English as a secondary option.
```

#### REQ-016: アクセシビリティ
```
The system SHALL comply with WCAG 2.1 Level AA guidelines
for accessibility.
```

### 4.6 Error Handling

#### REQ-017: ネットワークエラー
```
IF a network error occurs during assessment,
THEN the system SHALL display a user-friendly error message
and retry automatically when connection is restored.
```

#### REQ-018: 無効な回答
```
IF a user attempts to submit without answering all questions,
THEN the system SHALL highlight unanswered questions
and prevent submission until complete.
```

---

## 5. Non-Functional Requirements

### 5.1 Performance

| Metric | Target |
|--------|--------|
| Initial Page Load | < 2 seconds |
| Question Transition | < 100ms |
| Results Calculation | < 1 second |
| Chart Rendering | < 500ms |

### 5.2 Scalability

- Support 1,000 concurrent users
- Handle 10,000 assessments per day

### 5.3 Security

- HTTPS only
- No PII stored for anonymous users
- Encrypted storage for registered users
- GDPR/個人情報保護法 compliance

### 5.4 Reliability

- 99.9% uptime
- Automatic failover
- Data backup every 24 hours

---

## 6. User Stories

### Epic 1: Assessment Experience

| ID | User Story | Priority |
|----|------------|----------|
| US-001 | 学習者として、アカウント登録なしで評価を受けたい | Must |
| US-002 | 学習者として、評価の進捗を確認しながら回答したい | Must |
| US-003 | 学習者として、途中で中断しても後から再開したい | Should |
| US-004 | 学習者として、質問に戻って回答を修正したい | Should |

### Epic 2: Results & Insights

| ID | User Story | Priority |
|----|------------|----------|
| US-005 | 学習者として、視覚的に自分の知能プロファイルを見たい | Must |
| US-006 | 学習者として、各知能領域の詳細説明を読みたい | Must |
| US-007 | 学習者として、自分に合った学習方法を知りたい | Must |
| US-008 | 学習者として、結果をPDFでダウンロードしたい | Could |

### Epic 3: Progress Tracking

| ID | User Story | Priority |
|----|------------|----------|
| US-009 | 登録ユーザーとして、過去の評価結果を見たい | Should |
| US-010 | 登録ユーザーとして、時間経過での成長を確認したい | Should |

---

## 7. Acceptance Criteria

### AC-001: Assessment Flow
- [ ] 全8領域の質問が表示される
- [ ] 進捗バーが正確に更新される
- [ ] 全質問に回答しないと送信できない
- [ ] 回答データが正しく保存される

### AC-002: Results Display
- [ ] レーダーチャートが正しく描画される
- [ ] スコアが0-100の範囲で正規化されている
- [ ] 強み/弱みトップ3が正確に特定される
- [ ] 各領域の説明が表示される

### AC-003: User Experience
- [ ] モバイルで快適に操作できる
- [ ] ページ読み込みが2秒以内
- [ ] エラー時に適切なメッセージが表示される

---

## 8. Out of Scope (v1.0)

以下は初期バージョンには含まれません：

- ❌ AIによる詳細なキャリア診断
- ❌ 教育者向けダッシュボード
- ❌ クラス/グループ分析機能
- ❌ 他のユーザーとの比較機能
- ❌ ゲーミフィケーション要素
- ❌ ネイティブモバイルアプリ

---

## 9. Glossary

| Term | Definition |
|------|------------|
| MI | Multiple Intelligences（多重知能） |
| Likert Scale | 5段階または7段階の評価尺度 |
| Radar Chart | 複数の変数を放射状に表示するグラフ |
| EARS | Easy Approach to Requirements Syntax |

---

## 10. References

- Gardner, H. (1983). *Frames of Mind: The Theory of Multiple Intelligences*
- Gardner, H. (2006). *Multiple Intelligences: New Horizons*
- WCAG 2.1 Guidelines: https://www.w3.org/WAI/WCAG21/quickref/

---

## Approval

| Role | Name | Date | Signature |
|------|------|------|-----------|
| Product Owner | | | |
| Tech Lead | | | |
| Stakeholder | | | |
