import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../utils/api';
import { UserStats } from '../types';

const ProfilePage: React.FC = () => {
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState<UserStats | null>(null);
  const [statsLoading, setStatsLoading] = useState(true);

  useEffect(() => {
    if (!isLoading && !user) {
      navigate('/login');
    }
  }, [user, isLoading, navigate]);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await api.getStats();
        setStats(data);
      } catch {
        // Stats not available
      }
      setStatsLoading(false);
    };

    if (user) loadStats();
  }, [user]);

  if (isLoading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Profile Header */}
      <div className="card p-8 mb-8">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-3xl font-bold">
            {user.username[0].toUpperCase()}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{user.username}</h1>
            <p className="text-gray-600">{user.email}</p>
            <p className="text-sm text-gray-400 mt-1">Member since {new Date(user.created_at).toLocaleDateString()}</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-primary-600">
            {stats?.stats?.total_quizzes || '0'}
          </div>
          <div className="text-sm text-gray-500">Quizzes Taken</div>
        </div>
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-accent-600">
            {stats?.stats?.avg_score ? `${Math.round(parseFloat(stats.stats.avg_score))}%` : '0%'}
          </div>
          <div className="text-sm text-gray-500">Avg Score</div>
        </div>
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-yellow-600">
            {stats?.stats?.total_correct || '0'}
          </div>
          <div className="text-sm text-gray-500">Correct Answers</div>
        </div>
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-gray-700">
            {stats?.stats?.total_answered || '0'}
          </div>
          <div className="text-sm text-gray-500">Total Questions</div>
        </div>
      </div>

      {/* Category Performance */}
      {stats?.categoryStats && stats.categoryStats.length > 0 && (
        <div className="card p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Performance by Category</h2>
          <div className="space-y-3">
            {stats.categoryStats.map((cat: any, idx: number) => (
              <div key={idx} className="flex items-center gap-4">
                <div className="w-32 text-sm font-medium text-gray-700">{cat.name}</div>
                <div className="flex-1 bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-primary-500 h-3 rounded-full transition-all"
                    style={{ width: `${Math.round(parseFloat(cat.avg_score))}%` }}
                  />
                </div>
                <span className="text-sm font-medium text-gray-600 w-12">
                  {Math.round(parseFloat(cat.avg_score))}%
                </span>
                <span className="text-xs text-gray-400 w-20">{cat.attempts} attempts</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Activity */}
      {stats?.recentQuizzes && stats.recentQuizzes.length > 0 && (
        <div className="card p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Quizzes</h2>
          <div className="space-y-3">
            {stats.recentQuizzes.slice(0, 5).map((quiz: any, idx: number) => (
              <div key={idx} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                <div>
                  <span className="font-medium text-gray-900">{quiz.algorithm_name || quiz.category_name || 'General'}</span>
                  <span className="text-xs text-gray-400 ml-2">
                    {new Date(quiz.completed_at).toLocaleDateString()}
                  </span>
                </div>
                <div className={`font-semibold ${
                  (quiz.score / quiz.total_questions) >= 0.8 ? 'text-green-600' :
                  (quiz.score / quiz.total_questions) >= 0.5 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  {quiz.score}/{quiz.total_questions}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recently Visited */}
      {stats?.recentVisits && stats.recentVisits.length > 0 && (
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recently Visited</h2>
          <div className="flex flex-wrap gap-2">
            {stats.recentVisits.map((visit: any, idx: number) => (
              <Link
                key={idx}
                to={`/visualize/${visit.slug}`}
                className="px-3 py-1.5 bg-gray-100 hover:bg-primary-50 text-gray-700 hover:text-primary-700 rounded-lg text-sm transition-colors"
              >
                {visit.name}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Empty state */}
      {(!stats || parseInt(stats.stats.total_quizzes) === 0) && !statsLoading && (
        <div className="card p-12 text-center">
          <div className="text-5xl mb-4">📊</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">No activity yet</h2>
          <p className="text-gray-600 mb-6">Start taking quizzes and visualizing algorithms to see your stats here!</p>
          <div className="flex justify-center gap-3">
            <Link to="/algorithms" className="btn-primary">Explore Algorithms</Link>
            <Link to="/quiz" className="btn-secondary">Take a Quiz</Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;
