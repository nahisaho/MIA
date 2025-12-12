import { Link } from 'react-router-dom';
import { Brain, BookOpen, Calculator, Palette, Music, Users, Heart, Leaf, ArrowRight } from 'lucide-react';
import { Container, Button, Card } from '../components';
import { intelligenceDefinitions } from '../domain/intelligences';

const iconMap: Record<string, React.ElementType> = {
  linguistic: BookOpen,
  logical: Calculator,
  spatial: Palette,
  bodily: Brain,
  musical: Music,
  interpersonal: Users,
  intrapersonal: Heart,
  naturalistic: Leaf,
};

export function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-50 to-white">
      {/* Hero Section */}
      <section className="py-16 md:py-24">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-primary-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Brain className="w-10 h-10 text-white" />
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              あなたの<span className="text-primary-600">多重知能</span>を発見しよう
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
              ハワード・ガードナーの多重知能理論に基づいた40問の診断で、
              あなたの8つの知能タイプを可視化します。
              自分の強みを知り、最適な学習方法を見つけましょう。
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/assessment">
                <Button size="lg" className="w-full sm:w-auto">
                  診断をはじめる
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
            
            <p className="mt-4 text-sm text-gray-500">
              所要時間：約10〜15分 ｜ 全40問
            </p>
          </div>
        </Container>
      </section>
      
      {/* 8つの知能タイプ */}
      <section className="py-16 bg-white">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              8つの知能タイプ
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              人間の知能は単一ではなく、8つの異なる領域で構成されています。
              それぞれの知能には独自の特徴と活用方法があります。
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {intelligenceDefinitions.map((intel) => {
              const IconComponent = iconMap[intel.type] || Brain;
              return (
                <Card key={intel.type} className="text-center hover:shadow-lg transition-shadow">
                  <div 
                    className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4"
                    style={{ backgroundColor: `${intel.color}20` }}
                  >
                    <IconComponent 
                      className="w-7 h-7"
                      style={{ color: intel.color }}
                    />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">
                    {intel.nameJa}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-3">
                    {intel.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>
      
      {/* 診断の特徴 */}
      <section className="py-16 bg-gray-50">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              この診断でわかること
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">
                レーダーチャートで可視化
              </h3>
              <p className="text-sm text-gray-600">
                8つの知能バランスを一目で把握できるレーダーチャートで結果を表示します
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💪</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">
                強みと成長ポイント
              </h3>
              <p className="text-sm text-gray-600">
                あなたのTOP3の強みと、伸ばせる成長ポイントを具体的に提示します
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📚</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">
                学習アドバイス
              </h3>
              <p className="text-sm text-gray-600">
                各知能に応じた効果的な学習戦略をアドバイスします
              </p>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <Link to="/assessment">
              <Button size="lg">
                今すぐ診断する
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
