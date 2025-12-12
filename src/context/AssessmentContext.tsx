import React, { createContext, useContext, useReducer, useCallback, useEffect } from 'react';
import type { AssessmentState, Answer, LikertScore, AssessmentResult, Question } from '../types';
import { initialAssessmentState } from '../types';
import { questionBank } from '../domain/questions';
import { generateAssessmentResult } from '../domain/scoring';
import { shuffle, generateSessionId } from '../utils/helpers';

// アクション型
type AssessmentAction =
  | { type: 'START_ASSESSMENT' }
  | { type: 'ANSWER_QUESTION'; questionId: string; score: LikertScore }
  | { type: 'GO_TO_QUESTION'; index: number }
  | { type: 'COMPLETE_ASSESSMENT' }
  | { type: 'RESET_ASSESSMENT' }
  | { type: 'RESTORE_STATE'; state: AssessmentState };

// Context型
interface AssessmentContextType {
  state: AssessmentState;
  result: AssessmentResult | null;
  questions: Question[];
  currentQuestion: Question | null;
  currentAnswer: Answer | null;
  progress: { current: number; total: number; percentage: number };
  startAssessment: () => void;
  answerQuestion: (score: LikertScore) => void;
  goToQuestion: (index: number) => void;
  goToPrevious: () => void;
  goToNext: () => void;
  completeAssessment: () => void;
  resetAssessment: () => void;
}

// Reducer
function assessmentReducer(state: AssessmentState, action: AssessmentAction): AssessmentState {
  switch (action.type) {
    case 'START_ASSESSMENT': {
      const shuffledIds = shuffle(questionBank.map((q) => q.id));
      return {
        ...initialAssessmentState,
        sessionId: generateSessionId(),
        status: 'in-progress',
        startedAt: new Date(),
        shuffledQuestionIds: shuffledIds,
        currentQuestionIndex: 0,
        answers: [],
      };
    }
    
    case 'ANSWER_QUESTION': {
      const existingIndex = state.answers.findIndex(
        (a) => a.questionId === action.questionId
      );
      
      const newAnswer: Answer = {
        questionId: action.questionId,
        score: action.score,
        answeredAt: new Date(),
      };
      
      let newAnswers: Answer[];
      if (existingIndex >= 0) {
        newAnswers = [...state.answers];
        newAnswers[existingIndex] = newAnswer;
      } else {
        newAnswers = [...state.answers, newAnswer];
      }
      
      return {
        ...state,
        answers: newAnswers,
      };
    }
    
    case 'GO_TO_QUESTION': {
      return {
        ...state,
        currentQuestionIndex: Math.max(0, Math.min(action.index, state.shuffledQuestionIds.length - 1)),
      };
    }
    
    case 'COMPLETE_ASSESSMENT': {
      return {
        ...state,
        status: 'completed',
        completedAt: new Date(),
      };
    }
    
    case 'RESET_ASSESSMENT': {
      return initialAssessmentState;
    }
    
    case 'RESTORE_STATE': {
      return action.state;
    }
    
    default:
      return state;
  }
}

// Context作成
const AssessmentContext = createContext<AssessmentContextType | null>(null);

// LocalStorage キー
const STORAGE_KEY = 'mia_assessment_state';
const RESULT_KEY = 'mia_assessment_result';

// Provider
export function AssessmentProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(assessmentReducer, initialAssessmentState);
  const [result, setResult] = React.useState<AssessmentResult | null>(null);
  
  // 質問リストを取得
  const questions = state.shuffledQuestionIds.map(
    (id) => questionBank.find((q) => q.id === id)!
  ).filter(Boolean);
  
  // 現在の質問
  const currentQuestion = questions[state.currentQuestionIndex] || null;
  
  // 現在の質問の回答
  const currentAnswer = currentQuestion
    ? state.answers.find((a) => a.questionId === currentQuestion.id) || null
    : null;
  
  // 進捗
  const progress = {
    current: state.currentQuestionIndex + 1,
    total: questions.length || 40,
    percentage: questions.length > 0
      ? Math.round(((state.currentQuestionIndex + 1) / questions.length) * 100)
      : 0,
  };
  
  // LocalStorageから復元
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.status === 'in-progress') {
          dispatch({ type: 'RESTORE_STATE', state: {
            ...parsed,
            startedAt: new Date(parsed.startedAt),
            answers: parsed.answers.map((a: Answer) => ({
              ...a,
              answeredAt: new Date(a.answeredAt),
            })),
          }});
        }
      }
      
      const savedResult = localStorage.getItem(RESULT_KEY);
      if (savedResult) {
        const parsed = JSON.parse(savedResult);
        setResult({
          ...parsed,
          completedAt: new Date(parsed.completedAt),
        });
      }
    } catch (e) {
      console.error('Failed to restore state:', e);
    }
  }, []);
  
  // 状態をLocalStorageに保存
  useEffect(() => {
    if (state.status === 'in-progress') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } else if (state.status === 'idle') {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [state]);
  
  // アクション
  const startAssessment = useCallback(() => {
    setResult(null);
    localStorage.removeItem(RESULT_KEY);
    dispatch({ type: 'START_ASSESSMENT' });
  }, []);
  
  const answerQuestion = useCallback((score: LikertScore) => {
    if (currentQuestion) {
      dispatch({ type: 'ANSWER_QUESTION', questionId: currentQuestion.id, score });
    }
  }, [currentQuestion]);
  
  const goToQuestion = useCallback((index: number) => {
    dispatch({ type: 'GO_TO_QUESTION', index });
  }, []);
  
  const goToPrevious = useCallback(() => {
    dispatch({ type: 'GO_TO_QUESTION', index: state.currentQuestionIndex - 1 });
  }, [state.currentQuestionIndex]);
  
  const goToNext = useCallback(() => {
    dispatch({ type: 'GO_TO_QUESTION', index: state.currentQuestionIndex + 1 });
  }, [state.currentQuestionIndex]);
  
  const completeAssessment = useCallback(() => {
    if (state.startedAt && state.answers.length === questions.length) {
      const newResult = generateAssessmentResult(
        state.sessionId,
        state.answers,
        questionBank,
        state.startedAt,
        new Date()
      );
      setResult(newResult);
      localStorage.setItem(RESULT_KEY, JSON.stringify(newResult));
      localStorage.removeItem(STORAGE_KEY);
      dispatch({ type: 'COMPLETE_ASSESSMENT' });
    }
  }, [state, questions.length]);
  
  const resetAssessment = useCallback(() => {
    setResult(null);
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(RESULT_KEY);
    dispatch({ type: 'RESET_ASSESSMENT' });
  }, []);
  
  const value: AssessmentContextType = {
    state,
    result,
    questions,
    currentQuestion,
    currentAnswer,
    progress,
    startAssessment,
    answerQuestion,
    goToQuestion,
    goToPrevious,
    goToNext,
    completeAssessment,
    resetAssessment,
  };
  
  return (
    <AssessmentContext.Provider value={value}>
      {children}
    </AssessmentContext.Provider>
  );
}

// カスタムフック
export function useAssessment() {
  const context = useContext(AssessmentContext);
  if (!context) {
    throw new Error('useAssessment must be used within an AssessmentProvider');
  }
  return context;
}
