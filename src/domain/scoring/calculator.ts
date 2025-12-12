import type { Answer, Question, IntelligenceScore, IntelligenceType, AssessmentResult } from '../../types';
import { INTELLIGENCE_TYPES } from '../../types';

/**
 * 知能タイプごとの生スコアを計算
 */
export function calculateRawScores(
  answers: Answer[],
  questions: Question[]
): Map<IntelligenceType, number> {
  const scoreMap = new Map<IntelligenceType, number>();
  
  // 初期化
  INTELLIGENCE_TYPES.forEach((type) => {
    scoreMap.set(type, 0);
  });
  
  // 各回答のスコアを集計
  answers.forEach((answer) => {
    const question = questions.find((q) => q.id === answer.questionId);
    if (question) {
      const currentScore = scoreMap.get(question.intelligenceType) || 0;
      scoreMap.set(question.intelligenceType, currentScore + answer.score);
    }
  });
  
  return scoreMap;
}

/**
 * 生スコアを正規化（0-100）
 * 5問 × 1-5点 = 5-25点 → 0-100に変換
 */
export function normalizeScore(rawScore: number): number {
  const minScore = 5;  // 最低点: 5問 × 1点
  const maxScore = 25; // 最高点: 5問 × 5点
  const normalized = ((rawScore - minScore) / (maxScore - minScore)) * 100;
  return Math.round(Math.max(0, Math.min(100, normalized)));
}

/**
 * 全知能スコアを計算
 */
export function calculateIntelligenceScores(
  answers: Answer[],
  questions: Question[]
): IntelligenceScore[] {
  const rawScores = calculateRawScores(answers, questions);
  
  // スコアオブジェクトを作成
  const scores: IntelligenceScore[] = INTELLIGENCE_TYPES.map((type) => ({
    type,
    rawScore: rawScores.get(type) || 0,
    normalizedScore: normalizeScore(rawScores.get(type) || 0),
    rank: 0,
  }));
  
  // スコア順にソートしてランク付け
  const sorted = [...scores].sort((a, b) => b.normalizedScore - a.normalizedScore);
  sorted.forEach((score, index) => {
    const original = scores.find((s) => s.type === score.type);
    if (original) {
      original.rank = index + 1;
    }
  });
  
  return scores;
}

/**
 * 強み（上位N個）を特定
 */
export function identifyStrengths(
  scores: IntelligenceScore[],
  topN: number = 3
): IntelligenceType[] {
  return [...scores]
    .sort((a, b) => b.normalizedScore - a.normalizedScore)
    .slice(0, topN)
    .map((s) => s.type);
}

/**
 * 成長機会（下位N個）を特定
 */
export function identifyGrowthAreas(
  scores: IntelligenceScore[],
  bottomN: number = 3
): IntelligenceType[] {
  return [...scores]
    .sort((a, b) => a.normalizedScore - b.normalizedScore)
    .slice(0, bottomN)
    .map((s) => s.type);
}

/**
 * 評価結果を生成
 */
export function generateAssessmentResult(
  sessionId: string,
  answers: Answer[],
  questions: Question[],
  startedAt: Date,
  completedAt: Date
): AssessmentResult {
  const scores = calculateIntelligenceScores(answers, questions);
  const strengths = identifyStrengths(scores, 3);
  const growthAreas = identifyGrowthAreas(scores, 3);
  const durationSeconds = Math.round(
    (completedAt.getTime() - startedAt.getTime()) / 1000
  );
  
  return {
    sessionId,
    completedAt,
    scores,
    strengths,
    growthAreas,
    durationSeconds,
  };
}
