import type { IntelligenceType } from './intelligence';

/**
 * 各知能タイプのスコア
 */
export interface IntelligenceScore {
  type: IntelligenceType;
  rawScore: number;        // 5-25（5問 × 1-5点）
  normalizedScore: number; // 0-100
  rank: number;            // 1-8（順位）
}

/**
 * 評価結果
 */
export interface AssessmentResult {
  sessionId: string;
  completedAt: Date;
  scores: IntelligenceScore[];
  strengths: IntelligenceType[];     // 上位3つ
  growthAreas: IntelligenceType[];   // 下位3つ
  durationSeconds: number;           // 所要時間（秒）
}
