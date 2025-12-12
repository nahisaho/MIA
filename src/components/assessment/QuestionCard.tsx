import type { Question, LikertScore } from '../../types';
import { Card } from '../ui/Card';
import { LikertScale } from './LikertScale';

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  selectedScore?: LikertScore;
  onAnswer: (score: LikertScore) => void;
}

export function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  selectedScore,
  onAnswer,
}: QuestionCardProps) {
  return (
    <Card padding="lg" className="animate-fade-in">
      <div className="mb-6">
        <span className="text-sm text-gray-500">
          質問 {questionNumber} / {totalQuestions}
        </span>
      </div>
      
      <h2 className="text-xl sm:text-2xl font-medium text-gray-900 mb-8 leading-relaxed">
        {question.text}
      </h2>
      
      <LikertScale value={selectedScore} onChange={onAnswer} />
    </Card>
  );
}

export default QuestionCard;
