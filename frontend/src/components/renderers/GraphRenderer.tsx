import React from 'react';
import { VisualizationState } from '../../types';

interface GraphRendererProps {
  state: VisualizationState;
}

const GraphRenderer: React.FC<GraphRendererProps> = ({ state }) => {
  const { nodes = [], edges = [], queue = [], visitOrder = [] } = state.data || {};
  const { active, visited = [], comparing = [], path = [] } = state.highlights;

  const getNodeColor = (nodeId: number): string => {
    if (active === nodeId) return 'fill-yellow-400';
    if (comparing?.includes(nodeId)) return 'fill-orange-400';
    if (path.includes(nodeId)) return 'fill-green-400';
    if (visited.includes(nodeId)) return 'fill-blue-400';
    return 'fill-gray-300';
  };

  const getNodeStroke = (nodeId: number): string => {
    if (active === nodeId) return 'stroke-yellow-600';
    if (visited.includes(nodeId)) return 'stroke-blue-600';
    return 'stroke-gray-500';
  };

  const getEdgeColor = (from: number, to: number): string => {
    if (comparing?.includes(from) && comparing?.includes(to)) return 'stroke-orange-400';
    if (visited.includes(from) && visited.includes(to)) return 'stroke-blue-300';
    return 'stroke-gray-300';
  };

  return (
    <div className="w-full flex flex-col items-center">
      {/* Legend */}
      <div className="flex gap-4 mb-2 text-xs flex-wrap justify-center">
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-gray-300 rounded-full" />
          <span>Unvisited</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-yellow-400 rounded-full" />
          <span>Current</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-blue-400 rounded-full" />
          <span>Visited</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-green-400 rounded-full" />
          <span>In Order</span>
        </div>
      </div>

      <svg width="600" height="400" viewBox="0 0 600 400" className="overflow-visible">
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
              className={`${getEdgeColor(edge.from, edge.to)} transition-all duration-300`}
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
              r="24"
              className={`${getNodeColor(node.id)} ${getNodeStroke(node.id)} transition-all duration-300`}
              strokeWidth="2.5"
            />
            <text
              x={node.x}
              y={node.y + 5}
              textAnchor="middle"
              className="text-sm font-bold fill-white select-none"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>

      {/* Queue and Visit Order display */}
      <div className="flex gap-6 mt-4 text-sm">
        <div>
          <span className="font-semibold text-gray-700">Queue: </span>
          <span className="font-mono text-primary-700">
            [{queue.join(', ')}]
          </span>
        </div>
        <div>
          <span className="font-semibold text-gray-700">Visit Order: </span>
          <span className="font-mono text-green-700">
            [{visitOrder.join(', ')}]
          </span>
        </div>
      </div>
    </div>
  );
};

export default GraphRenderer;
