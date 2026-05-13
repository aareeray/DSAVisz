import React, { useState, useRef, useEffect } from 'react';
import { CodeSample } from '../types';

interface CodeViewerProps {
  codeSamples: CodeSample[];
  highlightLine: number;
}

const CodeViewer: React.FC<CodeViewerProps> = ({ codeSamples, highlightLine }) => {
  const [activeTab, setActiveTab] = useState(0);
  const highlightRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentCode = codeSamples[activeTab]?.code || '';
  const lines = currentCode.split('\n');

  useEffect(() => {
    if (highlightRef.current && containerRef.current) {
      highlightRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [highlightLine]);

  // Simple syntax highlighting for keywords
  const highlightSyntax = (line: string): React.ReactNode => {
    // Keywords for pseudocode/common languages
    const keywords = /\b(function|for|while|if|else|return|let|const|var|do|end|then|swap|compare|set|push|pop|enqueue|dequeue|insert|delete|visit|mark|begin|repeat|until|each|in|of|to|from|step|break|continue|and|or|not|true|false|null|nil|def|class)\b/gi;
    const comments = /(\/\/.*$|#.*$)/g;
    const strings = /("[^"]*"|'[^']*')/g;
    const numbers = /\b(\d+)\b/g;

    let result = line;
    // Escape HTML
    result = result.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    // Apply highlights
    result = result.replace(comments, '<span class="text-gray-400 italic">$1</span>');
    result = result.replace(strings, '<span class="text-green-600">$1</span>');
    result = result.replace(keywords, '<span class="text-purple-600 font-semibold">$&</span>');
    result = result.replace(numbers, '<span class="text-orange-500">$1</span>');

    return <span dangerouslySetInnerHTML={{ __html: result }} />;
  };

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden bg-white">
      {/* Language tabs */}
      <div className="flex border-b border-gray-200 bg-gray-50">
        {codeSamples.map((sample, idx) => (
          <button
            key={idx}
            onClick={() => setActiveTab(idx)}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              idx === activeTab
                ? 'bg-white text-primary-600 border-b-2 border-primary-600'
                : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
            }`}
          >
            {sample.language}
          </button>
        ))}
      </div>

      {/* Code content */}
      <div ref={containerRef} className="overflow-auto max-h-[500px] font-mono text-sm">
        {lines.map((line, idx) => {
          const isHighlighted = idx === highlightLine;
          return (
            <div
              key={idx}
              ref={isHighlighted ? highlightRef : undefined}
              className={`flex transition-colors duration-300 ${
                isHighlighted
                  ? 'bg-yellow-100 border-l-4 border-yellow-400'
                  : 'border-l-4 border-transparent hover:bg-gray-50'
              }`}
            >
              <span className={`select-none px-3 py-0.5 text-right min-w-[3rem] text-xs ${
                isHighlighted ? 'text-yellow-700 font-bold' : 'text-gray-400'
              }`}>
                {idx + 1}
              </span>
              <span className="px-3 py-0.5 whitespace-pre">
                {highlightSyntax(line)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CodeViewer;
