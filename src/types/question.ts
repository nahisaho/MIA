import type { IntelligenceType } from './intelligence';

/**
 * 質問データ
 */
export interface Question {
  id: string;
  intelligenceType: IntelligenceType;
  text: string;
  order: number;
}

/**
 * リッカート尺度のスコア（1-5）
 */
export type LikertScore = 1 | 2 | 3 | 4 | 5;

/**
 * リッカート尺度のラベル
 */
export const LIKERT_LABELS: Record<LikertScore, string> = {
  1: 'まったく当てはまらない',
  2: 'あまり当てはまらない',
  3: 'どちらともいえない',
  4: 'やや当てはまる',
  5: 'とても当てはまる',
};

/**
 * リッカート尺度の短縮ラベル（モバイル用）
 */
export const LIKERT_SHORT_LABELS: Record<LikertScore, string> = {
  1: '全くない',
  2: 'あまり',
  3: 'どちらとも',
  4: 'やや',
  5: 'とても',
};
