import { AlgorithmVisualization, VisualizationState } from '../types';

interface BSTNode {
  value: number;
  left: BSTNode | null;
  right: BSTNode | null;
  x?: number;
  y?: number;
  id: string;
}

interface TreeData {
  root: BSTNode | null;
  nodes: { id: string; value: number; x: number; y: number; left: string | null; right: string | null }[];
  edges: { from: string; to: string }[];
}

let nodeCounter = 0;

const createNode = (value: number): BSTNode => ({
  value,
  left: null,
  right: null,
  id: `node-${nodeCounter++}`,
});

const treeToData = (root: BSTNode | null): TreeData => {
  if (!root) return { root: null, nodes: [], edges: [] };

  const nodes: TreeData['nodes'] = [];
  const edges: TreeData['edges'] = [];

  const layoutTree = (node: BSTNode | null, x: number, y: number, spread: number) => {
    if (!node) return;
    node.x = x;
    node.y = y;
    nodes.push({
      id: node.id,
      value: node.value,
      x,
      y,
      left: node.left?.id || null,
      right: node.right?.id || null,
    });
    if (node.left) {
      edges.push({ from: node.id, to: node.left.id });
      layoutTree(node.left, x - spread, y + 60, spread * 0.6);
    }
    if (node.right) {
      edges.push({ from: node.id, to: node.right.id });
      layoutTree(node.right, x + spread, y + 60, spread * 0.6);
    }
  };

  layoutTree(root, 300, 40, 120);
  return { root, nodes, edges };
};

const generateStates = (input: number[]): VisualizationState[] => {
  const states: VisualizationState[] = [];
  nodeCounter = 0;
  let root: BSTNode | null = null;

  states.push({
    data: treeToData(null),
    highlights: {},
    codeLineIndex: 0,
    description: `Starting BST insertion with values [${input.join(', ')}]`,
  });

  for (const value of input) {
    const newNode = createNode(value);

    if (!root) {
      root = newNode;
      states.push({
        data: treeToData(root),
        highlights: { active: newNode.id },
        codeLineIndex: 1,
        description: `Tree is empty. Insert ${value} as root.`,
      });
      continue;
    }

    // Traverse to find insertion point
    let current: BSTNode = root;
    const path: string[] = [root.id];

    states.push({
      data: treeToData(root),
      highlights: { active: root.id, path: [] },
      codeLineIndex: 2,
      description: `Inserting ${value}. Start at root (${root.value}).`,
    });

    while (true) {
      if (value < current.value) {
        states.push({
          data: treeToData(root),
          highlights: { active: current.id, path: [...path] },
          codeLineIndex: 4,
          description: `${value} < ${current.value}, go left`,
        });

        if (current.left === null) {
          current.left = newNode;
          states.push({
            data: treeToData(root),
            highlights: { active: newNode.id, path: [...path] },
            codeLineIndex: 5,
            description: `Left child is empty. Insert ${value} here.`,
          });
          break;
        } else {
          current = current.left;
          path.push(current.id);
        }
      } else {
        states.push({
          data: treeToData(root),
          highlights: { active: current.id, path: [...path] },
          codeLineIndex: 7,
          description: `${value} >= ${current.value}, go right`,
        });

        if (current.right === null) {
          current.right = newNode;
          states.push({
            data: treeToData(root),
            highlights: { active: newNode.id, path: [...path] },
            codeLineIndex: 8,
            description: `Right child is empty. Insert ${value} here.`,
          });
          break;
        } else {
          current = current.right;
          path.push(current.id);
        }
      }
    }
  }

  // Now demonstrate search for a value
  const searchValue = input[Math.floor(input.length / 2)];
  let current: BSTNode | null = root;
  const searchPath: string[] = [];

  states.push({
    data: treeToData(root),
    highlights: {},
    codeLineIndex: 10,
    description: `Now searching for value ${searchValue} in the BST.`,
  });

  while (current) {
    searchPath.push(current.id);
    states.push({
      data: treeToData(root),
      highlights: { active: current.id, path: [...searchPath] },
      codeLineIndex: 11,
      description: `Visiting node ${current.value}. Looking for ${searchValue}.`,
    });

    if (searchValue === current.value) {
      states.push({
        data: treeToData(root),
        highlights: { active: current.id, path: [...searchPath], custom: { found: [current.id] } },
        codeLineIndex: 12,
        description: `Found ${searchValue}! Search complete.`,
      });
      break;
    } else if (searchValue < current.value) {
      states.push({
        data: treeToData(root),
        highlights: { active: current.id, path: [...searchPath] },
        codeLineIndex: 13,
        description: `${searchValue} < ${current.value}, search left subtree.`,
      });
      current = current.left;
    } else {
      states.push({
        data: treeToData(root),
        highlights: { active: current.id, path: [...searchPath] },
        codeLineIndex: 14,
        description: `${searchValue} > ${current.value}, search right subtree.`,
      });
      current = current.right;
    }
  }

  return states;
};

export const bst: AlgorithmVisualization = {
  slug: 'binary-search-tree',
  name: 'Binary Search Tree',
  category: 'Trees',
  description: 'A binary tree where each node has at most two children and maintains the property that left child < parent < right child.',
  longDescription: `A Binary Search Tree (BST) is a binary tree data structure where each node has a value, and for every node:
- All values in its left subtree are less than the node's value
- All values in its right subtree are greater than or equal to the node's value

This property makes BSTs efficient for searching, insertion, and deletion operations, all achievable in O(log n) time on average for balanced trees.

However, in the worst case (when elements are inserted in sorted order), the tree degenerates into a linked list, and operations become O(n). Self-balancing BSTs like AVL trees and Red-Black trees address this limitation.`,
  complexity: {
    timeBest: 'O(log n)',
    timeAverage: 'O(log n)',
    timeWorst: 'O(n)',
    space: 'O(n)',
  },
  codeSamples: [
    {
      language: 'Pseudocode',
      code: `function insert(root, value):
  if root is null:
    return new Node(value)
  
  if value < root.value:
    root.left = insert(root.left, value)
  else:
    // value >= root.value
    root.right = insert(root.right, value)
  return root

function search(root, value):
  if root is null:
    return null  // Not found
  if value == root.value:
    return root  // Found!
  if value < root.value:
    return search(root.left, value)
  else:
    return search(root.right, value)`,
    },
    {
      language: 'JavaScript',
      code: `class BSTNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

function insert(root, value) {
  if (!root) return new BSTNode(value);
  
  if (value < root.value) {
    root.left = insert(root.left, value);
  } else {
    root.right = insert(root.right, value);
  }
  return root;
}

function search(root, value) {
  if (!root) return null;
  if (value === root.value) return root;
  if (value < root.value)
    return search(root.left, value);
  else
    return search(root.right, value);
}`,
    },
    {
      language: 'Python',
      code: `class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

def insert(root, value):
    if root is None:
        return Node(value)
    
    if value < root.value:
        root.left = insert(root.left, value)
    else:
        root.right = insert(root.right, value)
    return root

def search(root, value):
    if root is None:
        return None
    if value == root.value:
        return root
    if value < root.value:
        return search(root.left, value)
    else:
        return search(root.right, value)`,
    },
  ],
  defaultInput: [50, 30, 70, 20, 40, 60, 80],
  generateStates,
  inputType: 'tree',
  inputConstraints: {
    minLength: 2,
    maxLength: 15,
    minValue: 1,
    maxValue: 99,
  },
};
