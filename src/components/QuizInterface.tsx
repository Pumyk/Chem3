import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Question } from '../types';
import { cn } from '../lib/utils';
import { Timer, CheckCircle2, Circle, AlertCircle, Grid, X } from 'lucide-react';

interface QuizInterfaceProps {
  questions: Question[];
  onFinish: (answers: Record<string, number>) => void;
  initialTimeRemaining: number;
}

export function QuizInterface({ questions, onFinish, initialTimeRemaining }: QuizInterfaceProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [timeLeft, setTimeLeft] = useState(initialTimeRemaining);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    if (timeLeft <= 0) {
      onFinish(answers);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, onFinish, answers]);

  const handleAnswer = (optionIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [questions[currentQuestionIndex].id]: optionIndex,
    }));
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const currentQuestion = questions[currentQuestionIndex];
  const isAnswered = (index: number) => answers[questions[index].id] !== undefined;
  const isCurrent = (index: number) => index === currentQuestionIndex;

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 md:px-6 py-4 flex items-center justify-between sticky top-0 z-20 shadow-sm">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="md:hidden p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-lg"
          >
            {isSidebarOpen ? <X className="w-6 h-6" /> : <Grid className="w-6 h-6" />}
          </button>
          <h2 className="text-lg md:text-xl font-bold text-gray-900 truncate max-w-[150px] md:max-w-none">Quiz Challenge</h2>
          <span className="hidden md:inline-block bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-medium uppercase tracking-wide">
            {questions.length} Questions
          </span>
        </div>
        
        <div className="flex items-center gap-3 md:gap-6">
          <div className={cn(
            "flex items-center gap-2 font-mono text-sm md:text-lg font-medium px-3 py-1.5 md:px-4 md:py-2 rounded-lg border",
            timeLeft < 60 ? "bg-red-50 text-red-600 border-red-200 animate-pulse" : "bg-gray-50 text-gray-700 border-gray-200"
          )}>
            <Timer className="w-4 h-4 md:w-5 md:h-5" />
            {formatTime(timeLeft)}
          </div>
          
          <button
            onClick={() => onFinish(answers)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-1.5 md:px-6 md:py-2 text-sm md:text-base rounded-lg font-medium transition-colors shadow-sm whitespace-nowrap"
          >
            Finish
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden relative">
        {/* Sidebar Navigation */}
        <aside className={cn(
          "absolute md:relative z-10 w-80 bg-white border-r border-gray-200 h-full transition-transform duration-300 ease-in-out transform",
          isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        )}>
          <div className="p-6 h-full overflow-y-auto">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Question Map</h3>
            <div className="grid grid-cols-5 gap-2">
              {questions.map((q, idx) => (
                <button
                  key={q.id}
                  onClick={() => {
                    setCurrentQuestionIndex(idx);
                    setIsSidebarOpen(false);
                  }}
                  className={cn(
                    "aspect-square flex items-center justify-center rounded-lg text-sm font-medium transition-all border-2",
                    isCurrent(idx)
                      ? "border-indigo-600 bg-indigo-50 text-indigo-700 ring-2 ring-indigo-200 ring-offset-1"
                      : isAnswered(idx)
                        ? "bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100"
                        : "bg-gray-50 border-gray-200 text-gray-500 hover:bg-gray-100 hover:border-gray-300"
                  )}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
            
            <div className="mt-8 space-y-3 text-xs text-gray-500">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded border-2 border-indigo-600 bg-indigo-50"></div>
                <span>Current Question</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded border-2 border-emerald-200 bg-emerald-50"></div>
                <span>Answered</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-200 bg-gray-50"></div>
                <span>Unattempted</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Overlay for mobile sidebar */}
        {isSidebarOpen && (
          <div 
            className="absolute inset-0 bg-black/20 z-0 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-12 flex flex-col items-center w-full">
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-3xl"
          >
            <div className="mb-8">
              <span className="text-sm font-medium text-gray-500 mb-2 block">Question {currentQuestionIndex + 1} of {questions.length}</span>
              <h1 className="text-xl md:text-3xl font-semibold text-gray-900 leading-tight">
                {currentQuestion.text}
              </h1>
            </div>

            <div className="space-y-3 md:space-y-4">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = answers[currentQuestion.id] === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(idx)}
                    className={cn(
                      "w-full text-left p-4 md:p-6 rounded-xl border-2 transition-all flex items-start gap-4 group relative overflow-hidden",
                      isSelected
                        ? "border-indigo-600 bg-indigo-50/50 shadow-sm"
                        : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
                    )}
                  >
                    <div className={cn(
                      "w-5 h-5 md:w-6 md:h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors",
                      isSelected ? "border-indigo-600 bg-indigo-600" : "border-gray-300 group-hover:border-gray-400"
                    )}>
                      {isSelected && <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-white rounded-full" />}
                    </div>
                    <span className={cn(
                      "text-base md:text-lg",
                      isSelected ? "text-indigo-900 font-medium" : "text-gray-700"
                    )}>{option}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 md:mt-12 flex items-center justify-between pb-8">
              <button
                onClick={() => setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))}
                disabled={currentQuestionIndex === 0}
                className="px-4 py-2 md:px-6 md:py-2 text-gray-600 font-medium hover:text-gray-900 disabled:opacity-30 disabled:hover:text-gray-600 transition-colors"
              >
                Previous
              </button>
              
              <button
                onClick={() => {
                  if (currentQuestionIndex < questions.length - 1) {
                    setCurrentQuestionIndex(currentQuestionIndex + 1);
                  } else {
                    // Optional: prompt to finish?
                  }
                }}
                disabled={currentQuestionIndex === questions.length - 1}
                className="px-4 py-2 md:px-6 md:py-2 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
              >
                Next Question
              </button>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
