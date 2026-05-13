# AlgoViz Pro

**Interactive Data Structures & Algorithms Visualization Platform**

An educational full-stack web application where users can interactively visualize classic data structures and algorithms, step through animations, see highlighted source code, and practice with quizzes.

![Tech Stack](https://img.shields.io/badge/React-18-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue) ![Node.js](https://img.shields.io/badge/Node.js-20+-green) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-blue)

---

## Features

- **Interactive Animations**: Play, pause, step forward/backward with adjustable speed
- **Synchronized Code Highlighting**: See which line executes at each step
- **Multiple Language Support**: Pseudocode, JavaScript, Python, C++ views
- **Custom Inputs**: Supply your own data (arrays, trees, graphs)
- **Quiz System**: MCQ quizzes with instant feedback and scoring
- **User Accounts**: Save progress, track performance by category
- **Mobile Responsive**: Works on desktop, tablet, and mobile
- **Extensible Architecture**: Easy to add new algorithms

## Algorithms Visualized

| Category | Algorithms |
|----------|-----------|
| Sorting | Bubble Sort*, Selection Sort, Insertion Sort, Merge Sort, Quick Sort |
| Trees | Binary Search Tree*, AVL Tree |
| Graph Algorithms | BFS*, DFS, Dijkstra's, Prim's, Kruskal's |
| Basic DS | Array, Linked List, Stack, Queue |
| Heaps | Binary Heap |
| Advanced | Union-Find, Segment Tree |

\* = Full visualization implemented in Phase 1

---

## Quick Start

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL 14+ (for full backend features)

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd DSAVisz

# Install all dependencies
npm run install:all
# Or install individually
npm install --prefix frontend
npm install --prefix backend

# Copy environment variables
cp .env.example .env
# Edit .env with your database credentials
```

### Database Setup

```bash
# Create the database
createdb algoviz_pro

# Run migrations
npm run db:migrate --prefix backend

# Seed initial data (algorithms, quiz questions)
npx tsx backend/src/config/seed.ts
```

### Development

```bash
# Run both frontend and backend concurrently
npm run dev

# Or run separately:
npm run dev:frontend   # Vite dev server on :5173
npm run dev:backend    # Express API on :3001
```

### Production Build

```bash
npm run build

# Start production server
npm run start
```

---

## Project Structure

```
DSAVisz/
├── frontend/                    # React + TypeScript + Vite frontend
│   ├── src/
│   │   ├── algorithms/          # Algorithm visualization logic
│   │   │   ├── index.ts         # Registry of all algorithms
│   │   │   ├── bubbleSort.ts    # Bubble Sort state generator
│   │   │   ├── bst.ts           # BST insert/search visualization
│   │   │   └── bfs.ts           # BFS graph traversal
│   │   ├── components/          # Reusable React components
│   │   │   ├── AnimationPlayer.tsx   # Generic player with controls
│   │   │   ├── CodeViewer.tsx        # Syntax-highlighted code panel
│   │   │   ├── Navbar.tsx            # Navigation bar
│   │   │   ├── Footer.tsx            # Footer component
│   │   │   └── renderers/            # Visual renderers per data type
│   │   │       ├── ArrayRenderer.tsx
│   │   │       ├── TreeRenderer.tsx
│   │   │       └── GraphRenderer.tsx
│   │   ├── pages/               # Page components (React Router)
│   │   │   ├── HomePage.tsx
│   │   │   ├── AlgorithmsPage.tsx
│   │   │   ├── VisualizationPage.tsx
│   │   │   ├── QuizPage.tsx
│   │   │   ├── LoginPage.tsx
│   │   │   ├── RegisterPage.tsx
│   │   │   ├── ProfilePage.tsx
│   │   │   └── AboutPage.tsx
│   │   ├── context/             # React Context providers
│   │   │   └── AuthContext.tsx
│   │   ├── types/               # TypeScript type definitions
│   │   │   └── index.ts
│   │   ├── utils/               # Utility functions
│   │   │   └── api.ts           # API client
│   │   └── styles/              # Global CSS / Tailwind
│   │       └── index.css
│   ├── tailwind.config.js
│   ├── vite.config.ts
│   └── package.json
│
├── backend/                     # Node.js + Express + TypeScript API
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.ts      # PostgreSQL pool
│   │   │   ├── migrate.ts       # DB schema migration
│   │   │   └── seed.ts          # Initial data seeder
│   │   ├── middleware/
│   │   │   ├── auth.ts          # JWT authentication
│   │   │   └── validate.ts      # Request validation
│   │   ├── routes/
│   │   │   ├── auth.ts          # Auth endpoints
│   │   │   ├── algorithms.ts    # Algorithm CRUD
│   │   │   └── quiz.ts          # Quiz endpoints
│   │   ├── types/
│   │   │   └── index.ts
│   │   └── index.ts             # Express app entry
│   ├── tsconfig.json
│   └── package.json
│
├── .env.example                 # Environment variables template
├── .gitignore
├── package.json                 # Root package.json with scripts
└── README.md
```

---

## Adding a New Algorithm Visualization

The platform is designed so adding new algorithms is straightforward:

### 1. Create the Algorithm Module

Create a new file in `frontend/src/algorithms/`:

```typescript
// frontend/src/algorithms/myAlgorithm.ts
import { AlgorithmVisualization, VisualizationState } from '../types';

const generateStates = (input: any): VisualizationState[] => {
  const states: VisualizationState[] = [];
  
  // Generate step-by-step states
  states.push({
    data: /* snapshot of your data structure */,
    highlights: {
      comparing: [],   // indices being compared
      swapping: [],    // indices being swapped
      sorted: [],      // indices in final position
      active: null,    // currently active node/index
      visited: [],     // visited nodes (for graphs)
    },
    codeLineIndex: 0,  // which line to highlight in code viewer
    description: 'Step description for the user',
  });
  
  // ... generate more states as the algorithm progresses
  
  return states;
};

export const myAlgorithm: AlgorithmVisualization = {
  slug: 'my-algorithm',
  name: 'My Algorithm',
  category: 'Category Name',
  description: 'Short one-line description',
  longDescription: 'Multi-paragraph detailed explanation...',
  complexity: {
    timeBest: 'O(n)',
    timeAverage: 'O(n log n)',
    timeWorst: 'O(n²)',
    space: 'O(1)',
  },
  codeSamples: [
    { language: 'Pseudocode', code: '...' },
    { language: 'JavaScript', code: '...' },
  ],
  defaultInput: [5, 3, 8, 1],  // or graph/tree input
  generateStates,
  inputType: 'array',  // 'array' | 'tree' | 'graph' | 'custom'
  inputConstraints: { minLength: 2, maxLength: 20 },
};
```

### 2. Register the Algorithm

Add it to `frontend/src/algorithms/index.ts`:

```typescript
import { myAlgorithm } from './myAlgorithm';

export const algorithmRegistry: Record<string, AlgorithmVisualization> = {
  // ... existing algorithms
  'my-algorithm': myAlgorithm,
};
```

### 3. Add to Algorithm List

Add the algorithm to the list in `AlgorithmsPage.tsx` with `hasViz: true`.

### 4. (Optional) Add Quiz Questions

Insert questions into the database or add to the fallback data in `QuizPage.tsx`.

---

## Adding Quiz Questions

### Via Database (when backend is running)

Insert into the `quiz_questions` table:

```sql
INSERT INTO quiz_questions (algorithm_id, category_id, question_text, options, correct_answer, explanation, difficulty)
VALUES (
  (SELECT id FROM algorithms WHERE slug = 'bubble-sort'),
  (SELECT id FROM algorithm_categories WHERE slug = 'sorting'),
  'Your question here?',
  '["Option A", "Option B", "Option C", "Option D"]',
  2,  -- 0-indexed correct answer
  'Explanation of the correct answer',
  'medium'
);
```

### Via Fallback Data (for development)

Add questions to the `fallbackQuestions` object in `frontend/src/pages/QuizPage.tsx`.

---

## API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Create account | - |
| POST | `/api/auth/login` | Login | - |
| GET | `/api/auth/me` | Get profile | Required |
| GET | `/api/auth/stats` | Get user stats | Required |
| GET | `/api/algorithms` | List all algorithms | - |
| GET | `/api/algorithms/categories` | List categories | - |
| GET | `/api/algorithms/:slug` | Get algorithm detail | Optional |
| GET | `/api/quiz/questions` | Get quiz questions | - |
| POST | `/api/quiz/submit` | Submit quiz answers | Optional |
| GET | `/api/quiz/history` | Get quiz history | Required |

---

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://postgres:postgres@localhost:5432/algoviz_pro` |
| `JWT_SECRET` | Secret for JWT signing | - |
| `JWT_EXPIRES_IN` | Token expiration time | `7d` |
| `PORT` | Backend server port | `3001` |
| `NODE_ENV` | Environment mode | `development` |
| `FRONTEND_URL` | Frontend URL (for CORS) | `http://localhost:5173` |

---

## Design Decisions

- **Visualization State Pattern**: Each algorithm produces an array of discrete "states" that the generic player steps through. This separates algorithm logic from rendering.
- **Renderer Components**: Different data types (array, tree, graph) have dedicated SVG-based renderers, making it easy to add specialized visualizations.
- **Fallback Quiz Data**: The frontend works with or without the backend, using embedded quiz data as fallback.
- **JWT Authentication**: Stateless authentication that works well for both API usage and client-side apps.

---

## License

MIT
