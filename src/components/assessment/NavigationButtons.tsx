import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../ui/Button';

interface NavigationButtonsProps {
  onPrevious: () => void;
  onNext: () => void;
  canGoPrevious: boolean;
  canGoNext: boolean;
  isLastQuestion: boolean;
  hasCurrentAnswer: boolean;
}

export function NavigationButtons({
  onPrevious,
  onNext,
  canGoPrevious,
  canGoNext,
  isLastQuestion,
  hasCurrentAnswer,
}: NavigationButtonsProps) {
  return (
    <div className="flex justify-between items-center mt-6">
      <Button
        variant="secondary"
        onClick={onPrevious}
        disabled={!canGoPrevious}
        className="gap-1"
      >
        <ChevronLeft className="w-5 h-5" />
        <span className="hidden sm:inline">前の質問</span>
        <span className="sm:hidden">戻る</span>
      </Button>
      
      {isLastQuestion ? (
        <Button
          variant="primary"
          onClick={onNext}
          disabled={!hasCurrentAnswer}
          className="gap-1"
        >
          結果を見る
          <ChevronRight className="w-5 h-5" />
        </Button>
      ) : (
        <Button
          variant="primary"
          onClick={onNext}
          disabled={!canGoNext || !hasCurrentAnswer}
          className="gap-1"
        >
          <span className="hidden sm:inline">次の質問</span>
          <span className="sm:hidden">次へ</span>
          <ChevronRight className="w-5 h-5" />
        </Button>
      )}
    </div>
  );
}

export default NavigationButtons;
