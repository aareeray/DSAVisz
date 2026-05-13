import React, { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getAvailableVisualizations } from '../algorithms';

const allAlgorithms = [
  // Sorting
  { name: 'Bubble Sort', slug: 'bubble-sort', category: 'Sorting', categorySlug: 'sorting', short: 'Repeatedly swaps adjacent elements out of order', difficulty: 'easy', hasViz: true },
  { name: 'Selection Sort', slug: 'selection-sort', category: 'Sorting', categorySlug: 'sorting', short: 'Finds minimum element and places at beginning', difficulty: 'easy', hasViz: false },
  { name: 'Insertion Sort', slug: 'insertion-sort', category: 'Sorting', categorySlug: 'sorting', short: 'Builds sorted array one item at a time', difficulty: 'easy', hasViz: false },
  { name: 'Merge Sort', slug: 'merge-sort', category: 'Sorting', categorySlug: 'sorting', short: 'Divides array in half, sorts each, then merges', difficulty: 'medium', hasViz: false },
  { name: 'Quick Sort', slug: 'quick-sort', category: 'Sorting', categorySlug: 'sorting', short: 'Picks a pivot and partitions array around it', difficulty: 'medium', hasViz: false },
  // Trees
  { name: 'Binary Search Tree', slug: 'binary-search-tree', category: 'Trees', categorySlug: 'trees', short: 'Binary tree maintaining sorted order property', difficulty: 'medium', hasViz: true },
  { name: 'AVL Tree', slug: 'avl-tree', category: 'Trees', categorySlug: 'trees', short: 'Self-balancing BST with height difference ≤ 1', difficulty: 'hard', hasViz: false },
  // Graph Algorithms
  { name: 'BFS', slug: 'bfs', category: 'Graph Algorithms', categorySlug: 'graph-algorithms', short: 'Explores graph level by level using a queue', difficulty: 'medium', hasViz: true },
  { name: 'DFS', slug: 'dfs', category: 'Graph Algorithms', categorySlug: 'graph-algorithms', short: 'Explores graph depth-first using stack/recursion', difficulty: 'medium', hasViz: false },
  { name: "Dijkstra's Algorithm", slug: 'dijkstra', category: 'Graph Algorithms', categorySlug: 'graph-algorithms', short: 'Finds shortest paths from source to all vertices', difficulty: 'hard', hasViz: false },
  { name: "Kruskal's Algorithm", slug: 'kruskal', category: 'Graph Algorithms', categorySlug: 'graph-algorithms', short: 'Finds minimum spanning tree by edge selection', difficulty: 'hard', hasViz: false },
  { name: "Prim's Algorithm", slug: 'prim', category: 'Graph Algorithms', categorySlug: 'graph-algorithms', short: 'Finds minimum spanning tree by vertex selection', difficulty: 'hard', hasViz: false },
  // Basic DS
  { name: 'Array', slug: 'array', category: 'Basic Data Structures', categorySlug: 'basic-ds', short: 'Contiguous memory with index-based access', difficulty: 'easy', hasViz: false },
  { name: 'Linked List', slug: 'linked-list', category: 'Basic Data Structures', categorySlug: 'basic-ds', short: 'Sequential nodes connected via pointers', difficulty: 'easy', hasViz: false },
  { name: 'Stack', slug: 'stack', category: 'Basic Data Structures', categorySlug: 'basic-ds', short: 'Last-In-First-Out (LIFO) structure', difficulty: 'easy', hasViz: false },
  { name: 'Queue', slug: 'queue', category: 'Basic Data Structures', categorySlug: 'basic-ds', short: 'First-In-First-Out (FIFO) structure', difficulty: 'easy', hasViz: false },
  // Heaps
  { name: 'Binary Heap', slug: 'binary-heap', category: 'Heaps', categorySlug: 'heaps', short: 'Complete binary tree satisfying heap property', difficulty: 'medium', hasViz: false },
  // Advanced
  { name: 'Union-Find', slug: 'union-find', category: 'Advanced', categorySlug: 'advanced', short: 'Efficient disjoint set operations', difficulty: 'hard', hasViz: false },
  { name: 'Segment Tree', slug: 'segment-tree', category: 'Advanced', categorySlug: 'advanced', short: 'Tree for range queries and point updates', difficulty: 'hard', hasViz: false },
];

const categoryFilters = [
  { label: 'All', value: '' },
  { label: 'Sorting', value: 'sorting' },
  { label: 'Trees', value: 'trees' },
  { label: 'Graphs', value: 'graph-algorithms' },
  { label: 'Basic DS', value: 'basic-ds' },
  { label: 'Heaps', value: 'heaps' },
  { label: 'Advanced', value: 'advanced' },
];

const AlgorithmsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const initialCategory = searchParams.get('category') || '';
  
  const [search, setSearch] = useState(initialSearch);
  const [categoryFilter, setCategoryFilter] = useState(initialCategory);

  const filtered = useMemo(() => {
    return allAlgorithms.filter((algo) => {
      const matchesSearch = !search || 
        algo.name.toLowerCase().includes(search.toLowerCase()) ||
        algo.short.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = !categoryFilter || algo.categorySlug === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [search, categoryFilter]);

  const grouped = useMemo(() => {
    const groups: Record<string, typeof allAlgorithms> = {};
    for (const algo of filtered) {
      if (!groups[algo.category]) groups[algo.category] = [];
      groups[algo.category].push(algo);
    }
    return groups;
  }, [filtered]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Algorithm Library</h1>
        <p className="text-gray-600">Explore data structures and algorithms with interactive visualizations</p>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="flex-1">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search algorithms..."
            className="input-field"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {categoryFilters.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setCategoryFilter(cat.value)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                categoryFilter === cat.value
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {Object.keys(grouped).length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p className="text-lg">No algorithms found matching your criteria.</p>
          <button onClick={() => { setSearch(''); setCategoryFilter(''); }} className="mt-4 btn-secondary">
            Clear Filters
          </button>
        </div>
      ) : (
        Object.entries(grouped).map(([category, algorithms]) => (
          <div key={category} className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              {category}
              <span className="text-sm font-normal text-gray-400">({algorithms.length})</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {algorithms.map((algo) => (
                <div key={algo.slug} className="card p-5 flex flex-col">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{algo.name}</h3>
                    <span className={`badge-${algo.difficulty}`}>{algo.difficulty}</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-4 flex-1">{algo.short}</p>
                  <div className="flex gap-2">
                    {algo.hasViz ? (
                      <Link to={`/visualize/${algo.slug}`} className="btn-primary text-sm flex-1 text-center">
                        Visualize
                      </Link>
                    ) : (
                      <span className="btn-secondary text-sm flex-1 text-center opacity-60 cursor-not-allowed">
                        Coming Soon
                      </span>
                    )}
                    {algo.hasViz && (
                      <Link to={`/quiz/${algo.slug}`} className="btn-secondary text-sm">
                        Quiz
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default AlgorithmsPage;
