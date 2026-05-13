import React from 'react';
import { VisualizationState } from '../../types';

interface TreeRendererProps {
  state: VisualizationState;
}

const TreeRenderer: React.FC<TreeRendererProps> = ({ state }) => {
  const { nodes = [], edges = [] } = state.data || {};
  const { active, path = [], visited = [], custom = {} } = state.highlights;
  const found = custom?.found || [];

  if (nodes.length === 0) {
    return (
      <div className="flex items-center justify-center h-[300px] text-gray-400">
        <p>Empty tree - insert values to begin</p>
      </div>
    );
  }

  const getNodeColor = (nodeId: string): string => {
    if (found.includes(nodeId)) return 'fill-green-500';
    if (active === nodeId) return 'fill-yellow-400';
    if (path.includes(nodeId)) return 'fill-blue-300';
    if (visited.includes(nodeId)) return 'fill-blue-200';
    return 'fill-primary-400';
  };

  const getNodeStroke = (nodeId: string): string => {
    if (found.includes(nodeId)) return 'stroke-green-700';
    if (active === nodeId) return 'stroke-yellow-600';
    return 'stroke-primary-700';
  };

  return (
    <div className="w-full flex flex-col items-center">
      {/* Legend */}
      <div className="flex gap-4 mb-2 text-xs">
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-primary-400 rounded-full" />
          <span>Node</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-yellow-400 rounded-full" />
          <span>Current</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-blue-300 rounded-full" />
          <span>Path</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-green-500 rounded-full" />
          <span>Found</span>
        </div>
      </div>

      <svg width="600" height="350" viewBox="0 0 600 350" className="overflow-visible">
        {/* Edges */}
        {edges.map((edge: any, idx: number) => {
          const fromNode = nodes.find((n: any) => n.id === edge.from);
          const toNode = nodes.find((n: any) => n.id === edge.to);
          if (!fromNode || !toNode) return null;
          return (
            <line
              key={idx}
              x1={fromNode.x}
              y1={fromNode.y}
              x2={toNode.x}
              y2={toNode.y}
              className="stroke-gray-300"
              strokeWidth="2"
            />
          );
        })}

        {/* Nodes */}
        {nodes.map((node: any) => (
          <g key={node.id}>
            <circle
              cx={node.x}
              cy={node.y}
              r="22"
              className={`${getNodeColor(node.id)} ${getNodeStroke(node.id)} transition-all duration-300`}
              strokeWidth="2"
            />
            <text
              x={node.x}
              y={node.y + 5}
              textAnchor="middle"
              className="text-sm font-semibold fill-white select-none"
            >
              {node.value}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};

export default TreeRenderer;
