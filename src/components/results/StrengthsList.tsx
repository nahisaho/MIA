import type { IntelligenceScore, IntelligenceType } from '../../types';
import { IntelligenceCard } from './IntelligenceCard';

interface StrengthsListProps {
  scores: IntelligenceScore[];
  strengths: IntelligenceType[];
  growthAreas: IntelligenceType[];
}

export function StrengthsList({ scores, strengths, growthAreas }: StrengthsListProps) {
  const strengthScores = strengths.map((type) =>
    scores.find((s) => s.type === type)!
  );
  
  const growthScores = growthAreas.map((type) =>
    scores.find((s) => s.type === type)!
  );
  
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <span>🏆</span>
          あなたの強み TOP3
        </h3>
        <div className="space-y-3">
          {strengthScores.map((score) => (
            <IntelligenceCard
              key={score.type}
              score={score}
              isStrength
              showDetails
            />
          ))}
        </div>
      </div>
      
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <span>📈</span>
          成長の機会 TOP3
        </h3>
        <div className="space-y-3">
          {growthScores.map((score) => (
            <IntelligenceCard
              key={score.type}
              score={score}
              isGrowthArea
              showDetails
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default StrengthsList;
