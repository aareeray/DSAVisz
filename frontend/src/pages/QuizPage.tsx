import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { QuizQuestion, QuizResult, QuizAnswer } from '../types';
import { api } from '../utils/api';
import { useAuth } from '../context/AuthContext';

// Fallback quiz data when API is not available
const fallbackQuestions: Record<string, QuizQuestion[]> = {
  'bubble-sort': [
    { id: '1', algorithm_id: '', category_id: '', question_text: 'What is the worst-case time complexity of Bubble Sort?', question_type: 'mcq', options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'], algorithm_name: 'Bubble Sort', algorithm_slug: 'bubble-sort' },
    { id: '2', algorithm_id: '', category_id: '', question_text: 'After one complete pass of Bubble Sort on [5, 3, 8, 1, 2], what is the array?', question_type: 'mcq', options: ['[3, 5, 1, 2, 8]', '[1, 2, 3, 5, 8]', '[3, 5, 8, 1, 2]', '[5, 3, 1, 2, 8]'], algorithm_name: 'Bubble Sort', algorithm_slug: 'bubble-sort' },
    { id: '3', algorithm_id: '', category_id: '', question_text: 'Bubble Sort is a stable sorting algorithm.', question_type: 'mcq', options: ['True', 'False'], algorithm_name: 'Bubble Sort', algorithm_slug: 'bubble-sort' },
    { id: '4', algorithm_id: '', category_id: '', question_text: 'What is the best-case time complexity of optimized Bubble Sort?', question_type: 'mcq', options: ['O(1)', 'O(n)', 'O(n log n)', 'O(n²)'], algorithm_name: 'Bubble Sort', algorithm_slug: 'bubble-sort' },
    { id: '5', algorithm_id: '', category_id: '', question_text: 'How many passes does Bubble Sort need for an array of n elements in the worst case?', question_type: 'mcq', options: ['n', 'n-1', 'n/2', 'log n'], algorithm_name: 'Bubble Sort', algorithm_slug: 'bubble-sort' },
  ],
  'binary-search-tree': [
    { id: '6', algorithm_id: '', category_id: '', question_text: 'In a BST, where are values less than the root stored?', question_type: 'mcq', options: ['Right subtree', 'Left subtree', 'Parent node', 'Any position'], algorithm_name: 'Binary Search Tree', algorithm_slug: 'binary-search-tree' },
    { id: '7', algorithm_id: '', category_id: '', question_text: 'What is the worst-case time complexity for searching in a BST?', question_type: 'mcq', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], algorithm_name: 'Binary Search Tree', algorithm_slug: 'binary-search-tree' },
    { id: '8', algorithm_id: '', category_id: '', question_text: 'What traversal of a BST gives elements in sorted order?', question_type: 'mcq', options: ['Pre-order', 'In-order', 'Post-order', 'Level-order'], algorithm_name: 'Binary Search Tree', algorithm_slug: 'binary-search-tree' },
    { id: '9', algorithm_id: '', category_id: '', question_text: 'Inserting [3, 1, 4, 2] into an empty BST, what is the right child of root?', question_type: 'mcq', options: ['1', '2', '4', 'None'], algorithm_name: 'Binary Search Tree', algorithm_slug: 'binary-search-tree' },
  ],
  'bfs': [
    { id: '10', algorithm_id: '', category_id: '', question_text: 'Which data structure does BFS primarily use?', question_type: 'mcq', options: ['Stack', 'Queue', 'Heap', 'Array'], algorithm_name: 'BFS', algorithm_slug: 'bfs' },
    { id: '11', algorithm_id: '', category_id: '', question_text: 'BFS guarantees the shortest path in which type of graph?', question_type: 'mcq', options: ['Weighted graph', 'Unweighted graph', 'Directed acyclic graph', 'Complete graph'], algorithm_name: 'BFS', algorithm_slug: 'bfs' },
    { id: '12', algorithm_id: '', category_id: '', question_text: 'What is the time complexity of BFS?', question_type: 'mcq', options: ['O(V)', 'O(E)', 'O(V + E)', 'O(V × E)'], algorithm_name: 'BFS', algorithm_slug: 'bfs' },
    { id: '13', algorithm_id: '', category_id: '', question_text: 'BFS can be used to detect cycles in an undirected graph.', question_type: 'mcq', options: ['True', 'False'], algorithm_name: 'BFS', algorithm_slug: 'bfs' },
  ],
};

