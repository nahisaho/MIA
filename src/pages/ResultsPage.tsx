import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { RotateCcw, Home, Share2 } from 'lucide-react';
import { Container, Button, Card, RadarChart, StrengthsList, IntelligenceCard } from '../components';
import { useAssessment } from '../context';
import { Layout } from '../components/layout/Layout';
import { intelligenceDefinitions } from '../domain/intelligences';

export function ResultsPage() {
  const navigate = useNavigate();
  const { result, resetAssessment } = useAssessment();
  
  // 結果がなければホームへ
  useEffect(() => {
    if (!result) {
      navigate('/');
    }
  }, [result, navigate]);
  
  if (!result) {
    return null;
  }
  
  const handleRestart = () => {
    resetAssessment();
    navigate('/assessment');
  };
  
  const handleShare = async () => {
    const strengthNames = result.strengths.slice(0, 3).map((s, i) => {
      const def = intelligenceDefinitions.find(d => d.type === s);
      return `${i + 1}. ${def?.nameJa || s}`;
    }).join('\n');
    const text = `MIA 多重知能診断の結果\n\n私の強み:\n${strengthNames}\n\n#MIA #多重知能診断`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'MIA 多重知能診断結果',
          text,
          url: window.location.origin,
        });
      } catch (e) {
        // ユーザーがキャンセルした場合など
      }
    } else {
      // クリップボードにコピー
      await navigator.clipboard.writeText(text);
      alert('結果をクリップボードにコピーしました！');
    }
  };
  
  // 所要時間
  const duration = Math.round(result.durationSeconds / 60);
  
  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-b from-primary-50 to-white py-8">
        <Container>
          {/* ヘッダー */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              診断結果
            </h1>
            <p className="text-gray-600">
              所要時間：約{duration}分
            </p>
          </div>
          
          {/* レーダーチャート */}
          <Card className="mb-8 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 text-center">
              あなたの多重知能プロファイル
            </h2>
            <RadarChart scores={result.scores} />
          </Card>
          
          {/* 強みと成長ポイント */}
          <div className="mb-8">
            <StrengthsList
              scores={result.scores}
              strengths={result.strengths.slice(0, 3)}
              growthAreas={result.growthAreas.slice(0, 3)}
            />
          </div>
          
          {/* 各知能の詳細 */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              各知能の詳細
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {result.scores
                .sort((a, b) => b.normalizedScore - a.normalizedScore)
                .map((score) => (
                  <IntelligenceCard
                    key={score.type}
                    score={score}
                    showDetails
                  />
                ))}
            </div>
          </div>
          
          {/* アクションボタン */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" onClick={handleShare}>
              <Share2 className="w-5 h-5 mr-2" />
              結果を共有
            </Button>
            
            <Button onClick={handleRestart}>
              <RotateCcw className="w-5 h-5 mr-2" />
              もう一度診断する
            </Button>
            
            <Link to="/">
              <Button variant="secondary" className="w-full sm:w-auto">
                <Home className="w-5 h-5 mr-2" />
                ホームへ戻る
              </Button>
            </Link>
          </div>
        </Container>
      </div>
    </Layout>
  );
}
