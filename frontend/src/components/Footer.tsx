import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <svg className="w-6 h-6 text-primary-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
              </svg>
              <span className="text-lg font-bold text-gray-900">AlgoViz Pro</span>
            </div>
            <p className="text-sm text-gray-500">
              Interactive visualization of data structures and algorithms for students and educators.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><Link to="/algorithms" className="hover:text-primary-600 transition-colors">Algorithm Library</Link></li>
              <li><Link to="/quiz" className="hover:text-primary-600 transition-colors">Practice Quizzes</Link></li>
              <li><Link to="/about" className="hover:text-primary-600 transition-colors">About</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">References</h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>Introduction to Algorithms (CLRS)</li>
              <li>Algorithm Design Manual (Skiena)</li>
              <li>Algorithms (Sedgewick & Wayne)</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-6 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} AlgoViz Pro. Built for learning.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
