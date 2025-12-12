/**
 * 8つの知能タイプ（ガードナーの多重知能理論）
 */
export type IntelligenceType =
  | 'linguistic'      // 言語的知能
  | 'logical'         // 論理数学的知能
  | 'spatial'         // 空間的知能
  | 'bodily'          // 身体運動的知能
  | 'musical'         // 音楽的知能
  | 'interpersonal'   // 対人的知能
  | 'intrapersonal'   // 内省的知能
  | 'naturalistic';   // 博物的知能

/**
 * 知能タイプの詳細定義
 */
export interface IntelligenceDefinition {
  type: IntelligenceType;
  nameJa: string;
  nameEn: string;
  description: string;
  icon: string;
  color: string;
  characteristics: string[];
  careers: string[];
  learningStrategies: string[];
}

/**
 * 全知能タイプの配列（順序固定）
 */
export const INTELLIGENCE_TYPES: IntelligenceType[] = [
  'linguistic',
  'logical',
  'spatial',
  'bodily',
  'musical',
  'interpersonal',
  'intrapersonal',
  'naturalistic',
];
