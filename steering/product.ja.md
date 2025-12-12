# Product Context

**Project**: MIA (Multiple Intelligences Assessment)
**Last Updated**: 2025-12-12
**Version**: 1.0

---

## Product Vision

**Vision Statement**: すべての人が自分の多様な知能を理解し、その強みを活かして学び、成長できる世界を実現する

> MIAは、ハワード・ガードナーの多重知能理論に基づき、従来のIQテストでは測れない人間の多様な知能を可視化します。言語、論理数学、空間、身体運動、音楽、対人、内省、博物の8つの知能領域を包括的に評価し、個人の強みと成長機会を明らかにします。

**Mission**: 科学的に裏付けられた多重知能評価を、誰もがアクセスしやすいWebアプリとして提供する

> シンプルで直感的なUIと視覚的なレーダーチャートにより、自己理解を深め、自分に最適な学習戦略を発見できるようにします。

---

## Product Overview

### What is MIA?

**MIA（Multiple Intelligences Assessment）**は、ガードナーの多重知能理論に基づいた学習者能力評価Webアプリケーションです。

> MIAは、従来のIQテストの限界を克服するために設計されました。人間の知能は単一の数値で測れるものではなく、8つの異なる領域で構成されています。MIAは各領域を個別に評価し、学習者が自分の「知能プロファイル」を理解できるようにします。
>
> アカウント登録なしで評価を受けることができ、結果は美しいレーダーチャートで可視化されます。各知能領域に適した学習戦略や、強みを活かせるキャリアパスの提案も行います。
>
> 教育現場での活用を想定し、個別最適化された学習支援を実現します。

### Problem Statement

**Problem**: 従来の知能評価は言語・論理数学的知能に偏重しており、人間の多様な才能を見落としている

> - 学習者が自分の強みを把握できず、効果的な学習方法がわからない
> - 画一的な教育により、特定の知能領域での才能が埋もれてしまう
> - 自己理解の不足により、キャリア選択や学習計画が最適化されていない

### Solution

**Solution**: 8つの知能領域を包括的に評価し、視覚的に可視化することで、個人の強みと成長機会を明確にする

> - インタラクティブなレーダーチャートによる直感的な結果表示
> - 各知能領域に最適化された学習戦略の提案
> - アカウント不要で気軽に評価を開始できるアクセシビリティ
> - 継続的な成長をトラッキングする機能（登録ユーザー向け）

---

## Target Users

### Primary Users

#### User Persona 1: 自己成長を目指す学習者（Self-Learner）

**Demographics**:

- **Role**: 学生、社会人、生涯学習者
- **Age Range**: 13歳〜65歳
- **Technical Level**: 一般的なWebアプリ利用者

**Goals**:

- 自分の知能プロファイルを客観的に理解したい
- 強みを活かした効率的な学習方法を見つけたい
- 弱みを補強するための具体的なアドバイスが欲しい

**Pain Points**:

- 従来のIQテストでは自分の才能が正確に測れないと感じる
- 努力しても成果が出ない分野があり、原因がわからない
- 自分に合った学習スタイルがわからない

**Use Cases**:

- 新しいスキルを学ぶ前に、自分の強みを確認する
- 進路選択やキャリアチェンジの参考にする
- 定期的に評価を受けて成長を確認する

---

#### User Persona 2: 教育者（Educator）

**Demographics**:

- **Role**: 教師、塾講師、企業トレーナー
- **Organization Size**: 個人〜大規模教育機関
- **Technical Level**: 基本的なPC・タブレット操作

**Goals**:

- 学習者一人ひとりの特性を理解したい
- 個別最適化された指導計画を立てたい

**Pain Points**:

- 生徒の得意・不得意を把握するのに時間がかかる
- 画一的な指導では効果が出ない生徒がいる

**Use Cases**:

- 新学期に生徒の知能プロファイルを把握する
- 指導方法のカスタマイズに活用する

---

### Secondary Users

- **保護者**: 子どもの強みを理解し、適切なサポートを行いたい
- **キャリアカウンセラー**: クライアントの適性を把握し、キャリアアドバイスに活用

---

## Market & Business Context

### Market Opportunity

**Market Size**: EdTech市場（日本国内約3,000億円、グローバル約40兆円）

**Target Market**: 自己成長意識の高い学習者、教育機関、企業研修部門

> 多重知能理論は教育現場で広く認知されているが、手軽にアクセスできるデジタル評価ツールは少ない。特に日本語で利用できる科学的な評価ツールへの需要が高い。

