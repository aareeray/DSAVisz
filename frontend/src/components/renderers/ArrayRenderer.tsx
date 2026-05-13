import React from 'react';
import { VisualizationState } from '../../types';

interface ArrayRendererProps {
  state: VisualizationState;
}

const ArrayRenderer: React.FC<ArrayRendererProps> = ({ state }) => {
  const arr = state.data as number[];
  const { comparing = [], swapping = [], sorted = [] } = state.highlights;

  const maxVal = Math.max(...arr, 1);
  const barWidth = Math.min(60, Math.max(30, 600 / arr.length));

  const getBarColor = (idx: number): string => {
    if (swapping?.includes(idx)) return 'bg-red-500';
    if (comparing?.includes(idx)) return 'bg-yellow-400';
    if (sorted?.includes(idx)) return 'bg-green-500';
    return 'bg-primary-400';
  };

  const getBarLabel = (idx: number): string => {
    if (swapping?.includes(idx)) return 'Swapping';
    if (comparing?.includes(idx)) return 'Comparing';
    if (sorted?.includes(idx)) return 'Sorted';
    return '';
  };

  return (
    <div className="w-full flex flex-col items-center">
      {/* Legend */}
      <div className="flex gap-4 mb-4 text-xs">
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-primary-400 rounded" />
          <span>Unsorted</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-yellow-400 rounded" />
          <span>Comparing</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-red-500 rounded" />
          <span>Swapping</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-green-500 rounded" />
          <span>Sorted</span>
        </div>
      </div>

      {/* Bars */}
      <div className="flex items-end gap-1 justify-center" style={{ height: '250px' }}>
        {arr.map((value, idx) => {
          const height = (value / maxVal) * 200;
          return (
            <div key={idx} className="flex flex-col items-center transition-all duration-300">
              <span className="text-xs font-mono text-gray-600 mb-1">{value}</span>
              <div
                className={`${getBarColor(idx)} rounded-t transition-all duration-300`}
                style={{ width: `${barWidth}px`, height: `${height}px` }}
                title={`Index ${idx}: ${value} ${getBarLabel(idx)}`}
              />
              <span className="text-xs text-gray-400 mt-1">[{idx}]</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ArrayRenderer;
