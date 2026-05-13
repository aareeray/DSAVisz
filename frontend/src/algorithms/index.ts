import { AlgorithmVisualization } from '../types';
import { bubbleSort } from './bubbleSort';
import { bst } from './bst';
import { bfs } from './bfs';

// Registry of all algorithm visualizations
export const algorithmRegistry: Record<string, AlgorithmVisualization> = {
  'bubble-sort': bubbleSort,
  'binary-search-tree': bst,
  'bfs': bfs,
};

export const getAlgorithmVisualization = (slug: string): AlgorithmVisualization | undefined => {
  return algorithmRegistry[slug];
};

export const getAvailableVisualizations = (): AlgorithmVisualization[] => {
  return Object.values(algorithmRegistry);
};
