import React from 'react';
import { Link } from 'react-router-dom';

const AboutPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">About AlgoViz Pro</h1>

      <div className="prose prose-gray max-w-none">
        <div className="card p-8 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">What is AlgoViz Pro?</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            AlgoViz Pro is an interactive educational platform designed to help students and developers 
            understand data structures and algorithms through step-by-step visual animations. Instead of 
            just reading about how an algorithm works, you can watch it execute on real data, control the 
            playback speed, step through each operation, and follow along with highlighted source code.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Our platform covers a wide range of topics from basic sorting algorithms to advanced graph 
            algorithms and data structures. Each visualization includes multiple code implementations 
            (Pseudocode, JavaScript, Python, C++) with synchronized line highlighting so you can see 
            exactly which line of code corresponds to each visual step.
          </p>
        </div>

        <div className="card p-8 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Features</h2>
          <ul className="space-y-3 text-gray-600">
            <li className="flex items-start gap-3">
              <span className="text-primary-500 mt-1">●</span>
              <span><strong>Interactive Animations:</strong> Play, pause, step forward/backward through algorithm execution with adjustable speed</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary-500 mt-1">●</span>
              <span><strong>Code Highlighting:</strong> Synchronized source code viewer shows the current line executing at each step</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary-500 mt-1">●</span>
              <span><strong>Multiple Languages:</strong> View implementations in Pseudocode, JavaScript, Python, and C++</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary-500 mt-1">●</span>
              <span><strong>Custom Inputs:</strong> Use your own data to see how algorithms behave on different inputs</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary-500 mt-1">●</span>
              <span><strong>Quiz System:</strong> Test your understanding with multiple-choice questions and instant feedback</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary-500 mt-1">●</span>
              <span><strong>Progress Tracking:</strong> Create an account to save your quiz scores and track improvement over time</span>
            </li>
          </ul>
        </div>

        <div className="card p-8 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Algorithms Covered</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Sorting</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>Bubble Sort, Selection Sort, Insertion Sort</li>
                <li>Merge Sort, Quick Sort</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Trees</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>Binary Search Tree (BST)</li>
                <li>AVL Tree</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Graph Algorithms</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>BFS, DFS</li>
                <li>Dijkstra's, Prim's, Kruskal's</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Advanced</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>Binary Heap, Union-Find</li>
                <li>Segment Tree, Stack, Queue</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="card p-8 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Technology Stack</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
            <div>
              <h3 className="font-semibold text-gray-800 mb-1">Frontend</h3>
              <p>React, TypeScript, Tailwind CSS, Vite, React Router</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-1">Backend</h3>
              <p>Node.js, Express, TypeScript, PostgreSQL, JWT Auth</p>
            </div>
          </div>
        </div>

        <div className="card p-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">References & Inspiration</h2>
          <p className="text-gray-600 mb-3">
            This project is inspired by educational platforms like VisuAlgo. The algorithm explanations 
            and implementations are based on classic computer science textbooks:
          </p>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• Introduction to Algorithms (Cormen, Leiserson, Rivest, Stein)</li>
            <li>• The Algorithm Design Manual (Steven Skiena)</li>
            <li>• Algorithms (Robert Sedgewick & Kevin Wayne)</li>
          </ul>
        </div>
      </div>

      <div className="mt-8 text-center">
        <Link to="/algorithms" className="btn-primary">Start Exploring →</Link>
      </div>
    </div>
  );
};

export default AboutPage;
