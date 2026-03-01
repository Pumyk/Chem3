import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Difficulty } from '../types';
import { cn } from '../lib/utils';
import { Brain, Clock, BarChart3, Zap } from 'lucide-react';

interface QuizSetupProps {
  onStart: (topic: string, difficulty: Difficulty) => void;
  isLoading: boolean;
}

export function QuizSetup({ onStart, isLoading }: QuizSetupProps) {
  const [topic, setTopic] = useState('');
  const [difficulty, setDifficulty] = useState<Difficulty>('hard');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (topic.trim()) {
      onStart(topic, difficulty);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-4xl mx-auto grid md:grid-cols-2 gap-8 items-center"
    >
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 order-2 md:order-1">
        <h1 className="text-3xl font-bold text-gray-900 mb-2 font-display tracking-tight">Quiz Master</h1>
        <p className="text-gray-500 mb-8">Test your knowledge with AI-generated challenges.</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="topic" className="block text-sm font-medium text-gray-700 mb-2">
              Topic or Subject
            </label>
            <input
              id="topic"
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Quantum Physics, React Hooks, World War II"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Difficulty Level
            </label>
            <div className="grid grid-cols-3 gap-3">
              {(['hard', 'expert', 'master'] as Difficulty[]).map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setDifficulty(level)}
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all border",
                    difficulty === level
                      ? "bg-indigo-600 text-white border-indigo-600 shadow-md"
                      : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:border-gray-300"
                  )}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading || !topic.trim()}
            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating Quiz...
              </span>
            ) : (
              "Start Challenge"
            )}
          </button>
        </form>
      </div>

      <div className="order-1 md:order-2 space-y-6 text-gray-600 p-4">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-indigo-100 rounded-xl text-indigo-600">
            <Brain className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">AI-Powered Questions</h3>
            <p className="text-sm">Unique questions generated instantly based on your chosen topic and difficulty.</p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="p-3 bg-emerald-100 rounded-xl text-emerald-600">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Timed Challenge</h3>
            <p className="text-sm">15 minutes to answer 25 questions. Test your speed and accuracy.</p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="p-3 bg-amber-100 rounded-xl text-amber-600">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Adaptive Difficulty</h3>
            <p className="text-sm">Start at Hard and progress to Master level as you prove your expertise.</p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="p-3 bg-purple-100 rounded-xl text-purple-600">
            <BarChart3 className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Detailed Insights</h3>
            <p className="text-sm">Get comprehensive feedback and explanations after completing the quiz.</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
