# Quickstart: Todo Task Manager

**Feature**: 001-todo-task-manager
**Last Updated**: 2025-11-06

## Project Overview

A modern todo task manager built with Next.js 14+, TypeScript, and React. Features Server Components for static pages and Client Components for interactive task management.

## Prerequisites

- **Node.js**: 18.x or higher
- **npm**: 9.x or higher (or pnpm/yarn)
- **Modern Browser**: Chrome, Firefox, Safari, or Edge (latest 2 versions)

## Initial Setup

### 1. Install Dependencies

```bash
npm install
```

This installs:

- `next` - Next.js framework with Turbopack
- `react` and `react-dom` - React 18+
- `typescript` - Type checking
- `tailwindcss` - Utility-first CSS framework
- `postcss` and `autoprefixer` - CSS processing
- `@types/react`, `@types/node` - TypeScript types
- `eslint` - Code linting (optional)
- `prettier` - Code formatting (optional)

**Note**: Modern framework approach for rapid development with automatic optimizations

### 2. Project Structure

```text
spec-todo/
├── app/
│   ├── layout.tsx          # Root layout (Server Component)
│   ├── page.tsx            # Landing page (Server Component)
│   ├── tasks/
│   │   └── page.tsx        # Tasks page (Client Component)
│   ├── globals.css         # Global styles
│   └── components/
│       ├── TaskList.tsx    # Task list (Client Component)
│       ├── TaskItem.tsx    # Individual task (Client Component)
│       └── CreateTaskForm.tsx # Form (Client Component)
├── lib/
│   ├── storage.ts          # LocalStorage wrapper
│   ├── taskService.ts      # Task CRUD operations
│   └── types.ts            # TypeScript types
├── public/
│   └── favicon.ico         # Static assets
├── next.config.js          # Next.js configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── postcss.config.js       # PostCSS configuration
├── tsconfig.json           # TypeScript config
└── package.json            # Dependencies
```

## Development

### Start Dev Server

```bash
```bash
npm run dev
```

- Opens at `http://localhost:3000`
- Turbopack-powered fast refresh
- TypeScript errors shown in console
- CSS changes apply instantly

### Available Commands

```bash
npm run dev          # Start development server with Turbopack
npm run build        # Build for production (static export)
npm start            # Start production server (for testing)
npm run type-check   # Run TypeScript type checking
npm run lint         # Run ESLint (optional)
npm run format       # Format code with Prettier (optional)
npm run format:check # Check if code is formatted (optional)
```

## Building for Production

### Build

```bash
npm run build
```

**Output**: `out/` directory with optimized static files (using `output: 'export'`)

**Build Process**:

1. TypeScript compilation
2. Server Components rendered to static HTML
3. Client Components bundled with code splitting
4. CSS optimization and extraction
5. Image optimization (if Next.js Image used)
6. Asset hashing for cache busting
7. Bundle size analysis

**Expected Bundle Sizes**:

- Landing page (SSR): ~0-5KB JS gzipped (Server Component only)
- Tasks page JS bundle: ~80-100KB gzipped (React runtime + app code)
- Global CSS: ~8-12KB gzipped
- **Total First Load**: ~90-120KB gzipped (under 150KB budget)

### Preview Production Build

```bash
npm start
```

Opens production build at `http://localhost:3000` for testing (note: requires `npm run build` first).

### Deploy

The `out/` folder contains static files ready to deploy to any static host:

- **Vercel**: `vercel --prod` (native Next.js support)
- **Netlify**: Drag-and-drop `out/` folder or connect Git repo
- **GitHub Pages**: Copy `out/` to `gh-pages` branch
- **AWS S3**: `aws s3 sync out/ s3://your-bucket --acl public-read`
- **Cloudflare Pages**: Connect Git repo or upload `out/` directory

## Code Style Guide

### TypeScript

**Naming Conventions**:

```typescript
// Interfaces: PascalCase
interface Task { }
interface TaskGroup { }

// Types: PascalCase
type Priority = 'low' | 'medium' | 'high';

// Components: PascalCase
function TaskItem() { }
function CreateTaskForm() { }

// Functions: camelCase
function createTask() { }
function sortTasks() { }

// Constants: UPPER_SNAKE_CASE
const STORAGE_KEY = 'spec-todo-tasks';
const PRIORITY_ORDER = { high: 1, medium: 2, low: 3 };

// Variables: camelCase
const taskList = [];
const isCompleted = false;
```

**File Organization**:

