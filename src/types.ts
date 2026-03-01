export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface QuizState {
  questions: Question[];
  userAnswers: Record<string, number>; // questionId -> selectedOptionIndex
  currentQuestionIndex: number;
  status: 'setup' | 'loading' | 'active' | 'finished';
  score: number;
  timeRemaining: number; // in seconds
  topic: string;
  difficulty: 'hard' | 'expert' | 'master';
}

export type Difficulty = 'hard' | 'expert' | 'master';