// Correct answers for fallback mode (0-indexed)
const fallbackAnswers: Record<string, number> = {
  '1': 2, '2': 0, '3': 0, '4': 1, '5': 1,
  '6': 1, '7': 2, '8': 1, '9': 2,
  '10': 1, '11': 1, '12': 2, '13': 0,
};

const fallbackExplanations: Record<string, string> = {
  '1': 'Bubble Sort compares all pairs in nested loops, giving O(n²) in the worst case.',
  '2': 'After one pass, the largest element (8) bubbles to the end.',
  '3': 'Bubble Sort only swaps adjacent elements when out of order, preserving relative order of equal elements.',
  '4': 'With early termination (no swaps in a pass), Bubble Sort can detect a sorted array in O(n).',
  '5': 'In the worst case, Bubble Sort needs n-1 passes to sort n elements.',
  '6': 'By BST property, all values less than a node are in its left subtree.',
  '7': 'A degenerate BST (essentially a linked list) requires O(n) for search.',
  '8': 'In-order traversal (left, root, right) of a BST produces sorted output.',
  '9': '3 is the root, 1 goes left, 4 > 3 so it goes right.',
  '10': 'BFS uses a queue to process nodes level by level.',
  '11': 'BFS finds shortest paths in unweighted graphs because it explores all nodes at distance k before k+1.',
  '12': 'BFS visits every vertex and edge once, giving O(V + E).',
  '13': 'If BFS encounters an already-visited node that is not the parent, there is a cycle.',
};

