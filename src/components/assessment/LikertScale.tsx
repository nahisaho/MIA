import type { LikertScore } from '../../types';
import { LIKERT_LABELS } from '../../types';

interface LikertScaleProps {
  value?: LikertScore;
  onChange: (score: LikertScore) => void;
  disabled?: boolean;
}

const scores: LikertScore[] = [1, 2, 3, 4, 5];

export function LikertScale({ value, onChange, disabled = false }: LikertScaleProps) {
  return (
    <div className="space-y-3">
      {/* デスクトップ: 横並び */}
      <div className="hidden sm:flex justify-between gap-2">
        {scores.map((score) => (
          <button
            key={score}
            onClick={() => onChange(score)}
            disabled={disabled}
            className={`
              flex-1 py-4 px-2 rounded-lg border-2 transition-all duration-200
              text-center font-medium
              ${value === score
                ? 'border-primary-600 bg-primary-50 text-primary-700'
                : 'border-gray-200 bg-white text-gray-600 hover:border-primary-300 hover:bg-primary-50/50'
              }
              ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
            `}
          >
            <div className="text-2xl mb-1">{score}</div>
            <div className="text-xs leading-tight">{LIKERT_LABELS[score]}</div>
          </button>
        ))}
      </div>
      
      {/* モバイル: 縦並び */}
      <div className="flex sm:hidden flex-col gap-2">
        {scores.map((score) => (
          <button
            key={score}
            onClick={() => onChange(score)}
            disabled={disabled}
            className={`
              w-full py-3 px-4 rounded-lg border-2 transition-all duration-200
              flex items-center gap-3
              ${value === score
                ? 'border-primary-600 bg-primary-50 text-primary-700'
                : 'border-gray-200 bg-white text-gray-600 hover:border-primary-300'
              }
              ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
            `}
          >
            <span className="text-xl font-bold w-8">{score}</span>
            <span className="text-sm">{LIKERT_LABELS[score]}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default LikertScale;
