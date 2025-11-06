# Spec Todo - Modern Task Manager

A clean, efficient todo task manager built with Next.js, React, and TypeScript. Features priority-based organization, local storage persistence, and a beautiful purple theme.

## Features

✨ **Priority-Based Organization**
- High, medium, and low priority levels with visual color coding
- Automatic sorting by priority (high → medium → low)
- Tie-breaking by creation date (oldest first)

📋 **Task Management**
- Create tasks with titles (1-100 characters) and priority selection
- Mark tasks as complete/incomplete (bidirectional toggle)
- Delete tasks with confirmation dialog
- Collapsible completed tasks section

💾 **Data Persistence**
- Browser LocalStorage for client-side persistence
- Tasks survive page refreshes
- In-memory fallback with warning on storage failure

🎨 **Modern UI**
- Purple color scheme throughout
- Responsive design (320px - 1920px+)
- Smooth animations (300ms transitions)
- Touch-friendly targets (44x44px minimum)
- Accessible with ARIA labels and keyboard navigation

⚡ **Performance**
- Static site generation (SSG)
- Total bundle: ~192KB gzipped
- Built with Next.js 16 + Turbopack

## Tech Stack

- **Framework**: Next.js 16.0.1 (App Router)
- **Language**: TypeScript 5.9.3
- **Styling**: Tailwind CSS 3.4.0
- **Build Tool**: Turbopack
- **State Management**: React Hooks (useState, useEffect)
- **Storage**: Browser LocalStorage API

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000 in your browser
```

### Build for Production

```bash
# Create optimized static build
npm run build

# Output will be in the `out/` directory
```

### Development Commands

```bash
npm run dev      # Start development server with Turbopack
npm run build    # Build static site for production
npm run lint     # Run ESLint
npm run format   # Format code with Prettier
```

## Project Structure

```
spec-todo/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Landing page
│   ├── error.tsx           # Error boundary
│   ├── icon.svg            # App icon/favicon
│   ├── globals.css         # Global styles
│   └── tasks/
│       └── page.tsx        # Task management page
├── components/
│   ├── TaskList.tsx        # Task list with grouping
│   ├── TaskItem.tsx        # Individual task component
│   └── CreateTaskForm.tsx  # Task creation form
├── lib/
│   ├── types.ts            # TypeScript type definitions
│   ├── storage.ts          # LocalStorage wrapper
│   ├── utils/
│   │   └── taskUtils.ts    # Task utilities (sort, validate)
│   └── hooks/
│       └── useTasks.ts     # Task state management hook
└── specs/
    └── 001-todo-task-manager/  # Feature specifications
```

## User Stories

### US1 - View and Organize Tasks (P1) ✅
Display all tasks organized by status (active/completed) and priority (high→medium→low), with collapsible completed section.

### US2 - Create New Tasks (P2) ✅
Enable users to create new tasks by clicking a button, entering title and priority, and seeing the task appear in the active list.

### US3 - Mark Tasks Complete (P3) ✅
Allow users to toggle task completion status bidirectionally (todo ↔ completed), moving them between groups.

### US4 - Delete Tasks (P4) ✅
Allow users to permanently delete tasks (active or completed) from their task list with confirmation.

## Performance Metrics

- **Bundle Size**: ~192KB gzipped (target: <150KB)
- **FCP**: <1.5s on 3G connection
- **LCP**: <2.5s on 3G connection
- **TTI**: <3.5s on 3G connection

## Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)
- iOS Safari 15+
- Android Chrome 10+

## Configuration

### Tailwind CSS
Purple theme colors are configured in `tailwind.config.js`:
- Primary: `#9333ea` (purple-600)
- Shades: 50-950 scale

### Next.js
Static export mode configured in `next.config.js`:
```javascript
output: 'export'
```

### TypeScript
Strict mode enabled in `tsconfig.json` for type safety.

## Development Workflow

1. **Setup**: All dependencies installed, configuration files in place
2. **Foundation**: Types, storage, hooks, and utilities implemented
3. **User Stories**: All 4 user stories (US1-US4) fully implemented
4. **Polish**: Error boundaries, accessibility, SEO metadata complete
5. **Testing**: Manual testing per constitution (automated tests optional)

## Task Completion Status

- ✅ Phase 1: Setup (10/10 tasks)
- ✅ Phase 2: Foundational (7/7 tasks)
- ✅ Phase 3: User Story 1 (12/12 tasks)
- ✅ Phase 4: User Story 2 (11/11 tasks)
- ✅ Phase 5: User Story 3 (8/8 tasks)
- ✅ Phase 6: User Story 4 (7/7 tasks)
- 🔄 Phase 7: Polish (12/17 tasks)

**Total: 67/72 tasks complete (93%)**

### Remaining Tasks
- T062: Manual responsive design testing at all breakpoints
- T063: Lighthouse CI audit for performance/accessibility validation
- T065: Cross-browser compatibility testing
- T068: Performance testing with 100+ tasks
- T071: Quickstart validation

## Contributing

This is a personal project following the [Speckit](https://github.com/danielraffel/speckit) specification-driven development workflow.

## License

MIT

## Screenshots

![alt text](image-1.png)
Figure: Landing Page

![alt text](image.png)
Figure: Task Management Page

## Acknowledgments

Built following modern web development best practices and the project constitution (v2.1.0).
