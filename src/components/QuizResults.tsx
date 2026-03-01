import React from 'react';
import { motion } from 'motion/react';
import { Question, Difficulty } from '../types';
import { cn } from '../lib/utils';
import { CheckCircle2, XCircle, ChevronRight, RefreshCw } from 'lucide-react';

interface QuizResultsProps {
  questions: Question[];
  userAnswers: Record<string, number>;
  onNextLevel: () => void;
  onRetry: () => void;
  difficulty: Difficulty;
}

export function QuizResults({ questions, userAnswers, onNextLevel, onRetry, difficulty }: QuizResultsProps) {
  const score = questions.reduce((acc, q) => {
    return acc + (userAnswers[q.id] === q.correctAnswerIndex ? 1 : 0);
  }, 0);

  const percentage = Math.round((score / questions.length) * 100);
  const passed = percentage >= 70;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8"
        >
          <div className={cn(
            "p-8 text-center",
            passed ? "bg-emerald-50 text-emerald-900" : "bg-red-50 text-red-900"
          )}>
            <h1 className="text-4xl font-bold mb-2 font-display tracking-tight">
              {passed ? "Quiz Completed!" : "Keep Practicing!"}
            </h1>
            <p className="text-lg opacity-90 mb-6">
              You scored {score} out of {questions.length} ({percentage}%)
            </p>
            
            <div className="flex justify-center gap-4">
              <button
                onClick={onRetry}
                className="flex items-center gap-2 px-6 py-2 bg-white/80 hover:bg-white text-gray-900 rounded-lg font-medium transition-colors shadow-sm"
              >
                <RefreshCw className="w-4 h-4" />
                Retry Level
              </button>
              
              {passed && difficulty !== 'master' && (
                <button
                  onClick={onNextLevel}
                  className="flex items-center gap-2 px-6 py-2 bg-gray-900 text-white hover:bg-gray-800 rounded-lg font-medium transition-colors shadow-sm"
                >
                  Next Level <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div className="p-8 space-y-8">
            <h2 className="text-xl font-semibold text-gray-900 border-b pb-4">Detailed Review</h2>
            
            {questions.map((q, idx) => {
              const userAnswer = userAnswers[q.id];
              const isCorrect = userAnswer === q.correctAnswerIndex;
              const isSkipped = userAnswer === undefined;

              return (
                <div key={q.id} className="border-b border-gray-100 pb-8 last:border-0 last:pb-0">
                  <div className="flex items-start gap-4 mb-4">
                    <span className={cn(
                      "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm",
                      isCorrect ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
                    )}>
                      {idx + 1}
                    </span>
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-2">{q.text}</h3>
                      <div className="space-y-2">
                        {q.options.map((opt, optIdx) => {
                          const isSelected = userAnswer === optIdx;
                          const isAnswer = q.correctAnswerIndex === optIdx;
                          
                          let styles = "border-gray-200 text-gray-600";
                          if (isAnswer) styles = "border-emerald-500 bg-emerald-50 text-emerald-900 font-medium";
                          else if (isSelected && !isAnswer) styles = "border-red-500 bg-red-50 text-red-900";
                          
                          return (
                            <div 
                              key={optIdx} 
                              className={cn(
                                "p-3 rounded-lg border text-sm flex items-center justify-between",
                                styles
                              )}
                            >
                              <span>{opt}</span>
                              {isAnswer && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                              {isSelected && !isAnswer && <XCircle className="w-4 h-4 text-red-600" />}
                            </div>
                          );
                        })}
                      </div>
                      
                      <div className="mt-4 bg-gray-50 p-4 rounded-lg text-sm text-gray-700 border border-gray-100">
                        <span className="font-semibold text-gray-900 block mb-1">Explanation:</span>
                        {q.explanation}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
