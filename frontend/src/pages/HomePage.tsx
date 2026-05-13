import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getAvailableVisualizations } from '../algorithms';

const categories = [
  { name: 'Sorting', slug: 'sorting', icon: '↕️', description: 'Compare and arrange elements in order', color: 'bg-blue-50 border-blue-200' },
  { name: 'Trees', slug: 'trees', icon: '🌳', description: 'Hierarchical data structures with nodes', color: 'bg-green-50 border-green-200' },
  { name: 'Graph Algorithms', slug: 'graph-algorithms', icon: '🔗', description: 'Traverse and optimize graph structures', color: 'bg-purple-50 border-purple-200' },
  { name: 'Basic Data Structures', slug: 'basic-ds', icon: '📦', description: 'Fundamental linear structures', color: 'bg-orange-50 border-orange-200' },
  { name: 'Heaps', slug: 'heaps', icon: '⛰️', description: 'Priority-based tree structures', color: 'bg-yellow-50 border-yellow-200' },
  { name: 'Advanced', slug: 'advanced', icon: '🧩', description: 'Specialized advanced structures', color: 'bg-red-50 border-red-200' },
];

const featuredAlgorithms = [
  { name: 'Bubble Sort', slug: 'bubble-sort', category: 'Sorting', difficulty: 'easy' },
  { name: 'Binary Search Tree', slug: 'binary-search-tree', category: 'Trees', difficulty: 'medium' },
  { name: 'BFS', slug: 'bfs', category: 'Graph Algorithms', difficulty: 'medium' },
];

const HomePage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const visualizations = getAvailableVisualizations();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/algorithms?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Visualize Algorithms
              <span className="block text-primary-200">Step by Step</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-100 mb-8">
              Learn data structures and algorithms through interactive animations. 
              Watch how they work, step through the code, and practice with quizzes.
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="flex max-w-lg mx-auto">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search algorithms... (e.g., Bubble Sort, BFS)"
                className="flex-1 px-5 py-3 rounded-l-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-300"
              />
              <button type="submit" className="px-6 py-3 bg-accent-500 hover:bg-accent-600 text-white font-medium rounded-r-lg transition-colors">
                Search
              </button>
            </form>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link to="/algorithms" className="btn-secondary bg-white/10 border-white/30 text-white hover:bg-white/20">
                Browse All
              </Link>
              <Link to="/quiz" className="btn-secondary bg-white/10 border-white/30 text-white hover:bg-white/20">
                Take a Quiz
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Explore Topics</h2>
          <p className="text-gray-600">Choose a category to start learning</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/algorithms?category=${cat.slug}`}
              className={`card p-6 border-2 ${cat.color} hover:scale-[1.02] transition-transform`}
            >
              <div className="text-3xl mb-3">{cat.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{cat.name}</h3>
              <p className="text-sm text-gray-600">{cat.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Algorithms */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Featured Visualizations</h2>
            <p className="text-gray-600">Start with these fully interactive algorithm visualizations</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredAlgorithms.map((algo) => (
              <Link key={algo.slug} to={`/visualize/${algo.slug}`} className="card p-6 hover:scale-[1.02] transition-transform">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-primary-600 uppercase tracking-wide">{algo.category}</span>
                  <span className={`badge-${algo.difficulty}`}>{algo.difficulty}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{algo.name}</h3>
                <p className="text-sm text-gray-600 mb-4">
                  {visualizations.find(v => v.slug === algo.slug)?.description || ''}
                </p>
                <span className="text-primary-600 font-medium text-sm">Visualize →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">How It Works</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-14 h-14 bg-primary-100 text-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Watch Animations</h3>
            <p className="text-sm text-gray-600">See how algorithms operate on data step by step with smooth animations and clear visual indicators.</p>
          </div>
          <div className="text-center">
            <div className="w-14 h-14 bg-accent-100 text-accent-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Follow the Code</h3>
            <p className="text-sm text-gray-600">Code is highlighted line-by-line alongside the animation. See exactly which statement executes at each step.</p>
          </div>
          <div className="text-center">
            <div className="w-14 h-14 bg-yellow-100 text-yellow-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Practice & Quiz</h3>
            <p className="text-sm text-gray-600">Test your understanding with randomized quizzes. Track your progress and identify weak areas.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
