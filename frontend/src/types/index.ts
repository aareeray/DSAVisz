// ============== Algorithm Types ==============

export interface AlgorithmCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  display_order: number;
  algorithm_count?: number;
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
  category_name: string;
  category_slug: string;
}

// ============== Visualization Engine Types ==============

export interface VisualizationState {
  /** The data snapshot at this step (e.g. array values, tree nodes, graph state) */
  data: any;
  /** Highlight info - which elements are active/comparing/swapping */
  highlights: HighlightInfo;
  /** Current code line index (0-based) to highlight */
  codeLineIndex: number;
  /** Description of what's happening at this step */
  description: string;
}

export interface HighlightInfo {
  /** Indices/ids being compared */
  comparing?: number[];
  /** Indices/ids being swapped */
  swapping?: number[];
  /** Indices/ids that are "done" or in final position */
  sorted?: number[];
  /** Currently active/visiting node */
  active?: number | string;
  /** Visited nodes */
  visited?: (number | string)[];
  /** Current path being explored */
  path?: (number | string)[];
  /** Custom highlight groups for flexible rendering */
  custom?: Record<string, (number | string)[]>;
}

export interface CodeSample {
  language: string;
  code: string;
}

export interface AlgorithmVisualization {
  slug: string;
  name: string;
  category: string;
  description: string;
  longDescription: string;
  complexity: {
    timeBest: string;
    timeAverage: string;
    timeWorst: string;
    space: string;
  };
  codeSamples: CodeSample[];
  defaultInput: any;
  generateStates: (input: any) => VisualizationState[];
  inputType: 'array' | 'graph' | 'tree' | 'custom';
  inputConstraints?: {
    minLength?: number;
    maxLength?: number;
    minValue?: number;
    maxValue?: number;
  };
}

// ============== Quiz Types ==============

export interface QuizQuestion {
  id: string;
  algorithm_id: string;
  category_id: string;
  question_text: string;
  question_type: string;
  options: string[];
  algorithm_name: string;
  algorithm_slug: string;
  difficulty?: string;
}

export interface QuizAnswer {
  questionId: string;
  selected: number;
  correct: boolean;
  correctAnswer?: number;
  explanation?: string;
}

export interface QuizResult {
  score: number;
  totalQuestions: number;
  percentage: number;
  answers: QuizAnswer[];
}

// ============== Auth Types ==============

export interface User {
  id: string;
  username: string;
  email: string;
  created_at: string;
}

export interface UserStats {
  stats: {
    total_quizzes: string;
    avg_score: string;
    total_correct: string;
    total_answered: string;
  };
  recentQuizzes: any[];
  categoryStats: any[];
  recentVisits: any[];
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
}
