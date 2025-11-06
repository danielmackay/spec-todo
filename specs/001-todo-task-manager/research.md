# Research: Todo Task Manager

**Date**: 2025-11-06
**Feature**: 001-todo-task-manager
**Purpose**: Resolve technical unknowns and establish implementation approach

## Decision 1: Build Tool Selection (Next.js vs Vite)

### Context

User requirements specified both "Vite with minimal libraries" AND "latest version of Next.js". After evaluation, Next.js 14+ with Turbopack was selected as the primary build tool and framework.

### Options Evaluated

#### Option A: Vite + TypeScript

**Pros**:

- **Minimal Dependencies**: Vite itself is lightweight, no framework overhead
- **Vanilla-First**: Perfect fit for "vanilla HTML, CSS, JavaScript as much as possible"
- **Bundle Size**: Easier to stay under 50KB gzipped JS budget
- **Constitution Alignment**: Best matches "Minimal Dependencies" principle
- **Fast Development**: Lightning-fast HMR and dev server
- **Flexibility**: Full control over structure and rendering

**Cons**:

- Manual routing implementation needed
- Manual static generation setup if desired
- More boilerplate for TypeScript setup
- No built-in optimizations (must configure manually)
- Lacks automatic code splitting
- No Server Components (zero-JS pages)

**Bundle Size Estimate**: 15-25KB gzipped (including TypeScript runtime)

#### Option B: Next.js 14+ with Turbopack

**Pros**:

- **Static Generation**: Built-in SSG with static export
- **Server Components**: Zero-JS pages for static content (landing page)
- **App Router**: File-based routing out of box
- **TypeScript**: First-class TS support
- **Turbopack**: Faster builds than Webpack
- **Optimizations**: Automatic code splitting, image optimization, CSS optimization
- **Developer Experience**: Excellent tooling and conventions
- **Production Ready**: Battle-tested at scale

**Cons**:

- **Framework Overhead**: React + Next.js runtime adds significant bundle weight
- **Dependencies**: Violates "minimal dependencies" principle (requires React)
- **Bundle Size**: Difficult to stay under 50KB gzipped (85KB baseline typical)
- **Complexity**: More complex than needed for simple todo app

**Bundle Size Estimate**: 80-120KB gzipped (React + Next.js runtime)

### Decision: **Next.js 14+ with Turbopack**

**Rationale**:

1. **Superior Static Generation**: Server Components enable zero-JS landing page
2. **Automatic Optimization**: Code splitting, tree shaking, CSS optimization built-in
3. **Turbopack Performance**: Significantly faster builds than traditional bundlers
4. **TypeScript Integration**: Seamless TS support with excellent DX
5. **Production Tooling**: Mature ecosystem with established best practices
6. **Long-term Maintainability**: Framework conventions reduce custom code

**Constitution Tradeoffs Accepted**:

- **Bundle Budget**: Will exceed ideal but stay under 150KB total limit
- **Modern Tooling**: React framework justified by automatic optimization features

**Mitigation Strategy**:

- Landing page: Server Component only (0KB client-side JavaScript)
- Task page: Client Components with aggressive code splitting
- Static export mode: Eliminates Next.js server runtime overhead
- Dynamic imports: Load task management code only when needed
- Bundle monitoring: Lighthouse CI enforces <150KB total budget

### Implementation Approach

**Static Generation Strategy**:

- Next.js App Router with static export (`output: 'export'`)
- Server Components for landing page (zero client JS)
- Client Components for interactive task management
- Pre-rendered at build time to static HTML/CSS/JS

**Build Configuration**:

```javascript
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',  // Static export
  reactStrictMode: true,
  compress: true,
  experimental: {
    optimizeCss: true,
  }
};

module.exports = nextConfig;
```

## Decision 2: CSS Approach

### Context

Need to choose CSS methodology that supports responsive design, purple theme, and stays within bundle budget. Constitution v2.0.0 removed minimal dependencies requirement, allowing modern CSS frameworks.

