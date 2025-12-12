import type { Question } from '../../types';

/**
 * 40問の質問データ（8領域 × 5問）
 */
export const questionBank: Question[] = [
  // ===== 言語的知能 (Linguistic) =====
  {
    id: 'ling-01',
    intelligenceType: 'linguistic',
    text: '本を読むのが好きで、よく読書をする',
    order: 1,
  },
  {
    id: 'ling-02',
    intelligenceType: 'linguistic',
    text: '言葉遊びやダジャレ、しりとりを楽しめる',
    order: 2,
  },
  {
    id: 'ling-03',
    intelligenceType: 'linguistic',
    text: '文章を書くことが得意、または好きだ',
    order: 3,
  },
  {
    id: 'ling-04',
    intelligenceType: 'linguistic',
    text: '人に何かを説明するのが上手だと思う',
    order: 4,
  },
  {
    id: 'ling-05',
    intelligenceType: 'linguistic',
    text: '新しい言葉や表現をすぐに覚えられる',
    order: 5,
  },

  // ===== 論理数学的知能 (Logical-Mathematical) =====
  {
    id: 'logi-01',
    intelligenceType: 'logical',
    text: '数字を使ったパズルや問題を解くのが好きだ',
    order: 1,
  },
  {
    id: 'logi-02',
    intelligenceType: 'logical',
    text: '物事の原因と結果を論理的に考える',
    order: 2,
  },
  {
    id: 'logi-03',
    intelligenceType: 'logical',
    text: '「なぜ？」「どうして？」とよく考える',
    order: 3,
  },
  {
    id: 'logi-04',
    intelligenceType: 'logical',
    text: '問題を順序立てて解決するのが得意だ',
    order: 4,
  },
  {
    id: 'logi-05',
    intelligenceType: 'logical',
    text: '科学や技術に興味がある',
    order: 5,
  },

  // ===== 空間的知能 (Spatial) =====
  {
    id: 'spat-01',
    intelligenceType: 'spatial',
    text: '絵を描いたり、デザインしたりするのが好きだ',
    order: 1,
  },
  {
    id: 'spat-02',
    intelligenceType: 'spatial',
    text: '地図を見て道順を理解するのが得意だ',
    order: 2,
  },
  {
    id: 'spat-03',
    intelligenceType: 'spatial',
    text: '色やレイアウトの組み合わせに敏感だ',
    order: 3,
  },
  {
    id: 'spat-04',
    intelligenceType: 'spatial',
    text: '頭の中で物を回転させたり、形をイメージできる',
    order: 4,
  },
  {
    id: 'spat-05',
    intelligenceType: 'spatial',
    text: 'パズルやブロック、組み立てが好きだ',
    order: 5,
  },

  // ===== 身体運動的知能 (Bodily-Kinesthetic) =====
  {
    id: 'body-01',
    intelligenceType: 'bodily',
    text: 'スポーツや体を動かすことが好きだ',
    order: 1,
  },
  {
    id: 'body-02',
    intelligenceType: 'bodily',
    text: '手先が器用で、細かい作業が得意だ',
    order: 2,
  },
  {
    id: 'body-03',
    intelligenceType: 'bodily',
    text: '長時間じっと座っているのは苦手だ',
    order: 3,
  },
  {
    id: 'body-04',
    intelligenceType: 'bodily',
    text: 'ダンスや演技など、体で表現することが好きだ',
    order: 4,
  },
  {
    id: 'body-05',
    intelligenceType: 'bodily',
    text: '実際に触ったり作ったりして学ぶのが好きだ',
    order: 5,
  },

  // ===== 音楽的知能 (Musical) =====
  {
    id: 'musi-01',
    intelligenceType: 'musical',
    text: '音楽を聴くのが大好きで、よく聴いている',
    order: 1,
  },
  {
    id: 'musi-02',
    intelligenceType: 'musical',
    text: '一度聴いたメロディーを覚えられる',
    order: 2,
  },
  {
    id: 'musi-03',
    intelligenceType: 'musical',
    text: 'リズムに合わせて体を動かすのが得意だ',
    order: 3,
  },
  {
    id: 'musi-04',
    intelligenceType: 'musical',
    text: '楽器を演奏できる、または演奏してみたい',
    order: 4,
  },
  {
    id: 'musi-05',
    intelligenceType: 'musical',
    text: '音や声のトーン、抑揚に敏感だ',
    order: 5,
  },

  // ===== 対人的知能 (Interpersonal) =====
  {
    id: 'inter-01',
    intelligenceType: 'interpersonal',
    text: '人と話したり、交流したりするのが好きだ',
    order: 1,
  },
  {
    id: 'inter-02',
    intelligenceType: 'interpersonal',
    text: '相手の気持ちや考えを理解するのが得意だ',
    order: 2,
  },
  {
    id: 'inter-03',
    intelligenceType: 'interpersonal',
    text: 'グループ活動やチームワークが好きだ',
    order: 3,
  },
  {
    id: 'inter-04',
    intelligenceType: 'interpersonal',
    text: '人をまとめたり、リーダーシップを取れる',
    order: 4,
  },
  {
    id: 'inter-05',
    intelligenceType: 'interpersonal',
    text: '困っている人を助けたいと思う',
    order: 5,
  },

  // ===== 内省的知能 (Intrapersonal) =====
  {
    id: 'intra-01',
    intelligenceType: 'intrapersonal',
    text: '一人で過ごす時間が好きだ',
    order: 1,
  },
  {
    id: 'intra-02',
    intelligenceType: 'intrapersonal',
    text: '自分の感情や気持ちをよく理解している',
    order: 2,
  },
  {
    id: 'intra-03',
    intelligenceType: 'intrapersonal',
    text: '日記を書いたり、自分を振り返ることがある',
    order: 3,
  },
  {
    id: 'intra-04',
    intelligenceType: 'intrapersonal',
    text: '将来の目標や計画を持っている',
    order: 4,
  },
  {
    id: 'intra-05',
    intelligenceType: 'intrapersonal',
    text: '自分の強みと弱みを把握している',
    order: 5,
  },

  // ===== 博物的知能 (Naturalistic) =====
  {
    id: 'natu-01',
    intelligenceType: 'naturalistic',
    text: '自然の中にいると心が落ち着く',
    order: 1,
  },
  {
    id: 'natu-02',
    intelligenceType: 'naturalistic',
    text: '動物や植物に興味があり、詳しい',
    order: 2,
  },
  {
    id: 'natu-03',
    intelligenceType: 'naturalistic',
    text: '物事を分類したり、整理するのが得意だ',
    order: 3,
  },
  {
    id: 'natu-04',
    intelligenceType: 'naturalistic',
    text: '環境問題やエコロジーに関心がある',
    order: 4,
  },
  {
    id: 'natu-05',
    intelligenceType: 'naturalistic',
    text: '天気や季節の変化をよく観察する',
    order: 5,
  },
];

/**
 * 質問IDから質問を取得
 */
export function getQuestionById(id: string): Question | undefined {
  return questionBank.find((q) => q.id === id);
}

/**
 * 知能タイプ別に質問を取得
 */
export function getQuestionsByType(type: string): Question[] {
  return questionBank.filter((q) => q.intelligenceType === type);
}

export default questionBank;
