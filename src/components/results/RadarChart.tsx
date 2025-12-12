import {
  Radar,
  RadarChart as RechartsRadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import type { IntelligenceScore } from '../../types';
import { intelligenceDefinitions } from '../../domain/intelligences';

interface RadarChartProps {
  scores: IntelligenceScore[];
  size?: 'sm' | 'md' | 'lg';
  showTooltip?: boolean;
}

export function RadarChart({ scores, size = 'md', showTooltip = true }: RadarChartProps) {
  // データを変換
  const data = scores.map((score) => {
    const definition = intelligenceDefinitions.find((d) => d.type === score.type);
    return {
      subject: definition?.nameJa || score.type,
      value: score.normalizedScore,
      fullMark: 100,
    };
  });
  
  const heights = {
    sm: 250,
    md: 350,
    lg: 450,
  };
  
  return (
    <div style={{ width: '100%', height: heights[size] }}>
      <ResponsiveContainer width="100%" height="100%">
        <RechartsRadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid stroke="#e5e7eb" />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fill: '#374151', fontSize: 12 }}
            tickLine={false}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 100]}
            tick={{ fill: '#9ca3af', fontSize: 10 }}
            tickCount={5}
            axisLine={false}
          />
          <Radar
            name="スコア"
            dataKey="value"
            stroke="#6366f1"
            fill="#6366f1"
            fillOpacity={0.3}
            strokeWidth={2}
            animationDuration={1000}
            animationEasing="ease-out"
          />
          {showTooltip && (
            <Tooltip
              content={({ payload }) => {
                if (payload && payload[0]) {
                  const data = payload[0].payload;
                  return (
                    <div className="bg-white px-3 py-2 rounded-lg shadow-lg border border-gray-100">
                      <p className="font-medium text-gray-900">{data.subject}</p>
                      <p className="text-primary-600">{data.value}点</p>
                    </div>
                  );
                }
                return null;
              }}
            />
          )}
        </RechartsRadarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default RadarChart;
