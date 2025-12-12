import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, ProgressBar, QuestionCard, NavigationButtons } from '../components';
import { useAssessment } from '../context';
import { Layout } from '../components/layout/Layout';

export function AssessmentPage() {
  const navigate = useNavigate();
  const {
    state,
    currentQuestion,
    currentAnswer,
    progress,
    questions,
    startAssessment,
    answerQuestion,
    goToPrevious,
    goToNext,
    completeAssessment,
  } = useAssessment();
  
  // 初回アクセス時に診断開始
  useEffect(() => {
    if (state.status === 'idle') {
      startAssessment();
    }
  }, [state.status, startAssessment]);
  
  // 完了時に結果ページへ
  useEffect(() => {
    if (state.status === 'completed') {
      navigate('/results');
    }
  }, [state.status, navigate]);
  
  const isFirstQuestion = state.currentQuestionIndex === 0;
  const isLastQuestion = state.currentQuestionIndex === questions.length - 1;
  const canGoNext = currentAnswer !== null;
  const allAnswered = state.answers.length === questions.length;
  
  const handleNext = () => {
    if (isLastQuestion && allAnswered) {
      completeAssessment();
    } else {
      goToNext();
    }
  };
  
  if (!currentQuestion) {
    return (
      <Layout>
        <Container className="py-12">
          <div className="text-center">
            <p className="text-gray-600">読み込み中...</p>
          </div>
        </Container>
      </Layout>
    );
  }
  
  return (
    <Layout>
      <div className="min-h-screen bg-gray-50 py-8">
        <Container size="md">
          {/* 進捗バー */}
          <div className="mb-8">
            <ProgressBar 
              current={progress.current} 
              total={progress.total} 
            />
          </div>
          
          {/* 質問カード */}
          <div className="mb-8">
            <QuestionCard
              question={currentQuestion}
              selectedScore={currentAnswer?.score}
              onAnswer={answerQuestion}
              questionNumber={progress.current}
              totalQuestions={progress.total}
            />
          </div>
          
          {/* ナビゲーション */}
          <NavigationButtons
            onPrevious={goToPrevious}
            onNext={handleNext}
            canGoPrevious={!isFirstQuestion}
            canGoNext={canGoNext}
            isLastQuestion={isLastQuestion}
            hasCurrentAnswer={currentAnswer !== null}
          />
        </Container>
      </div>
    </Layout>
  );
}
