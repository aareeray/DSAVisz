import React, { useState, useMemo, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getAlgorithmVisualization } from '../algorithms';
import AnimationPlayer from '../components/AnimationPlayer';
import CodeViewer from '../components/CodeViewer';
import ArrayRenderer from '../components/renderers/ArrayRenderer';
import TreeRenderer from '../components/renderers/TreeRenderer';
import GraphRenderer from '../components/renderers/GraphRenderer';
import { VisualizationState } from '../types';

const VisualizationPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const visualization = slug ? getAlgorithmVisualization(slug) : undefined;
  const [inputValue, setInputValue] = useState('');
  const [currentInput, setCurrentInput] = useState<any>(null);
  const [highlightLine, setHighlightLine] = useState(0);
  const [error, setError] = useState('');

  if (!visualization) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Visualization Not Found</h1>
        <p className="text-gray-600 mb-6">This algorithm visualization is not available yet.</p>
        <Link to="/algorithms" className="btn-primary">Browse Algorithms</Link>
      </div>
    );
  }

  const activeInput = currentInput || visualization.defaultInput;

  const states = useMemo(() => {
    try {
      return visualization.generateStates(activeInput);
    } catch (e) {
      return [];
    }
  }, [activeInput, visualization]);

  const handleStateChange = useCallback((index: number, state: VisualizationState) => {
    setHighlightLine(state.codeLineIndex);
  }, []);

  const parseInput = () => {
    setError('');
    try {
      if (visualization.inputType === 'array') {
        const arr = inputValue.split(',').map((s) => {
          const num = parseInt(s.trim(), 10);
          if (isNaN(num)) throw new Error(`Invalid number: ${s.trim()}`);
          return num;
        });
        if (arr.length < (visualization.inputConstraints?.minLength || 2)) {
          throw new Error(`Need at least ${visualization.inputConstraints?.minLength || 2} elements`);
        }
        if (arr.length > (visualization.inputConstraints?.maxLength || 20)) {
          throw new Error(`Maximum ${visualization.inputConstraints?.maxLength || 20} elements allowed`);
        }
        setCurrentInput(arr);
      } else if (visualization.inputType === 'tree') {
        const arr = inputValue.split(',').map((s) => {
          const num = parseInt(s.trim(), 10);
          if (isNaN(num)) throw new Error(`Invalid number: ${s.trim()}`);
          return num;
        });
        if (arr.length < 2) throw new Error('Need at least 2 values');
        if (arr.length > 15) throw new Error('Maximum 15 values allowed');
        setCurrentInput(arr);
      } else if (visualization.inputType === 'graph') {
        // For graph, expect format: "nodes:N;edges:0-1,1-2,2-3;start:0"
        const parts = inputValue.split(';').map(s => s.trim());
        let nodes = 7;
        let edges: [number, number][] = [];
        let start = 0;

        for (const part of parts) {
          if (part.startsWith('nodes:')) {
            nodes = parseInt(part.split(':')[1], 10);
          } else if (part.startsWith('edges:')) {
            edges = part.split(':')[1].split(',').map(e => {
              const [a, b] = e.trim().split('-').map(Number);
              return [a, b] as [number, number];
            });
          } else if (part.startsWith('start:')) {
            start = parseInt(part.split(':')[1], 10);
          }
        }
        if (nodes < 2 || nodes > 12) throw new Error('Nodes must be between 2 and 12');
        if (edges.length === 0) throw new Error('Need at least one edge');
        setCurrentInput({ nodes, edges, start });
      }
    } catch (e: any) {
      setError(e.message);
    }
  };

  const generateRandom = () => {
    setError('');
    if (visualization.inputType === 'array' || visualization.inputType === 'tree') {
      const len = Math.floor(Math.random() * 6) + 5; // 5-10 elements
      const max = visualization.inputConstraints?.maxValue || 99;
      const arr = Array.from({ length: len }, () => Math.floor(Math.random() * max) + 1);
      setCurrentInput(arr);
      setInputValue(arr.join(', '));
    } else if (visualization.inputType === 'graph') {
      const nodes = Math.floor(Math.random() * 4) + 5; // 5-8 nodes
      const edges: [number, number][] = [];
      // Create a connected graph
      for (let i = 1; i < nodes; i++) {
        edges.push([Math.floor(Math.random() * i), i]);
      }
      // Add a few extra edges
      const extra = Math.floor(Math.random() * 3) + 1;
      for (let i = 0; i < extra; i++) {
        const a = Math.floor(Math.random() * nodes);
        const b = Math.floor(Math.random() * nodes);
        if (a !== b) edges.push([a, b]);
      }
      setCurrentInput({ nodes, edges, start: 0 });
      setInputValue(`nodes:${nodes};edges:${edges.map(e => `${e[0]}-${e[1]}`).join(',')};start:0`);
    }
  };

  const renderVisualization = (state: VisualizationState) => {
    switch (visualization.inputType) {
      case 'array':
        return <ArrayRenderer state={state} />;
      case 'tree':
        return <TreeRenderer state={state} />;
      case 'graph':
        return <GraphRenderer state={state} />;
      default:
        return <ArrayRenderer state={state} />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
          <Link to="/algorithms" className="hover:text-primary-600">Algorithms</Link>
          <span>/</span>
          <span className="text-gray-700">{visualization.category}</span>
          <span>/</span>
          <span className="text-gray-900 font-medium">{visualization.name}</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{visualization.name}</h1>
        <p className="text-gray-600">{visualization.description}</p>
      </div>

      {/* Complexity Info */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <div className="bg-green-50 rounded-lg p-3 text-center">
          <span className="text-xs text-gray-500 block">Best Time</span>
          <span className="font-mono font-semibold text-green-700">{visualization.complexity.timeBest}</span>
        </div>
        <div className="bg-yellow-50 rounded-lg p-3 text-center">
          <span className="text-xs text-gray-500 block">Avg Time</span>
          <span className="font-mono font-semibold text-yellow-700">{visualization.complexity.timeAverage}</span>
        </div>
        <div className="bg-red-50 rounded-lg p-3 text-center">
          <span className="text-xs text-gray-500 block">Worst Time</span>
          <span className="font-mono font-semibold text-red-700">{visualization.complexity.timeWorst}</span>
        </div>
        <div className="bg-blue-50 rounded-lg p-3 text-center">
          <span className="text-xs text-gray-500 block">Space</span>
          <span className="font-mono font-semibold text-blue-700">{visualization.complexity.space}</span>
        </div>
      </div>

      {/* Input Controls */}
      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-3 items-end">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {visualization.inputType === 'array' || visualization.inputType === 'tree'
                ? 'Enter comma-separated values:'
                : 'Format: nodes:N;edges:0-1,1-2;start:0'}
            </label>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={
                visualization.inputType === 'array' || visualization.inputType === 'tree'
                  ? 'e.g., 64, 34, 25, 12, 22, 11, 90'
                  : 'e.g., nodes:5;edges:0-1,1-2,2-3,3-4,0-4;start:0'
              }
              className="input-field"
            />
          </div>
          <div className="flex gap-2">
            <button onClick={parseInput} className="btn-primary whitespace-nowrap">
              Apply
            </button>
            <button onClick={generateRandom} className="btn-secondary whitespace-nowrap">
              Random
            </button>
            <button
              onClick={() => { setCurrentInput(null); setInputValue(''); setError(''); }}
              className="btn-secondary whitespace-nowrap"
            >
              Reset
            </button>
          </div>
        </div>
        {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
      </div>

      {/* Main Content: Visualization + Code */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Animation */}
        <div className="lg:col-span-2">
          <AnimationPlayer states={states} onStateChange={handleStateChange}>
            {(state) => renderVisualization(state)}
          </AnimationPlayer>
        </div>

        {/* Code Viewer */}
        <div className="lg:col-span-1">
          <h3 className="text-sm font-semibold text-gray-700 mb-2">Source Code</h3>
          <CodeViewer codeSamples={visualization.codeSamples} highlightLine={highlightLine} />
        </div>
      </div>

      {/* Description */}
      <div className="mt-8 card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">About {visualization.name}</h3>
        <div className="text-gray-600 whitespace-pre-line text-sm leading-relaxed">
          {visualization.longDescription}
        </div>
      </div>

      {/* Quiz Link */}
      <div className="mt-6 text-center">
        <Link to={`/quiz/${visualization.slug}`} className="btn-accent inline-flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
          Practice Quiz: {visualization.name}
        </Link>
      </div>
    </div>
  );
};

export default VisualizationPage;