```typescript
// 1. Imports
import { Task, Priority } from './types';

// 2. Constants
const STORAGE_KEY = 'spec-todo-tasks';

// 3. Types/Interfaces (if not in types.ts)
interface LocalData {
  tasks: Task[];
}

// 4. Main code
export class TaskService {
  // ...
}

// 5. Helper functions
function sanitizeTitle(title: string): string {
  return title.trim();
}
```

**Strict TypeScript**:

```typescript
// ✅ Good - explicit types
function createTask(title: string, priority: Priority): Task {
  return { /* ... */ };
}

// ❌ Bad - implicit any
function createTask(title, priority) {
  return { /* ... */ };
}

// ✅ Good - null checks
const element = document.getElementById('tasks');
if (element) {
  element.innerHTML = '...';
}

// ❌ Bad - unchecked null
document.getElementById('tasks')!.innerHTML = '...'; // Avoid !
```

### Tailwind CSS

**Utility-First Approach**:

```tsx
// ✅ Good - Tailwind utilities
<div className="bg-purple-50 hover:bg-purple-100 rounded-lg p-4 transition-colors">
  <h3 className="text-purple-900 font-semibold text-lg">
    {task.title}
  </h3>
</div>

// ✅ Good - Responsive with Tailwind
<div className="text-sm md:text-base lg:text-lg">
  <button className="px-4 py-2 sm:px-6 sm:py-3">
    Create Task
  </button>
</div>

// ❌ Bad - Inline styles (defeats Tailwind's purging)
<div style={{ backgroundColor: '#faf5ff' }}>
  {task.title}
</div>
```

**Mobile-First Responsive**:

```tsx
// Base styles apply to mobile (320px+)
// Use breakpoint prefixes for larger screens
<div className="p-4 md:p-5 lg:p-6 text-base md:text-lg">
  <h2 className="text-xl md:text-2xl lg:text-3xl">
    Task List
  </h2>
</div>
```

**Purple Theme Configuration**:

```javascript
// tailwind.config.js
module.exports = {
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
};
```

**Example Component**:

```tsx
// TaskItem.tsx
export function TaskItem({ task }: { task: Task }) {
  return (
    <div className={`
      bg-white rounded-lg p-4 shadow-sm border border-purple-200
      ${task.status === 'completed' ? 'opacity-60' : ''}
      hover:shadow-md transition-shadow
    `}>
      <h3 className="text-purple-900 font-semibold text-lg">
        {task.title}
      </h3>
      <span className={`
        text-xs uppercase font-medium px-2 py-1 rounded
        ${task.priority === 'high' ? 'bg-red-100 text-red-700' : ''}
        ${task.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' : ''}
        ${task.priority === 'low' ? 'bg-green-100 text-green-700' : ''}
      `}>
        {task.priority}
      </span>
    </div>
  );
}
```

### React Components

**Component Structure**:

```tsx
'use client'; // For Client Components

import { useState } from 'react';
import { Task, Priority } from '@/lib/types';

interface TaskListProps {
  initialTasks: Task[];
}

export function TaskList({ initialTasks }: TaskListProps) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  
  // Component logic...
  
  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
}
```

### HTML

**Semantic Structure**:

```html
<!-- ✅ Good - semantic HTML -->
<main className="min-h-screen bg-purple-50 p-4">
  <header className="mb-8">
    <h1 className="text-3xl font-bold text-purple-900">My Tasks</h1>
    <button 
      className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
      aria-label="Create new task"
    >
      + New Task
    </button>
  </header>
  
  <section class="task-section">
    <h2>Active Tasks</h2>
    <ul class="task-list" role="list" aria-label="Active tasks">
      <li class="task-item">...</li>
    </ul>
  </section>
</main>

<!-- ❌ Bad - div soup -->
<div class="page">
  <div class="header">
    <div class="title">My Tasks</div>
    <div class="button">+ New Task</div>
  </div>
</div>
```

## Testing Strategy

### Manual Testing (Primary Method)

Per constitution, manual testing is the primary approach for static sites.

**Test Checklist**:

1. **Responsive Testing**
   - [ ] Mobile: 320px, 375px, 414px widths
   - [ ] Tablet: 768px, 834px widths
   - [ ] Desktop: 1024px, 1440px, 1920px widths
   - [ ] No horizontal scrolling at any width

2. **Browser Testing**
   - [ ] Chrome (latest 2 versions)
   - [ ] Firefox (latest 2 versions)
   - [ ] Safari (latest 2 versions)
   - [ ] Edge (latest 2 versions)
   - [ ] Mobile Safari (iOS 15+)
   - [ ] Chrome Mobile (Android 10+)

3. **Feature Testing**
   - [ ] Create task with each priority level
   - [ ] Complete a task (moves to completed section)
   - [ ] Delete active and completed tasks
   - [ ] Collapse/expand completed section
   - [ ] Tasks persist after page refresh
   - [ ] Validation: empty title shows error
   - [ ] Sorting: high → medium → low in each group

4. **Accessibility Testing**
   - [ ] Keyboard navigation (Tab, Enter, Space, Escape)
   - [ ] Screen reader announces task actions
   - [ ] All buttons have aria-labels
   - [ ] Color contrast meets WCAG AA standards
   - [ ] Touch targets minimum 44x44px

5. **Performance Testing**
   - [ ] Lighthouse score: Performance ≥90
   - [ ] Lighthouse score: Accessibility ≥95
   - [ ] Lighthouse score: Best Practices ≥95
   - [ ] Lighthouse score: SEO ≥90
   - [ ] Bundle size <50KB gzipped
   - [ ] Load time <2s on 3G throttled

### Automated Testing (Optional)

```bash
# Lighthouse CI (recommended)
npm install -g @lhci/cli
lhci autorun

# Bundle size check
npm run build
ls -lh dist/assets/*.js
```

## Performance Optimization

### Build Configuration

**next.config.js**:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',  // Static export for hosting anywhere
  reactStrictMode: true,
  compress: true,    // Enable gzip compression
  
  // Optimize production bundle
  experimental: {
    optimizeCss: true,  // CSS optimization
  },
  
  // Webpack customization (optional)
  webpack: (config, { isServer }) => {
    if (!isServer) {
      // Drop console.logs in production
      config.optimization.minimizer = config.optimization.minimizer.map(plugin => {
        if (plugin.constructor.name === 'TerserPlugin') {
          plugin.options.terserOptions.compress.drop_console = true;
        }
        return plugin;
      });
    }
    return config;
  }
};

