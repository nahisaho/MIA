import {
  BookOpen,
  Calculator,
  Palette,
  Dumbbell,
  Music,
  Users,
  Brain,
  Leaf,
  type LucideIcon,
} from 'lucide-react';
import type { IntelligenceScore, IntelligenceType } from '../../types';
import { intelligenceDefinitions } from '../../domain/intelligences';

// アイコンマッピング
const iconMap: Record<IntelligenceType, LucideIcon> = {
  linguistic: BookOpen,
  logical: Calculator,
  spatial: Palette,
  bodily: Dumbbell,
  musical: Music,
  interpersonal: Users,
  intrapersonal: Brain,
  naturalistic: Leaf,
};

interface IntelligenceCardProps {
  score: IntelligenceScore;
  isStrength?: boolean;
  isGrowthArea?: boolean;
  showDetails?: boolean;
  onClick?: () => void;
}

export function IntelligenceCard({
  score,
  isStrength = false,
  isGrowthArea = false,
  showDetails = false,
  onClick,
}: IntelligenceCardProps) {
  const definition = intelligenceDefinitions.find((d) => d.type === score.type);
  const Icon = iconMap[score.type];
  
  if (!definition) return null;
  
  const getBorderColor = () => {
    if (isStrength) return 'border-green-400 bg-green-50';
    if (isGrowthArea) return 'border-amber-400 bg-amber-50';
    return 'border-gray-200 bg-white';
  };
  
  const getScoreColor = () => {
    if (score.normalizedScore >= 70) return 'text-green-600';
    if (score.normalizedScore >= 40) return 'text-primary-600';
    return 'text-amber-600';
  };
  
  return (
    <div
      className={`
        p-4 rounded-xl border-2 transition-all duration-200
        ${getBorderColor()}
        ${onClick ? 'cursor-pointer hover:shadow-md' : ''}
      `}
      onClick={onClick}
    >
      <div className="flex items-start gap-4">
        <div
          className="p-3 rounded-lg"
          style={{ backgroundColor: `${definition.color}20` }}
        >
          <Icon className="w-6 h-6" style={{ color: definition.color }} />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-semibold text-gray-900">{definition.nameJa}</h3>
            <span className={`text-xl font-bold ${getScoreColor()}`}>
              {score.normalizedScore}
            </span>
          </div>
          
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden mb-2">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${score.normalizedScore}%`,
                backgroundColor: definition.color,
              }}
            />
          </div>
          
          {isStrength && (
            <span className="inline-block px-2 py-0.5 text-xs font-medium text-green-700 bg-green-100 rounded-full">
              🏆 あなたの強み
            </span>
          )}
          {isGrowthArea && (
            <span className="inline-block px-2 py-0.5 text-xs font-medium text-amber-700 bg-amber-100 rounded-full">
              📈 成長の機会
            </span>
          )}
          
          {showDetails && (
            <div className="mt-4 space-y-3">
              <p className="text-sm text-gray-600">{definition.description}</p>
              
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-1">
                  おすすめの学習法
                </h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  {definition.learningStrategies.slice(0, 3).map((strategy, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-primary-500">•</span>
                      {strategy}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default IntelligenceCard;
