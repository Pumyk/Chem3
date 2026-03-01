import React, { useState } from 'react';
import { QuizSetup } from './components/QuizSetup';
import { QuizInterface } from './components/QuizInterface';
import { QuizResults } from './components/QuizResults';
import { generateQuiz } from './services/gemini';
import { Question, Difficulty, QuizState } from './types';
import { Loader2 } from 'lucide-react';

const DIFFICULTY_ORDER: Difficulty[] = ['hard', 'expert', 'master'];

export default function App() {
  const [state, setState] = useState<QuizState>({
    questions: [],
    userAnswers: {},
    currentQuestionIndex: 0,
    status: 'setup',
    score: 0,
    timeRemaining: 15 * 60, // 15 minutes
    topic: '',
    difficulty: 'hard'
  });

  const handleStart = async (topic: string, difficulty: Difficulty) => {
    setState(prev => ({ ...prev, status: 'loading', topic, difficulty }));
    
    try {
      const questions = await generateQuiz(topic, difficulty);
      setState(prev => ({
        ...prev,
        questions,
        status: 'active',
        timeRemaining: 15 * 60,
        userAnswers: {},
        currentQuestionIndex: 0
      }));
    } catch (error) {
      console.error("Failed to start quiz:", error);
      setState(prev => ({ ...prev, status: 'setup' }));
      alert("Failed to generate quiz. Please try again.");
    }
  };

  const handleFinish = (answers: Record<string, number>) => {
    setState(prev => ({
      ...prev,
      userAnswers: answers,
      status: 'finished'
    }));
  };

  const handleNextLevel = () => {
    const currentIndex = DIFFICULTY_ORDER.indexOf(state.difficulty);
    const nextDifficulty = DIFFICULTY_ORDER[currentIndex + 1] || 'master';
    handleStart(state.topic, nextDifficulty);
  };

  const handleRetry = () => {
    handleStart(state.topic, state.difficulty);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      {state.status === 'setup' && (
        <div className="flex items-center justify-center min-h-screen p-4">
          <QuizSetup onStart={handleStart} isLoading={false} />
        </div>
      )}

      {state.status === 'loading' && (
        <div className="flex flex-col items-center justify-center min-h-screen gap-4">
          <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" />
          <p className="text-lg font-medium text-gray-600 animate-pulse">
            Crafting your {state.difficulty} challenge on "{state.topic}"...
          </p>
        </div>
      )}

      {state.status === 'active' && (
        <QuizInterface
          questions={state.questions}
          onFinish={handleFinish}
          initialTimeRemaining={state.timeRemaining}
        />
      )}

      {state.status === 'finished' && (
        <QuizResults
          questions={state.questions}
          userAnswers={state.userAnswers}
          onNextLevel={handleNextLevel}
          onRetry={handleRetry}
          difficulty={state.difficulty}
        />
      )}
    </div>
  );
}