### Business Model

**Revenue Model**: Freemium

> 基本機能は無料で提供し、高度な機能で収益化

**Pricing Tiers**:

- **Free Tier**: 基本評価（1回/月）、レーダーチャート表示、基本的な学習提案
- **Pro Tier**: ¥500/月 - 無制限評価、詳細分析、PDF出力、履歴管理
- **Enterprise Tier**: 要相談 - 組織向けダッシュボード、API連携、カスタマイズ

### Competitive Landscape

| Competitor | Strengths | Weaknesses | Our Differentiation |
| ---------- | --------- | ---------- | ------------------- |
| 16Personalities | 知名度が高い、UXが良い | MBTIベースで多重知能ではない | ガードナー理論に基づく科学的評価 |
| ストレングスファインダー | 詳細な分析 | 有料のみ、英語ベース | 日本語ネイティブ、無料で利用可能 |

---

## Core Product Capabilities

### Must-Have Features (MVP)

1. **多重知能評価（Assessment）**
   - **Description**: 8つの知能領域を評価する質問形式のテスト
   - **User Value**: 自分の知能プロファイルを客観的に把握できる
   - **Priority**: P0 (Critical)

2. **レーダーチャート結果表示（Results Visualization）**
   - **Description**: 8領域のスコアをインタラクティブなレーダーチャートで表示
   - **User Value**: 強み・弱みを一目で理解できる
   - **Priority**: P0 (Critical)

3. **学習戦略提案（Learning Strategies）**
   - **Description**: 各知能領域に適した学習方法を提案
   - **User Value**: 自分に合った効率的な学習法を発見できる
   - **Priority**: P0 (Critical)

### High-Priority Features (Post-MVP)

4. **ユーザーアカウント（User Accounts）**
   - **Description**: 登録ユーザー向けの評価履歴保存機能
   - **User Value**: 時間経過での成長を追跡できる
   - **Priority**: P1 (High)

5. **結果共有・PDF出力（Share & Export）**
   - **Description**: 結果をSNS共有やPDFダウンロード
   - **User Value**: 他者と共有したり記録として保存できる
   - **Priority**: P1 (High)

### Future Features (Roadmap)

6. **教育者ダッシュボード（Educator Dashboard）**
   - **Description**: 複数学習者の結果を一覧・分析できる機能
   - **User Value**: クラス全体の傾向を把握し指導に活かせる
   - **Priority**: P2 (Medium)

7. **AIキャリア診断（AI Career Advisor）**
   - **Description**: 知能プロファイルに基づくキャリア提案
   - **User Value**: 自分に適した職業を発見できる
   - **Priority**: P3 (Low)

---

## Product Principles

### Design Principles

1. **アクセシビリティ優先（Accessibility First）**
   - 誰でもすぐに評価を始められる。アカウント登録なしで利用可能

2. **科学的根拠（Evidence-Based）**
   - ガードナーの理論に基づく質問設計。信頼性のある評価を提供

3. **ポジティブフレーミング（Positive Framing）**
   - 「弱み」ではなく「成長機会」として提示。ユーザーを励ます表現

### User Experience Principles

1. **シンプルさ（Simplicity）**
   - 複雑な操作なしに、直感的に評価を完了できる

2. **視覚的フィードバック（Visual Feedback）**
   - レーダーチャートやプログレスバーで進捗と結果を視覚化

3. **モバイルファースト（Mobile-First）**
   - スマートフォンで快適に操作できるレスポンシブデザイン

---

## Success Metrics

### Key Performance Indicators (KPIs)

#### Business Metrics

| Metric | Target | Measurement |
| ------ | ------ | ----------- |
| **Monthly Active Users (MAU)** | 10,000 (6ヶ月後) | Google Analytics |
| **評価完了率** | > 70% | 開始数に対する完了数 |
| **Pro版コンバージョン率** | > 5% | 無料→有料ユーザー |

#### Product Metrics

| Metric | Target | Measurement |
| ------ | ------ | ----------- |
| **評価所要時間** | 10-15分 | アプリ内計測 |
| **結果共有率** | > 20% | 共有ボタンクリック率 |
| **リピート率（30日以内）** | > 15% | 再評価ユーザー率 |
| **NPS** | > 40 | アプリ内アンケート |

#### Technical Metrics

| Metric | Target | Measurement |
| ------ | ------ | ----------- |
| **初回ページ読み込み** | < 2秒 | Lighthouse |
| **API応答時間（p95）** | < 200ms | モニタリング |
| **エラー率** | < 0.1% | エラートラッキング |

