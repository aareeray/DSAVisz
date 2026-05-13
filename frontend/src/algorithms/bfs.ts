import { AlgorithmVisualization, VisualizationState } from '../types';

interface GraphData {
  nodes: { id: number; x: number; y: number; label: string }[];
  edges: { from: number; to: number; weight?: number }[];
  adjacencyList: Map<number, number[]>;
}

const generateGraphPositions = (nodeCount: number): { x: number; y: number }[] => {
  const positions: { x: number; y: number }[] = [];
  const centerX = 300;
  const centerY = 200;
  const radius = 150;

  for (let i = 0; i < nodeCount; i++) {
    const angle = (2 * Math.PI * i) / nodeCount - Math.PI / 2;
    positions.push({
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle),
    });
  }
  return positions;
};

const createGraphFromInput = (input: { nodes: number; edges: [number, number][] }): GraphData => {
  const positions = generateGraphPositions(input.nodes);
  const nodes = Array.from({ length: input.nodes }, (_, i) => ({
    id: i,
    x: positions[i].x,
    y: positions[i].y,
    label: String(i),
  }));

  const adjacencyList = new Map<number, number[]>();
  for (let i = 0; i < input.nodes; i++) {
    adjacencyList.set(i, []);
  }

  const edges = input.edges.map(([from, to]) => {
    adjacencyList.get(from)!.push(to);
    adjacencyList.get(to)!.push(from); // Undirected
    return { from, to };
  });

  return { nodes, edges, adjacencyList };
};

const generateStates = (input: { nodes: number; edges: [number, number][]; start?: number }): VisualizationState[] => {
  const states: VisualizationState[] = [];
  const graph = createGraphFromInput(input);
  const startNode = input.start || 0;

  const visited = new Set<number>();
  const queue: number[] = [];
  const visitOrder: number[] = [];

  states.push({
    data: { ...graph, queue: [], visitOrder: [] },
    highlights: {},
    codeLineIndex: 0,
    description: `Starting BFS from node ${startNode}. Initialize queue and visited set.`,
  });

  // Mark start as visited and enqueue
  visited.add(startNode);
  queue.push(startNode);

  states.push({
    data: { ...graph, queue: [...queue], visitOrder: [...visitOrder] },
    highlights: { active: startNode, visited: [startNode] },
    codeLineIndex: 1,
    description: `Mark node ${startNode} as visited and add to queue. Queue: [${queue.join(', ')}]`,
  });

  while (queue.length > 0) {
    states.push({
      data: { ...graph, queue: [...queue], visitOrder: [...visitOrder] },
      highlights: { active: queue[0], visited: [...visited], path: [...visitOrder] },
      codeLineIndex: 3,
      description: `Queue is not empty: [${queue.join(', ')}]. Dequeue front element.`,
    });

    const current = queue.shift()!;
    visitOrder.push(current);

    states.push({
      data: { ...graph, queue: [...queue], visitOrder: [...visitOrder] },
      highlights: { active: current, visited: [...visited], path: [...visitOrder] },
      codeLineIndex: 4,
      description: `Dequeued node ${current}. Processing its neighbors.`,
    });

    const neighbors = graph.adjacencyList.get(current) || [];
    
    for (const neighbor of neighbors) {
      states.push({
        data: { ...graph, queue: [...queue], visitOrder: [...visitOrder] },
        highlights: { 
          active: current, 
          visited: [...visited], 
          path: [...visitOrder],
          comparing: [current, neighbor],
        },
        codeLineIndex: 6,
        description: `Checking neighbor ${neighbor} of node ${current}.`,
      });

      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);

        states.push({
          data: { ...graph, queue: [...queue], visitOrder: [...visitOrder] },
          highlights: { 
            active: neighbor, 
            visited: [...visited], 
            path: [...visitOrder],
          },
          codeLineIndex: 7,
          description: `Node ${neighbor} not visited. Mark visited and enqueue. Queue: [${queue.join(', ')}]`,
        });
      } else {
        states.push({
          data: { ...graph, queue: [...queue], visitOrder: [...visitOrder] },
          highlights: { 
            active: current, 
            visited: [...visited], 
            path: [...visitOrder],
          },
          codeLineIndex: 9,
          description: `Node ${neighbor} already visited. Skip.`,
        });
      }
    }
  }

  states.push({
    data: { ...graph, queue: [], visitOrder: [...visitOrder] },
    highlights: { visited: [...visited], path: [...visitOrder] },
    codeLineIndex: 11,
    description: `BFS complete! Visit order: [${visitOrder.join(', ')}]. All reachable nodes visited.`,
  });

  return states;
};

export const bfs: AlgorithmVisualization = {
  slug: 'bfs',
  name: 'Breadth-First Search (BFS)',
  category: 'Graph Algorithms',
  description: 'A graph traversal algorithm that explores all vertices at the present depth level before moving to vertices at the next depth level.',
  longDescription: `Breadth-First Search (BFS) is a graph traversal algorithm that explores a graph level by level. Starting from a source vertex, it visits all immediate neighbors first, then their unvisited neighbors, and so on.

BFS uses a queue data structure to keep track of which vertex to visit next. It guarantees the shortest path in unweighted graphs because it processes all vertices at distance k before any vertices at distance k+1.

Key applications include:
- Finding shortest paths in unweighted graphs
- Level-order traversal of trees
- Finding connected components
- Detecting cycles in undirected graphs
- Web crawling and social network analysis`,
  complexity: {
    timeBest: 'O(V + E)',
    timeAverage: 'O(V + E)',
    timeWorst: 'O(V + E)',
    space: 'O(V)',
  },
  codeSamples: [
    {
      language: 'Pseudocode',
      code: `function BFS(graph, start):
  mark start as visited, enqueue start
  
  while queue is not empty:
    current = dequeue()
    process(current)
    
    for each neighbor of current:
      if neighbor not visited:
        mark neighbor as visited
        enqueue(neighbor)
      end if
    end for
  end while
  // All reachable nodes visited`,
    },
    {
      language: 'JavaScript',
      code: `function bfs(graph, start) {
  const visited = new Set([start]);
  const queue = [start];
  const order = [];

  while (queue.length > 0) {
    const current = queue.shift();
    order.push(current);

    for (const neighbor of graph[current]) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }
  return order;
}`,
    },
    {
      language: 'Python',
      code: `from collections import deque

def bfs(graph, start):
    visited = {start}
    queue = deque([start])
    order = []

    while queue:
        current = queue.popleft()
        order.append(current)

        for neighbor in graph[current]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)
    return order`,
    },
  ],
  defaultInput: {
    nodes: 7,
    edges: [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6], [3, 4], [5, 6]] as [number, number][],
    start: 0,
  },
  generateStates,
  inputType: 'graph',
  inputConstraints: {
    minLength: 2,
    maxLength: 12,
    minValue: 0,
    maxValue: 20,
  },
};