module.exports = nextConfig;
```

### CSS Optimization

```bash
# Automatic via Next.js
# - CSS Modules with automatic minification
# - PostCSS with autoprefixer
# - Unused CSS removal via tree-shaking
# - Critical CSS inlining
```

### Asset Optimization

- **Images**: Use WebP with JPEG fallback (if adding images later)
- **Fonts**: Subset fonts, use `font-display: swap`
- **Icons**: Inline SVG (not external files)

## Common Issues & Solutions

### Issue: TypeScript errors in IDE but builds successfully

**Solution**: Restart TypeScript server in VS Code

```bash
# In VS Code: Cmd+Shift+P → "TypeScript: Restart TS Server"
```

### Issue: LocalStorage quota exceeded

**Solution**: Check storage usage and warn users

```typescript
try {
  localStorage.setItem('spec-todo-tasks', JSON.stringify(tasks));
} catch (e) {
  if (e instanceof DOMException && e.name === 'QuotaExceededError') {
    alert('Storage limit reached. Please delete some tasks.');
  }
}
```

### Issue: Slow performance with 100+ tasks

**Solution**: Implement virtual scrolling (future enhancement) or limit tasks

```typescript
const MAX_TASKS = 500;
if (tasks.length >= MAX_TASKS) {
  alert('Maximum task limit reached. Please delete some tasks.');
  return;
}
```

## Development Workflow

### 1. Start New Feature

```bash
git checkout -b feature/my-feature
npm run dev
```

### 2. Make Changes

- Edit TypeScript/CSS files
- Check browser for live updates
- Verify no TypeScript errors

### 3. Test

```bash
npm run type-check
npm run lint
npm run format
npm run build
npm run preview
```

### 4. Commit

```bash
git add .
git commit -m "feat: add my feature"
```

### 5. Validate Production

```bash
# Run Lighthouse
npm run build
npm start
# Open http://localhost:3000
# Run Lighthouse in Chrome DevTools

# Check bundle size
du -sh out/
ls -lh out/_next/static/chunks/*.js
```

## Resources

### Documentation

- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [MDN Web Docs](https://developer.mozilla.org/)

### Tools

- [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci)
- [Next.js Bundle Analyzer](https://www.npmjs.com/package/@next/bundle-analyzer)
- [Can I Use](https://caniuse.com/) - Browser compatibility

### Constitution Reference

See [.specify/memory/constitution.md](../../../.specify/memory/constitution.md) for:

- Performance budgets (FCP, LCP, TTI, bundle size)
- Browser support requirements
- Code quality standards
- Responsive breakpoints
