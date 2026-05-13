import React, { useState, useEffect, useRef, useCallback } from 'react';
import { VisualizationState } from '../types';

interface AnimationPlayerProps {
  states: VisualizationState[];
  onStateChange?: (index: number, state: VisualizationState) => void;
  children: (state: VisualizationState, index: number) => React.ReactNode;
}

const AnimationPlayer: React.FC<AnimationPlayerProps> = ({ states, onStateChange, children }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1); // 1x speed = 1000ms per step
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const currentState = states[currentIndex] || states[0];

  useEffect(() => {
    if (onStateChange && currentState) {
      onStateChange(currentIndex, currentState);
    }
  }, [currentIndex, currentState, onStateChange]);

  useEffect(() => {
    // Reset when states change
    setCurrentIndex(0);
    setIsPlaying(false);
  }, [states]);

  const play = useCallback(() => {
    if (currentIndex >= states.length - 1) {
      setCurrentIndex(0);
    }
    setIsPlaying(true);
  }, [currentIndex, states.length]);

  const pause = useCallback(() => {
    setIsPlaying(false);
  }, []);

  const stepForward = useCallback(() => {
    setIsPlaying(false);
    setCurrentIndex((prev) => Math.min(prev + 1, states.length - 1));
  }, [states.length]);

  const stepBack = useCallback(() => {
    setIsPlaying(false);
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  const reset = useCallback(() => {
    setIsPlaying(false);
    setCurrentIndex(0);
  }, []);

  // Animation loop
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prev) => {
          if (prev >= states.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 1000 / speed);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, speed, states.length]);

  if (states.length === 0) {
    return <div className="text-center py-8 text-gray-500">No visualization states generated.</div>;
  }

  return (
    <div className="space-y-4">
      {/* Visualization Canvas */}
      <div className="visualization-canvas p-4 min-h-[300px] flex items-center justify-center">
        {children(currentState, currentIndex)}
      </div>

      {/* Step Description */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
        <p className="text-sm text-blue-800">
          <span className="font-semibold">Step {currentIndex + 1}/{states.length}:</span>{' '}
          {currentState.description}
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row items-center gap-4 bg-gray-50 rounded-lg p-4">
        {/* Playback buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={reset}
            className="p-2 rounded-lg hover:bg-gray-200 transition-colors"
            aria-label="Reset"
            title="Reset"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>

          <button
            onClick={stepBack}
            disabled={currentIndex === 0}
            className="p-2 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Previous step"
            title="Previous step"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={isPlaying ? pause : play}
            className="p-3 bg-primary-600 text-white rounded-full hover:bg-primary-700 transition-colors"
            aria-label={isPlaying ? 'Pause' : 'Play'}
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>

          <button
            onClick={stepForward}
            disabled={currentIndex >= states.length - 1}
            className="p-2 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Next step"
            title="Next step"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Progress bar */}
        <div className="flex-1 w-full sm:w-auto">
          <input
            type="range"
            min={0}
            max={states.length - 1}
            value={currentIndex}
            onChange={(e) => {
              setIsPlaying(false);
              setCurrentIndex(parseInt(e.target.value));
            }}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
            aria-label="Animation progress"
          />
        </div>

        {/* Speed control */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500">Speed:</span>
          <select
            value={speed}
            onChange={(e) => setSpeed(parseFloat(e.target.value))}
            className="text-sm border border-gray-300 rounded-md px-2 py-1 focus:ring-primary-500 focus:border-primary-500"
            aria-label="Animation speed"
          >
            <option value={0.25}>0.25x</option>
            <option value={0.5}>0.5x</option>
            <option value={1}>1x</option>
            <option value={2}>2x</option>
            <option value={4}>4x</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default AnimationPlayer;
