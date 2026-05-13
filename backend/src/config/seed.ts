import pool from './database';

const seedData = async () => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // Seed categories
    const categories = [
      { name: 'Sorting', slug: 'sorting', description: 'Sorting algorithms arrange elements in a specific order', order: 1 },
      { name: 'Basic Data Structures', slug: 'basic-ds', description: 'Fundamental linear data structures', order: 2 },
      { name: 'Trees', slug: 'trees', description: 'Hierarchical tree data structures', order: 3 },
      { name: 'Heaps', slug: 'heaps', description: 'Heap-based priority structures', order: 4 },
      { name: 'Graph Data Structures', slug: 'graph-ds', description: 'Graph representations and structures', order: 5 },
      { name: 'Graph Algorithms', slug: 'graph-algorithms', description: 'Algorithms for graph traversal and optimization', order: 6 },
      { name: 'Advanced Structures', slug: 'advanced', description: 'Advanced data structures for specialized problems', order: 7 },
    ];

    const categoryIds: Record<string, string> = {};
    for (const cat of categories) {
      const result = await client.query(
        `INSERT INTO algorithm_categories (name, slug, description, display_order) 
         VALUES ($1, $2, $3, $4) 
         ON CONFLICT (slug) DO UPDATE SET name = $1
         RETURNING id`,
        [cat.name, cat.slug, cat.description, cat.order]
      );
      categoryIds[cat.slug] = result.rows[0].id;
    }

    // Seed algorithms
    const algorithms = [
      // Sorting
      { category: 'sorting', name: 'Bubble Sort', slug: 'bubble-sort', short: 'Repeatedly swaps adjacent elements that are out of order', best: 'O(n)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)', difficulty: 'easy', order: 1 },
      { category: 'sorting', name: 'Selection Sort', slug: 'selection-sort', short: 'Finds the minimum element and places it at the beginning', best: 'O(n²)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)', difficulty: 'easy', order: 2 },
      { category: 'sorting', name: 'Insertion Sort', slug: 'insertion-sort', short: 'Builds sorted array one item at a time', best: 'O(n)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)', difficulty: 'easy', order: 3 },
      { category: 'sorting', name: 'Merge Sort', slug: 'merge-sort', short: 'Divides array in half, sorts each, then merges', best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n log n)', space: 'O(n)', difficulty: 'medium', order: 4 },
      { category: 'sorting', name: 'Quick Sort', slug: 'quick-sort', short: 'Picks a pivot and partitions array around it', best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n²)', space: 'O(log n)', difficulty: 'medium', order: 5 },
      // Basic DS
      { category: 'basic-ds', name: 'Array', slug: 'array', short: 'Contiguous memory storage with index-based access', best: 'O(1)', avg: 'O(1)', worst: 'O(n)', space: 'O(n)', difficulty: 'easy', order: 1 },
      { category: 'basic-ds', name: 'Linked List', slug: 'linked-list', short: 'Sequential nodes connected via pointers', best: 'O(1)', avg: 'O(n)', worst: 'O(n)', space: 'O(n)', difficulty: 'easy', order: 2 },
      { category: 'basic-ds', name: 'Stack', slug: 'stack', short: 'Last-In-First-Out (LIFO) data structure', best: 'O(1)', avg: 'O(1)', worst: 'O(1)', space: 'O(n)', difficulty: 'easy', order: 3 },
      { category: 'basic-ds', name: 'Queue', slug: 'queue', short: 'First-In-First-Out (FIFO) data structure', best: 'O(1)', avg: 'O(1)', worst: 'O(1)', space: 'O(n)', difficulty: 'easy', order: 4 },
      // Trees
      { category: 'trees', name: 'Binary Search Tree', slug: 'binary-search-tree', short: 'Binary tree maintaining sorted order property', best: 'O(log n)', avg: 'O(log n)', worst: 'O(n)', space: 'O(n)', difficulty: 'medium', order: 1 },
      { category: 'trees', name: 'AVL Tree', slug: 'avl-tree', short: 'Self-balancing BST with height difference ≤ 1', best: 'O(log n)', avg: 'O(log n)', worst: 'O(log n)', space: 'O(n)', difficulty: 'hard', order: 2 },
      // Heaps
      { category: 'heaps', name: 'Binary Heap', slug: 'binary-heap', short: 'Complete binary tree satisfying heap property', best: 'O(1)', avg: 'O(log n)', worst: 'O(log n)', space: 'O(n)', difficulty: 'medium', order: 1 },
      // Graph Algorithms
      { category: 'graph-algorithms', name: 'BFS', slug: 'bfs', short: 'Explores graph level by level using a queue', best: 'O(V+E)', avg: 'O(V+E)', worst: 'O(V+E)', space: 'O(V)', difficulty: 'medium', order: 1 },
      { category: 'graph-algorithms', name: 'DFS', slug: 'dfs', short: 'Explores graph depth-first using a stack/recursion', best: 'O(V+E)', avg: 'O(V+E)', worst: 'O(V+E)', space: 'O(V)', difficulty: 'medium', order: 2 },
      { category: 'graph-algorithms', name: "Dijkstra's Algorithm", slug: 'dijkstra', short: 'Finds shortest paths from source to all vertices', best: 'O(V+E log V)', avg: 'O(V+E log V)', worst: 'O(V²)', space: 'O(V)', difficulty: 'hard', order: 3 },
      { category: 'graph-algorithms', name: "Kruskal's Algorithm", slug: 'kruskal', short: 'Finds minimum spanning tree by edge selection', best: 'O(E log E)', avg: 'O(E log E)', worst: 'O(E log E)', space: 'O(V)', difficulty: 'hard', order: 4 },
      { category: 'graph-algorithms', name: "Prim's Algorithm", slug: 'prim', short: 'Finds minimum spanning tree by vertex selection', best: 'O(V+E log V)', avg: 'O(V+E log V)', worst: 'O(V²)', space: 'O(V)', difficulty: 'hard', order: 5 },
      // Advanced
      { category: 'advanced', name: 'Union-Find', slug: 'union-find', short: 'Efficient disjoint set operations with path compression', best: 'O(α(n))', avg: 'O(α(n))', worst: 'O(α(n))', space: 'O(n)', difficulty: 'hard', order: 1 },
      { category: 'advanced', name: 'Segment Tree', slug: 'segment-tree', short: 'Tree for range queries and point updates', best: 'O(log n)', avg: 'O(log n)', worst: 'O(log n)', space: 'O(n)', difficulty: 'hard', order: 2 },
    ];

    for (const algo of algorithms) {
      await client.query(
        `INSERT INTO algorithms (category_id, name, slug, short_description, time_complexity_best, time_complexity_average, time_complexity_worst, space_complexity, difficulty, display_order) 
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) 
         ON CONFLICT (slug) DO NOTHING`,
        [categoryIds[algo.category], algo.name, algo.slug, algo.short, algo.best, algo.avg, algo.worst, algo.space, algo.difficulty, algo.order]
      );
    }

    // Seed quiz questions
    const quizQuestions = [
      // Bubble Sort questions
      { algo: 'bubble-sort', category: 'sorting', text: 'What is the worst-case time complexity of Bubble Sort?', options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'], correct: 2, difficulty: 'easy', explanation: 'Bubble Sort compares all pairs in nested loops, giving O(n²) in the worst case.' },
      { algo: 'bubble-sort', category: 'sorting', text: 'After one complete pass of Bubble Sort on [5, 3, 8, 1, 2], what is the array?', options: ['[3, 5, 1, 2, 8]', '[1, 2, 3, 5, 8]', '[3, 5, 8, 1, 2]', '[5, 3, 1, 2, 8]'], correct: 0, difficulty: 'medium', explanation: 'After one pass, the largest element (8) bubbles to the end.' },
      { algo: 'bubble-sort', category: 'sorting', text: 'Bubble Sort is a stable sorting algorithm.', options: ['True', 'False'], correct: 0, difficulty: 'easy', explanation: 'Bubble Sort only swaps adjacent elements when they are out of order, preserving relative order of equal elements.' },
      { algo: 'bubble-sort', category: 'sorting', text: 'What is the best-case time complexity of optimized Bubble Sort?', options: ['O(1)', 'O(n)', 'O(n log n)', 'O(n²)'], correct: 1, difficulty: 'medium', explanation: 'With early termination (no swaps in a pass), Bubble Sort can detect a sorted array in O(n).' },
      // BST questions
      { algo: 'binary-search-tree', category: 'trees', text: 'In a BST, where are values less than the root stored?', options: ['Right subtree', 'Left subtree', 'Parent node', 'Any position'], correct: 1, difficulty: 'easy', explanation: 'By BST property, all values less than a node are in its left subtree.' },
      { algo: 'binary-search-tree', category: 'trees', text: 'What is the worst-case time complexity for searching in a BST?', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], correct: 2, difficulty: 'medium', explanation: 'A degenerate BST (essentially a linked list) requires O(n) for search.' },
      { algo: 'binary-search-tree', category: 'trees', text: 'What traversal of a BST gives elements in sorted order?', options: ['Pre-order', 'In-order', 'Post-order', 'Level-order'], correct: 1, difficulty: 'easy', explanation: 'In-order traversal (left, root, right) of a BST produces sorted output.' },
      { algo: 'binary-search-tree', category: 'trees', text: 'Inserting [3, 1, 4, 2] into an empty BST, what is the right child of root?', options: ['1', '2', '4', 'None'], correct: 2, difficulty: 'medium', explanation: '3 is the root, 1 goes left, 4 > 3 so it goes right.' },
      // BFS questions
      { algo: 'bfs', category: 'graph-algorithms', text: 'Which data structure does BFS primarily use?', options: ['Stack', 'Queue', 'Heap', 'Array'], correct: 1, difficulty: 'easy', explanation: 'BFS uses a queue to process nodes level by level.' },
      { algo: 'bfs', category: 'graph-algorithms', text: 'BFS guarantees the shortest path in which type of graph?', options: ['Weighted graph', 'Unweighted graph', 'Directed acyclic graph', 'Complete graph'], correct: 1, difficulty: 'medium', explanation: 'BFS finds shortest paths in unweighted graphs because it explores all nodes at distance k before k+1.' },
      { algo: 'bfs', category: 'graph-algorithms', text: 'What is the time complexity of BFS?', options: ['O(V)', 'O(E)', 'O(V + E)', 'O(V × E)'], correct: 2, difficulty: 'easy', explanation: 'BFS visits every vertex and edge once, giving O(V + E).' },
      { algo: 'bfs', category: 'graph-algorithms', text: 'BFS can be used to detect cycles in an undirected graph.', options: ['True', 'False'], correct: 0, difficulty: 'medium', explanation: 'If BFS encounters an already-visited node that is not the parent, there is a cycle.' },
    ];

    for (const q of quizQuestions) {
      // Get algorithm ID
      const algoResult = await client.query('SELECT id FROM algorithms WHERE slug = $1', [q.algo]);
      const catResult = await client.query('SELECT id FROM algorithm_categories WHERE slug = $1', [q.category]);
      
      if (algoResult.rows.length > 0 && catResult.rows.length > 0) {
        await client.query(
          `INSERT INTO quiz_questions (algorithm_id, category_id, question_text, options, correct_answer, explanation, difficulty) 
           VALUES ($1, $2, $3, $4, $5, $6, $7)`,
          [algoResult.rows[0].id, catResult.rows[0].id, q.text, JSON.stringify(q.options), q.correct, q.explanation, q.difficulty]
        );
      }
    }

    await client.query('COMMIT');
    console.log('Seed data inserted successfully!');
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Seeding failed:', error);
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
};

seedData();