---

## Product Roadmap

### Phase 1: MVP (Week 1-4)

**Goal**: 基本的な評価機能をリリース

**Features**:

- 8領域の質問表示（各5問、計40問）
- 回答収集とスコア計算
- レーダーチャート結果表示
- 基本的な学習戦略提案

**Success Criteria**:

- 評価を最後まで完了できる
- 結果が正しく表示される
- モバイルで快適に操作できる

---

### Phase 2: Growth (Month 2-3)

**Goal**: Achieve product-market fit

**Features**:

- [Feature 4]
- [Feature 5]
- [Feature 6]

**Success Criteria**:

- [Criterion 1]
- [Criterion 2]

---

### Phase 3: Scale (Months 7-12)

**Goal**: Scale to {{USER_TARGET}} users

**Features**:

- [Feature 7]
- [Feature 8]
- [Feature 9]

**Success Criteria**:

- [Criterion 1]
- [Criterion 2]

---

## User Workflows

### Primary Workflow 1: {{WORKFLOW_1_NAME}}

**User Goal**: {{USER_GOAL}}

**Steps**:

1. User [action 1]
2. System [response 1]
3. User [action 2]
4. System [response 2]
5. User achieves [goal]

**Success Criteria**:

- User completes workflow in < {{TIME}} minutes
- Success rate > {{SUCCESS_RATE}}%

---

### Primary Workflow 2: {{WORKFLOW_2_NAME}}

**User Goal**: {{USER_GOAL}}

**Steps**:

1. [Step 1]
2. [Step 2]
3. [Step 3]

**Success Criteria**:

- [Criterion 1]
- [Criterion 2]

---

## Business Domain

### Domain Concepts

Key concepts and terminology used in this domain:

1. **{{CONCEPT_1}}**: [Definition and importance]
2. **{{CONCEPT_2}}**: [Definition and importance]
3. **{{CONCEPT_3}}**: [Definition and importance]

**Example for SaaS Authentication**:

- **Identity Provider (IdP)**: Service that authenticates users
- **Single Sign-On (SSO)**: One login for multiple applications
- **Multi-Factor Authentication (MFA)**: Additional verification step

### Business Rules

1. **{{RULE_1}}**
   - [Description of business rule]
   - **Example**: [Concrete example]

2. **{{RULE_2}}**
   - [Description]
   - **Example**: [Example]

**Example for E-commerce**:

- **Inventory Reservation**: Reserved items held for 10 minutes during checkout
- **Refund Window**: Refunds allowed within 30 days of purchase

---

## Constraints & Requirements

### Business Constraints

- **Budget**: ${{BUDGET}}
- **Timeline**: {{TIMELINE}}
- **Team Size**: {{TEAM_SIZE}} engineers
- **Launch Date**: {{LAUNCH_DATE}}

### Compliance Requirements

- **{{COMPLIANCE_1}}**: [Description, e.g., GDPR, SOC 2, HIPAA]
- **{{COMPLIANCE_2}}**: [Description]
- **Data Residency**: [Requirements, e.g., EU data stays in EU]

### Non-Functional Requirements

- **Performance**: API response < 200ms (95th percentile)
- **Availability**: 99.9% uptime SLA
- **Scalability**: Support {{CONCURRENT_USERS}} concurrent users
- **Security**: OWASP Top 10 compliance
- **Accessibility**: WCAG 2.1 AA compliance

---

## Stakeholders

### Internal Stakeholders

| Role                    | Name                 | Responsibilities                  |
| ----------------------- | -------------------- | --------------------------------- |
| **Product Owner**       | {{PO_NAME}}          | Vision, roadmap, priorities       |
| **Tech Lead**           | {{TECH_LEAD_NAME}}   | Architecture, technical decisions |
| **Engineering Manager** | {{EM_NAME}}          | Team management, delivery         |
| **QA Lead**             | {{QA_LEAD_NAME}}     | Quality assurance, testing        |
| **Design Lead**         | {{DESIGN_LEAD_NAME}} | UX/UI design                      |

### External Stakeholders

| Role                        | Name        | Responsibilities            |
| --------------------------- | ----------- | --------------------------- |
| **Customer Advisory Board** | [Members]   | Product feedback            |
| **Investors**               | [Names]     | Funding, strategic guidance |
| **Partners**                | [Companies] | Integration, co-marketing   |

---