const QuizPage: React.FC = () => {
  const { algorithmSlug } = useParams<{ algorithmSlug: string }>();
  const { user } = useAuth();
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<{ questionId: string; selected: number }[]>([]);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [isStarted, setIsStarted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [startTime, setStartTime] = useState<number>(0);

  const loadQuestions = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api.getQuizQuestions({
        algorithm: algorithmSlug,
        limit: 5,
      });
      if (data.questions && data.questions.length > 0) {
        setQuestions(data.questions);
      } else {
        throw new Error('No questions from API');
      }
    } catch {
      // Use fallback questions
      if (algorithmSlug && fallbackQuestions[algorithmSlug]) {
        setQuestions(fallbackQuestions[algorithmSlug]);
      } else {
        // Combine all fallback questions
        const all = Object.values(fallbackQuestions).flat();
        const shuffled = all.sort(() => Math.random() - 0.5).slice(0, 5);
        setQuestions(shuffled);
      }
    }
    setLoading(false);
  }, [algorithmSlug]);

  const startQuiz = async () => {
    await loadQuestions();
    setIsStarted(true);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setAnswers([]);
    setResult(null);
    setStartTime(Date.now());
  };

  const handleNext = () => {
    if (selectedAnswer === null) return;
    
    const newAnswers = [...answers, { questionId: questions[currentQuestion].id, selected: selectedAnswer }];
    setAnswers(newAnswers);
    setSelectedAnswer(null);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Submit quiz
      submitQuiz(newAnswers);
    }
  };

  const submitQuiz = async (finalAnswers: { questionId: string; selected: number }[]) => {
    const timeTaken = Math.round((Date.now() - startTime) / 1000);
    
    try {
      const data = await api.submitQuiz({
        answers: finalAnswers,
        algorithmSlug,
        timeTaken,
      });
      setResult(data);
    } catch {
      // Grade locally using fallback answers
      let score = 0;
      const gradedAnswers: QuizAnswer[] = finalAnswers.map((a) => {
        const correct = fallbackAnswers[a.questionId] ?? 0;
        const isCorrect = a.selected === correct;
        if (isCorrect) score++;
        return {
          questionId: a.questionId,
          selected: a.selected,
          correct: isCorrect,
          correctAnswer: correct,
          explanation: fallbackExplanations[a.questionId] || '',
        };
      });
      setResult({
        score,
        totalQuestions: finalAnswers.length,
        percentage: Math.round((score / finalAnswers.length) * 100),
        answers: gradedAnswers,
      });
    }
  };

  // Quiz selection screen
  if (!isStarted) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {algorithmSlug ? `Quiz: ${algorithmSlug.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ')}` : 'Algorithm Quiz'}
          </h1>
          <p className="text-gray-600 mb-8">
            Test your understanding with multiple-choice questions. 
            {!user && ' Sign in to save your progress!'}
          </p>

          <div className="card p-8 max-w-md mx-auto">
            <div className="text-6xl mb-4">🧠</div>
            <h2 className="text-xl font-semibold mb-2">Ready to test your knowledge?</h2>
            <p className="text-sm text-gray-500 mb-6">5 questions • Multiple choice • Instant feedback</p>
            <button onClick={startQuiz} disabled={loading} className="btn-primary w-full py-3 text-lg">
              {loading ? 'Loading...' : 'Start Quiz'}
            </button>
          </div>

          {!algorithmSlug && (
            <div className="mt-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Or choose a specific topic:</h3>
              <div className="flex flex-wrap justify-center gap-3">
                <Link to="/quiz/bubble-sort" className="btn-secondary">Bubble Sort</Link>
                <Link to="/quiz/binary-search-tree" className="btn-secondary">BST</Link>
                <Link to="/quiz/bfs" className="btn-secondary">BFS</Link>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Results screen
  if (result) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">
            {result.percentage >= 80 ? '🎉' : result.percentage >= 50 ? '👍' : '📚'}
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Quiz Complete!</h1>
          <p className="text-xl text-gray-600">
            You scored <span className="font-bold text-primary-600">{result.score}/{result.totalQuestions}</span>{' '}
            ({result.percentage}%)
          </p>
        </div>

        {/* Score bar */}
        <div className="w-full bg-gray-200 rounded-full h-4 mb-8">
          <div
            className={`h-4 rounded-full transition-all duration-1000 ${
              result.percentage >= 80 ? 'bg-green-500' : result.percentage >= 50 ? 'bg-yellow-500' : 'bg-red-500'
            }`}
            style={{ width: `${result.percentage}%` }}
          />
        </div>

        {/* Review answers */}
        <div className="space-y-4 mb-8">
          {result.answers.map((answer, idx) => {
            const question = questions[idx];
            if (!question) return null;
            return (
              <div key={idx} className={`card p-4 border-l-4 ${answer.correct ? 'border-green-500' : 'border-red-500'}`}>
                <div className="flex items-start gap-3">
                  <span className={`text-lg ${answer.correct ? '✅' : '❌'}`}>
                    {answer.correct ? '✅' : '❌'}
                  </span>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 mb-1">{question.question_text}</p>
                    <p className="text-sm text-gray-600">
                      Your answer: <span className={answer.correct ? 'text-green-700 font-medium' : 'text-red-700 font-medium'}>
                        {question.options[answer.selected]}
                      </span>
                    </p>
                    {!answer.correct && answer.correctAnswer !== undefined && (
                      <p className="text-sm text-green-700 mt-1">
                        Correct: {question.options[answer.correctAnswer]}
                      </p>
                    )}
                    {answer.explanation && (
                      <p className="text-sm text-gray-500 mt-1 italic">{answer.explanation}</p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap justify-center gap-3">
          <button onClick={startQuiz} className="btn-primary">Try Again</button>
          {algorithmSlug && (
            <Link to={`/visualize/${algorithmSlug}`} className="btn-secondary">
              Review Visualization
            </Link>
          )}
          <Link to="/algorithms" className="btn-secondary">Browse Algorithms</Link>
        </div>
      </div>
    );
  }

  // Quiz question screen
  const question = questions[currentQuestion];
  if (!question) return <div className="text-center py-12">Loading...</div>;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Progress */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Question {currentQuestion + 1} of {questions.length}</span>
          <span>{question.algorithm_name || algorithmSlug}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-primary-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="card p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">{question.question_text}</h2>
        
        <div className="space-y-3">
          {question.options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedAnswer(idx)}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                selectedAnswer === idx
                  ? 'border-primary-500 bg-primary-50 text-primary-900'
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-medium ${
                  selectedAnswer === idx
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {String.fromCharCode(65 + idx)}
                </div>
                <span className="font-medium">{option}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Submit */}
      <div className="flex justify-end">
        <button
          onClick={handleNext}
          disabled={selectedAnswer === null}
          className="btn-primary px-8 py-3"
        >
          {currentQuestion < questions.length - 1 ? 'Next →' : 'Submit'}
        </button>
      </div>
    </div>
  );
};

export default QuizPage;
