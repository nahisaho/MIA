import type { LikertScore } from './question';

/**
 * 個別の回答
 */
export interface Answer {
  questionId: string;
  score: LikertScore;
  answeredAt: Date;
}

/**
 * 評価の状態
 */
export type AssessmentStatus = 'idle' | 'in-progress' | 'completed';

/**
 * 評価セッションの状態
 */
export interface AssessmentState {
  sessionId: string;
  status: AssessmentStatus;
  startedAt: Date | null;
  completedAt: Date | null;
  currentQuestionIndex: number;
  answers: Answer[];
  shuffledQuestionIds: string[];
}

/**
 * 評価状態の初期値
 */
export const initialAssessmentState: AssessmentState = {
  sessionId: '',
  status: 'idle',
  startedAt: null,
  completedAt: null,
  currentQuestionIndex: 0,
  answers: [],
  shuffledQuestionIds: [],
};