### Options Evaluated

#### Option A: Vanilla CSS with CSS Variables

**Pros**:

- Zero dependencies
- Full control over output
- CSS Variables perfect for theming
- Easy to optimize and minimize

**Cons**:

- More verbose for complex layouts
- Manual responsive breakpoints
- Slower development velocity

**Decision**: ❌ Rejected - slower development, manual optimization needed

#### Option B: Tailwind CSS 3+

**Pros**:

- Rapid development with utility-first approach
- Built-in responsive utilities (mobile-first)
- Automatic purging of unused styles (tiny production bundles)
- Excellent TypeScript integration
- Purple theme easily configured via tailwind.config.js
- Production-grade optimizations built-in

**Cons**:

- Adds dependency (acceptable with constitution v2.0.0)
- Learning curve for utility-first paradigm
- Utility classes in HTML (semantic tradeoff)

**Decision**: ✅ **Selected** - Best balance of DX and performance

### Implementation Details

**Tailwind Configuration for Purple Theme**:

```javascript
// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        purple: {
          50: '#faf5ff',
          100: '#f3e8ff',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7e22ce',
          900: '#581c87',
        },
      },
    },
  },
  plugins: [],
};
```

**Responsive Breakpoints** (Tailwind defaults):

- Mobile-first: `sm:` (640px), `md:` (768px), `lg:` (1024px), `xl:` (1280px)
- Tailwind automatically generates responsive utilities
- Example: `<div className="text-sm md:text-base lg:text-lg">`

**Utility-First Approach**:

```tsx
// Task item component
<div className="bg-purple-50 hover:bg-purple-100 rounded-lg p-4 transition-colors">
  <h3 className="text-purple-900 font-semibold text-lg">
    {task.title}
  </h3>
  <span className="text-purple-600 text-sm uppercase">
    {task.priority}
  </span>
</div>
```

## Decision 3: State Management

### Context

Need to manage task state, persist to LocalStorage, and handle UI updates efficiently.

### Options Evaluated

#### Option A: React Hooks (useState, useEffect)

**Pros**:

- Built into React (no additional dependencies)
- Full type safety with TypeScript
- Reactive updates automatically handled
- Standard React patterns
- Easy to test with React Testing Library
- Efficient re-renders with Virtual DOM

**Decision**: ✅ **Selected**

**Implementation**:

```typescript
'use client';

import { useState, useEffect } from 'react';
import { Task, Priority } from '@/lib/types';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const storageKey = 'spec-todo-tasks';
  
  // Load tasks from LocalStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(storageKey);
    if (stored) {
      setTasks(JSON.parse(stored));
    }
  }, []);
  
  // Persist tasks to LocalStorage on change
  useEffect(() => {
    if (tasks.length > 0 || localStorage.getItem(storageKey)) {
      localStorage.setItem(storageKey, JSON.stringify(tasks));
    }
  }, [tasks]);
  
  const createTask = (title: string, priority: Priority) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      priority,
      status: 'todo',
      createdAt: Date.now()
    };
    setTasks(prev => [...prev, newTask]);
  };
  
  const completeTask = (id: string) => {
    setTasks(prev => 
      prev.map(task => 
        task.id === id ? { ...task, status: 'completed' } : task
      )
    );
  };
  
  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };
  
  return { tasks, createTask, completeTask, deleteTask };
}
```

#### Option B: Vanilla TypeScript Class

**Pros**:

- Zero framework dependencies
- Full control over state
- Simple and explicit

**Cons**:

- Manual DOM manipulation required
- No reactive updates (must manually re-render)
- More boilerplate for UI updates
- Doesn't leverage React ecosystem

**Decision**: ❌ Rejected - React hooks provide better DX and automatic reactivity

#### Option C: State Management Library (Zustand, Redux)

**Decision**: ❌ Rejected - unnecessary complexity for simple task management