## Go-to-Market Strategy

### Launch Strategy

**Target Launch Date**: {{LAUNCH_DATE}}

**Launch Phases**:

1. **Private Beta** ({{START_DATE}} - {{END_DATE}})
   - Invite-only, 50 beta users
   - Focus: Gather feedback, fix critical bugs

2. **Public Beta** ({{START_DATE}} - {{END_DATE}})
   - Open signup
   - Focus: Validate product-market fit

3. **General Availability** ({{LAUNCH_DATE}})
   - Full public launch
   - Focus: Acquisition and growth

### Marketing Channels

- **{{CHANNEL_1}}**: [Strategy, e.g., Content marketing, SEO]
- **{{CHANNEL_2}}**: [Strategy, e.g., Social media, Twitter/LinkedIn]
- **{{CHANNEL_3}}**: [Strategy, e.g., Paid ads, Google/Facebook]
- **{{CHANNEL_4}}**: [Strategy, e.g., Partnerships, integrations]

---

## Risk Assessment

### Product Risks

| Risk       | Probability     | Impact          | Mitigation            |
| ---------- | --------------- | --------------- | --------------------- |
| {{RISK_1}} | High/Medium/Low | High/Medium/Low | [Mitigation strategy] |
| {{RISK_2}} | High/Medium/Low | High/Medium/Low | [Mitigation strategy] |

**Example Risks**:

- **Low adoption**: Users don't understand value → Clear onboarding, demos
- **Performance issues**: System slow at scale → Load testing, optimization
- **Security breach**: Data compromised → Security audit, penetration testing

---

## Customer Support

### Support Channels

- **Email**: support@{{COMPANY}}.com
- **Chat**: In-app live chat (business hours)
- **Documentation**: docs.{{COMPANY}}.com
- **Community**: Forum/Discord/Slack

### Support SLA

| Tier              | Response Time | Resolution Time |
| ----------------- | ------------- | --------------- |
| **Critical (P0)** | < 1 hour      | < 4 hours       |
| **High (P1)**     | < 4 hours     | < 24 hours      |
| **Medium (P2)**   | < 24 hours    | < 3 days        |
| **Low (P3)**      | < 48 hours    | Best effort     |

---

## Product Analytics

### Analytics Tools

- **{{ANALYTICS_TOOL_1}}**: [Purpose, e.g., Google Analytics, Mixpanel]
- **{{ANALYTICS_TOOL_2}}**: [Purpose, e.g., Amplitude, Heap]

### Events to Track

| Event               | Description            | Purpose           |
| ------------------- | ---------------------- | ----------------- |
| `user_signup`       | New user registration  | Track acquisition |
| `feature_used`      | User uses core feature | Track engagement  |
| `payment_completed` | User completes payment | Track conversion  |
| `error_occurred`    | User encounters error  | Track reliability |

---

## Localization & Internationalization

### Supported Languages

- **Primary**: English (en-US)
- **Secondary**: [Languages, e.g., Japanese (ja-JP), Spanish (es-ES)]

### Localization Strategy

- **UI Strings**: i18n framework (next-intl, react-i18next)
- **Date/Time**: Locale-aware formatting
- **Currency**: Multi-currency support
- **Right-to-Left (RTL)**: Support for Arabic, Hebrew (if needed)

---

## Data & Privacy

### Data Collection

**What data we collect**:

- User account information (email, name)
- Usage analytics (anonymized)
- Error logs (for debugging)

**What data we DON'T collect**:

- [Sensitive data we avoid, e.g., passwords (only hashed), payment details (tokenized)]

### Privacy Policy

- **GDPR Compliance**: Right to access, delete, export data
- **Data Retention**: [Retention period, e.g., 90 days for logs]
- **Third-Party Sharing**: [Who we share data with, why]

---

## Integrations

### Existing Integrations

| Integration       | Purpose   | Priority |
| ----------------- | --------- | -------- |
| {{INTEGRATION_1}} | [Purpose] | P0       |
| {{INTEGRATION_2}} | [Purpose] | P1       |

### Planned Integrations

| Integration       | Purpose   | Timeline |
| ----------------- | --------- | -------- |
| {{INTEGRATION_3}} | [Purpose] | Q2 2025  |
| {{INTEGRATION_4}} | [Purpose] | Q3 2025  |

---

## Changelog

### Version 1.1 (Planned)

- [Future product updates]

---

**Last Updated**: 2025-12-12
**Maintained By**: {{MAINTAINER}}
