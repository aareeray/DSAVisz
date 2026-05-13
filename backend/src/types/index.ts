export interface User {
  id: string;
  username: string;
  email: string;
  password_hash: string;
  created_at: Date;
  updated_at: Date;
}

export interface AlgorithmCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  display_order: number;
  created_at: Date;
}

export interface Algorithm {
  id: string;
  category_id: string;
  name: string;
  slug: string;
  short_description: string;
  long_description: string | null;
  time_complexity_best: string;
  time_complexity_average: string;
  time_complexity_worst: string;
  space_complexity: string;
  difficulty: 'easy' | 'medium' | 'hard';
  is_active: boolean;
  display_order: number;
  created_at: Date;
}

export interface QuizQuestion {
  id: string;
  algorithm_id: string;
  category_id: string;
  question_text: string;
  question_type: 'mcq' | 'tracing';
  options: string[];
  correct_answer: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  created_at: Date;
}

export interface QuizResult {
  id: string;
  user_id: string;
  algorithm_id: string;
  category_id: string;
  score: number;
  total_questions: number;
  time_taken_seconds: number | null;
  answers: { questionId: string; selected: number; correct: boolean }[];
  completed_at: Date;
}

export interface JwtPayload {
  userId: string;
  email: string;
}

export interface AuthRequest extends Express.Request {
  user?: JwtPayload;
}