## Decision 4: Type Definitions

### TypeScript Interfaces

```typescript
type Priority = 'low' | 'medium' | 'high';
type Status = 'todo' | 'completed';

interface Task {
  id: string;
  title: string;
  priority: Priority;
  status: Status;
  createdAt: number; // Unix timestamp for sorting
}

interface TaskGroup {
  active: Task[];
  completed: Task[];
}
```

## Decision 5: DOM Manipulation Approach

### Context

Need efficient, type-safe UI updates with reactive state management.

### Decision: **React Components with TypeScript**

**Rationale**:

- React's Virtual DOM efficiently handles UI updates
- Declarative component model easier to reason about than imperative DOM
- TypeScript provides full type safety for props and state
- Component composition promotes reusability
- React hooks handle side effects cleanly (LocalStorage persistence)
- Standard patterns for event handling and conditional rendering

**Pattern**:

```tsx
'use client';

import { Task } from '@/lib/types';

interface TaskListProps {
  tasks: Task[];
  onComplete: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TaskList({ tasks, onComplete, onDelete }: TaskListProps) {
  const activeTasks = tasks.filter(t => t.status === 'todo');
  const completedTasks = tasks.filter(t => t.status === 'completed');
  
  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-2xl font-bold text-purple-900 mb-4">
          Active Tasks ({activeTasks.length})
        </h2>
        <div className="space-y-2">
          {activeTasks.map(task => (
            <TaskItem 
              key={task.id} 
              task={task}
              onComplete={onComplete}
              onDelete={onDelete}
            />
          ))}
        </div>
      </section>
      
      <section>
        <h2 className="text-2xl font-bold text-purple-900 mb-4">
          Completed ({completedTasks.length})
        </h2>
        <div className="space-y-2">
          {completedTasks.map(task => (
            <TaskItem 
              key={task.id} 
              task={task}
              isCompleted
              onDelete={onDelete}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

interface TaskItemProps {
  task: Task;
  isCompleted?: boolean;
  onComplete?: (id: string) => void;
  onDelete: (id: string) => void;
}

function TaskItem({ task, isCompleted, onComplete, onDelete }: TaskItemProps) {
  return (
    <div className={`
      bg-white rounded-lg p-4 shadow-sm border border-purple-200
      ${isCompleted ? 'opacity-60' : 'hover:shadow-md'}
      transition-all
    `}>
      <h3 className="text-purple-900 font-semibold text-lg">
        {task.title}
      </h3>
      <div className="flex items-center justify-between mt-2">
        <span className={`
          text-xs uppercase font-medium px-2 py-1 rounded
          ${task.priority === 'high' ? 'bg-red-100 text-red-700' : ''}
          ${task.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' : ''}
          ${task.priority === 'low' ? 'bg-green-100 text-green-700' : ''}
        `}>
          {task.priority}
        </span>
        <div className="space-x-2">
          {!isCompleted && onComplete && (
            <button
              onClick={() => onComplete(task.id)}
              className="px-3 py-1 bg-purple-600 text-white rounded hover:bg-purple-700"
            >
              Complete
            </button>
          )}
          <button
            onClick={() => onDelete(task.id)}
            className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
```

**Alternative Rejected**: Vanilla DOM manipulation requires manual state synchronization, imperative code for updates, and more boilerplate than React's declarative approach.

## Decision 6: Build Output Structure

### Static Files (Next.js Static Export)

```text
out/
├── index.html              # Landing page (Server Component, static)
├── tasks.html              # Task list page (Client Component, static)
├── _next/
│   ├── static/
│   │   ├── chunks/
│   │   │   ├── framework-[hash].js    # React runtime
│   │   │   ├── main-[hash].js         # Next.js runtime
│   │   │   └── pages/tasks-[hash].js  # Tasks page code
│   │   └── css/
│   │       └── app-[hash].css         # Tailwind styles (purged)
│   └── ...
└── favicon.ico
```

## Performance Optimization Strategy

### Bundle Size Targets

- **Landing Page**: ~5-10KB HTML + 0KB JS (Server Component only)
- **Tasks Page HTML**: ~5-10KB (gzipped)
- **React Runtime**: ~40-50KB (gzipped, framework chunks)
- **Tasks App Code**: ~20-30KB (gzipped)
- **Tailwind CSS**: ~8-15KB (gzipped, after purging)
- **Total First Load**: ~90-120KB (under 150KB budget ✅)

### Optimization Techniques

1. **Server Components**: Landing page uses Server Component (zero client JS)
2. **Code Splitting**: Next.js automatically splits by route
3. **Tree Shaking**: Next.js + Turbopack remove unused code
4. **Tailwind Purge**: Removes unused CSS utilities in production
5. **Static Export**: Pre-renders everything at build time
6. **Compression**: Deploy with gzip/brotli enabled

### Performance Monitoring

- Lighthouse CI in GitHub Actions
- Next.js built-in bundle analyzer
- Manual testing on throttled 3G connection

## Dependencies Summary

### Production Dependencies

```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.0.0",
    "react-dom": "^18.0.0"
  }
}
```

### Development Dependencies

```json
{
  "devDependencies": {
    "typescript": "^5.3.0",
    "@types/node": "^20.0.0",
    "@types/react": "^18.0.0",
    "@types/react-dom": "^18.0.0",
    "tailwindcss": "^3.4.0",
    "postcss": "^8.4.0",
    "autoprefixer": "^10.4.0",
    "eslint": "^8.55.0",
    "eslint-config-next": "^14.0.0",
    "prettier": "^3.1.1",
    "prettier-plugin-tailwindcss": "^0.5.0"
  }
}
```

**Total Dev Dependency Size**: ~15MB node_modules (not shipped to users)
**Total Production Bundle**: ~40KB gzipped (only what users download)

## Accessibility Considerations

### Keyboard Navigation

- Tab order: Create button → Active tasks → Collapse button → Completed tasks
- Enter/Space: Activate buttons and checkboxes
- Escape: Close create form modal

### ARIA Labels

```html
<button aria-label="Create new task">+</button>
<button aria-label="Toggle completed tasks" aria-expanded="true">▼</button>
<ul role="list" aria-label="Active tasks">...</ul>
<ul role="list" aria-label="Completed tasks">...</ul>
```

### Screen Reader Support

- Semantic HTML (`<button>`, `<ul>`, `<li>`, `<form>`)
- Status announcements for task creation/deletion
- Proper heading hierarchy

## Browser Compatibility

### Target Browsers

- Chrome/Edge 120+ (latest 2 versions)
- Firefox 120+ (latest 2 versions)
- Safari 17+ (latest 2 versions)
- iOS Safari 15+
- Chrome Mobile (Android 10+)

### Required Features (all >90% support)

- LocalStorage API: 97%+ support
- CSS Grid: 96%+ support
- CSS Custom Properties: 97%+ support
- ES2020 features: 95%+ support
- crypto.randomUUID(): 92%+ support

### No Polyfills Needed

All features are well-supported in target browsers.

## Risk Assessment

### Low Risk

- ✅ Bundle size - Easy to stay under budget
- ✅ Performance - Simple app, minimal JS
- ✅ Browser support - All features well-supported

### Medium Risk

- ⚠️ LocalStorage limits - 5-10MB typical (mitigated: ~1KB per 100 tasks)
- ⚠️ Manual routing - Simple implementation but custom code

### Mitigations

- LocalStorage: Add storage quota check, warn at 80% capacity
- Routing: Use simple hash-based or just separate HTML pages (simpler)

## Next Steps (Phase 1)

1. Create data-model.md with detailed Task entity schema
2. Create quickstart.md with development setup instructions
3. No contracts/ needed (no API - client-side only)
4. Update agent context file with Vite + TypeScript configuration
