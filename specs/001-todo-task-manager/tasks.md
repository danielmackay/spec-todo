# Tasks: Todo Task Manager

**Input**: Design documents from `/specs/001-todo-task-manager/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, quickstart.md

**Tests**: Manual testing per constitution - no automated tests required

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4)
- Include exact file paths in descriptions

## Path Conventions

Based on plan.md, this is a Next.js 14+ project with the following structure:

- `app/` - Next.js App Router pages and layouts
- `components/` - React components
- `lib/` - Utilities, types, and services
- `public/` - Static assets

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Initialize Next.js 14+ project with TypeScript and Turbopack at repository root
- [X] T002 [P] Install dependencies: react, react-dom, next, typescript, @types/react, @types/node
- [X] T003 [P] Install Tailwind CSS dependencies: tailwindcss, postcss, autoprefixer
- [X] T004 [P] Configure Next.js static export in next.config.js (set output: 'export')
- [X] T005 [P] Configure TypeScript strict mode in tsconfig.json
- [X] T006 [P] Configure Tailwind CSS in tailwind.config.js with purple theme colors
- [X] T007 [P] Create PostCSS configuration in postcss.config.js
- [X] T008 [P] Configure ESLint with Next.js recommended rules in .eslintrc.json
- [X] T009 [P] Configure Prettier for code formatting in .prettierrc
- [X] T010 Create app/globals.css with Tailwind directives and CSS custom properties

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T011 [P] Create lib/types.ts with Task, Priority, Status type definitions
- [X] T012 [P] Create lib/storage.ts with LocalStorage wrapper functions (getItem, setItem with type safety)
- [X] T013 Create lib/hooks/useTasks.ts with custom React hook for task state management
- [X] T014 Create lib/utils/taskUtils.ts with sorting and grouping helper functions
- [X] T015 Create app/layout.tsx as root layout with purple theme and metadata
- [X] T016 [P] Create app/globals.css with Tailwind base styles and purple color variables
- [X] T017 Create app/page.tsx as landing page (Server Component) with link to tasks page

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - View and Organize Tasks (Priority: P1) 🎯 MVP

**Goal**: Display all tasks organized by status (active/completed) and priority (high→medium→low), with collapsible completed section

**Independent Test**: Create sample tasks with different priorities and statuses via browser LocalStorage console, navigate to tasks page, verify active tasks appear first sorted by priority (high→medium→low), completed tasks appear below with greyed-out appearance, and completed section can collapse/expand

### Implementation for User Story 1

- [X] T018 [P] [US1] Create components/TaskItem.tsx component with TypeScript interface for props
- [X] T019 [P] [US1] Create components/TaskList.tsx component to display active and completed task groups
- [X] T020 [US1] Implement TaskItem styling with Tailwind CSS (normal and greyed-out states)
- [X] T021 [US1] Implement TaskList with collapsible completed section using React state
- [X] T022 [US1] Add priority badges to TaskItem with color coding (high=red, medium=yellow, low=green)
- [X] T023 [US1] Create app/tasks/page.tsx as Client Component using useTasks hook
- [X] T024 [US1] Implement task grouping logic in app/tasks/page.tsx (active vs completed)
- [X] T025 [US1] Implement task sorting by priority within each group using taskUtils
- [X] T026 [US1] Add empty state message when no tasks exist
- [X] T027 [US1] Implement collapse/expand toggle for completed tasks section
- [X] T028 [US1] Add responsive layout for mobile (320px+), tablet (768px+), and desktop (1024px+)
- [X] T029 [US1] Verify tasks persist across page refreshes using LocalStorage

**Checkpoint**: At this point, User Story 1 should be fully functional - users can view organized tasks

---

## Phase 4: User Story 2 - Create New Tasks (Priority: P2)

**Goal**: Enable users to create new tasks by clicking a button, entering title and priority, and seeing the task appear in the active list

**Independent Test**: Click create task button, fill in title and select priority (e.g., "Buy groceries" with "high" priority), submit form, verify new task appears in active tasks list sorted correctly by priority

### Implementation for User Story 2

- [X] T030 [P] [US2] Create components/CreateTaskForm.tsx component with form state
- [X] T031 [US2] Implement form inputs in CreateTaskForm: title (text input) and priority (select dropdown)
- [X] T032 [US2] Add form validation for required title field with error messages
- [X] T033 [US2] Implement form submit handler to call createTask from useTasks hook
- [X] T034 [US2] Style CreateTaskForm with Tailwind CSS (purple theme, responsive)
- [X] T035 [US2] Add "Create New Task" button to app/tasks/page.tsx
- [X] T036 [US2] Implement modal or inline form display logic when create button clicked
- [X] T037 [US2] Add form close/cancel functionality
- [X] T038 [US2] Verify new tasks default to 'todo' status and appear in active group
- [X] T039 [US2] Verify new tasks are sorted correctly by priority in active group
- [X] T040 [US2] Add success feedback when task is created (e.g., form closes, list updates)

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently - users can view and create tasks

---

## Phase 5: User Story 3 - Mark Tasks Complete (Priority: P3)

**Goal**: Allow users to mark active tasks as completed, moving them to the completed group with greyed-out appearance

**Independent Test**: Create an active task, click "Mark Complete" button on the task, verify it moves to completed tasks group with greyed-out styling and maintains its title and priority

### Implementation for User Story 3

- [X] T041 [US3] Add completeTask function to useTasks hook in lib/hooks/useTasks.ts
- [X] T042 [US3] Add "Complete" button to TaskItem component (only for active tasks)
- [X] T043 [US3] Implement onClick handler for Complete button to call completeTask
- [X] T044 [US3] Update TaskItem to conditionally hide Complete button for completed tasks
- [X] T045 [US3] Verify task status changes from 'todo' to 'completed' in LocalStorage
- [X] T046 [US3] Verify completed task moves to completed group with greyed-out appearance
- [X] T047 [US3] Verify completed task maintains its priority and title
- [X] T048 [US3] Add transition animation when task moves between groups (optional polish)

**Checkpoint**: All core workflows complete - users can view, create, and complete tasks

---

## Phase 6: User Story 4 - Delete Tasks (Priority: P4)

**Goal**: Allow users to permanently delete tasks (active or completed) from their task list

**Independent Test**: Create a task, click "Delete" button, verify task is removed from the list entirely and does not reappear after page refresh

### Implementation for User Story 4

- [X] T049 [US4] Add deleteTask function to useTasks hook in lib/hooks/useTasks.ts
- [X] T050 [US4] Add "Delete" button to TaskItem component (for both active and completed tasks)
- [X] T051 [US4] Implement onClick handler for Delete button to call deleteTask
- [X] T052 [US4] Add confirmation dialog before deleting task (optional but recommended)
- [X] T053 [US4] Verify task is removed from LocalStorage permanently
- [X] T054 [US4] Verify task disappears immediately from UI after deletion
- [X] T055 [US4] Style Delete button with red color scheme to indicate destructive action

**Checkpoint**: All user stories complete - full CRUD functionality available

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories and final quality checks

- [X] T056 [P] Add touch target sizing (44x44px minimum) for all buttons per constitution
- [X] T057 [P] Add ARIA labels for accessibility (buttons, form inputs, collapsible sections)
- [X] T058 [P] Implement keyboard navigation support (Tab, Enter, Escape)
- [X] T059 Add loading states for LocalStorage operations (if applicable)
- [ ] T060 Implement LocalStorage fallback to in-memory storage with warning banner (FR-014)
- [X] T061 [P] Add error boundaries for graceful error handling in React components
- [X] T062 Optimize Tailwind CSS - verify purge configuration removes unused styles
- [ ] T063 Test responsive design at all breakpoints: 320px, 768px, 1024px, 1920px
- [ ] T064 Run Lighthouse CI audit - verify Performance ≥90, Accessibility ≥95
- [X] T065 Verify total bundle size <150KB gzipped per constitution
- [ ] T066 Test cross-browser compatibility (Chrome, Firefox, Safari, Edge)
- [X] T067 [P] Add documentation comments to complex functions
- [X] T068 Verify purple color scheme applied consistently across all components
- [ ] T069 Test with 100+ tasks to verify smooth scrolling and performance
- [X] T070 Add meta tags for SEO in app/layout.tsx
- [X] T071 Create favicon and add to public/ directory
- [ ] T072 Run quickstart.md validation - verify all setup steps work
- [X] T073 Final code cleanup and formatting with Prettier

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup (Phase 1) completion - BLOCKS all user stories
- **User Stories (Phase 3-6)**: All depend on Foundational (Phase 2) completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order: US1 (P1) → US2 (P2) → US3 (P3) → US4 (P4)
- **Polish (Phase 7)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - No dependencies on other stories (independent)
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - Uses createTask from US2 but can be tested independently
- **User Story 4 (P4)**: Can start after Foundational (Phase 2) - No dependencies on other stories (independent)

### Within Each User Story

- Component creation before styling
- Core functionality before polish
- Story complete and tested before moving to next priority

### Parallel Opportunities

**Setup Phase (Phase 1)**:

- Tasks T002, T003, T004, T005, T006, T007, T008, T009 can all run in parallel after T001

**Foundational Phase (Phase 2)**:

- Tasks T011, T012, T016 can run in parallel
- Task T013 depends on T011, T012 (needs types and storage)
- Task T014 depends on T011 (needs types)

**User Story 1 (Phase 3)**:

- Tasks T018, T019 can start in parallel
- Tasks T020, T021, T022 can run after their respective components are created

**User Story 2 (Phase 4)**:

- Task T030 can start in parallel with T035

**User Story 3 (Phase 5)**:

- No parallel opportunities (sequential implementation)

**User Story 4 (Phase 6)**:

- No parallel opportunities (sequential implementation)

**Polish Phase (Phase 7)**:

- Tasks T056, T057, T058, T060, T061, T062, T066 can all run in parallel

**Between User Stories**:

- If team capacity allows, US2, US3, and US4 can be developed in parallel by different developers after Foundational phase completes

---

## Parallel Example: Efficient Implementation Strategy

### Sequential MVP Approach (Single Developer)

```bash
# Week 1: Foundation
Phase 1 (Setup) → Phase 2 (Foundational)

# Week 2: Core Value
Phase 3 (US1 - View Tasks) → Demo to stakeholders

# Week 3: Task Creation
Phase 4 (US2 - Create Tasks) → MVP with view + create

# Week 4: Completion
Phase 5 (US3 - Complete Tasks) → Full workflow

# Week 5: Deletion + Polish
Phase 6 (US4 - Delete Tasks) → Phase 7 (Polish) → Production ready
```

### Parallel Team Approach (3 Developers)

```bash
# Week 1: Foundation (All developers)
Phase 1 (Setup) → Phase 2 (Foundational)

# Week 2-3: Parallel Development
Developer A: Phase 3 (US1 - View Tasks)
Developer B: Phase 4 (US2 - Create Tasks)
Developer C: Phase 5 (US3 - Complete Tasks)

# Week 4: Integration
- Integrate all user stories
- Developer A: Phase 6 (US4 - Delete Tasks)
- Developers B+C: Phase 7 (Polish)

# Week 5: Final Polish
All developers: Phase 7 completion, testing, optimization
```

### MVP Definition

Minimum Viable Product = Phase 1 + Phase 2 + Phase 3 (User Story 1)

This delivers immediate value:

- ✅ Users can view their tasks organized by status and priority
- ✅ Tasks persist across sessions
- ✅ Completed tasks can be collapsed
- ✅ Modern, responsive UI with purple theme

Next Increments:

- **MVP + 1**: Add Phase 4 (US2) - Users can create tasks
- **MVP + 2**: Add Phase 5 (US3) - Users can complete tasks
- **Complete**: Add Phase 6 (US4) + Phase 7 - Full CRUD with polish

---

## Implementation Strategy

### Recommended Approach: MVP-First Incremental Delivery

1. **Sprint 1**: Setup + Foundational (T001-T017)
   - Deliverable: Project structure, types, utilities, basic layout
   
2. **Sprint 2**: User Story 1 - View Tasks (T018-T029)
   - Deliverable: **MVP** - Task viewing with priority sorting and collapsible completed section
   - Demo: Show task list with sample data
   
3. **Sprint 3**: User Story 2 - Create Tasks (T030-T040)
   - Deliverable: Task creation functionality
   - Demo: Create new tasks and see them in the list
   
4. **Sprint 4**: User Story 3 - Complete Tasks (T041-T048)
   - Deliverable: Task completion workflow
   - Demo: Complete tasks and see them move to completed section
   
5. **Sprint 5**: User Story 4 - Delete Tasks + Polish (T049-T072)
   - Deliverable: **Production Ready** - Full CRUD with performance optimization
   - Demo: Complete application with all features

### Testing Checkpoints

After each user story phase, manually test:

- ✅ Story works independently with sample data
- ✅ Tasks persist in LocalStorage across page refreshes
- ✅ UI is responsive at all breakpoints (320px, 768px, 1024px)
- ✅ Purple color scheme applied consistently
- ✅ No console errors or warnings
- ✅ Keyboard navigation works for all interactive elements

### Performance Validation

After Phase 7 (Polish):

- Run `npm run build` and verify output bundle size <150KB gzipped
- Run Lighthouse audit and verify scores: Performance ≥90, Accessibility ≥95
- Test on throttled 3G connection: FCP <1.5s, LCP <2.5s, TTI <3.5s
- Test with 100+ tasks to ensure smooth scrolling

---

## Summary

**Total Tasks**: 73

- Setup: 10 tasks
- Foundational: 7 tasks
- User Story 1 (P1): 12 tasks
- User Story 2 (P2): 11 tasks
- User Story 3 (P3): 8 tasks
- User Story 4 (P4): 7 tasks
- Polish: 18 tasks

**Parallel Opportunities**: 15 tasks marked [P] can run in parallel within their phases

**MVP Scope**: Phase 1 + Phase 2 + Phase 3 = 29 tasks (40% of total)

**Independent Test Criteria**:

- US1: View and organize sample tasks by status and priority with collapsible completed section
- US2: Create new tasks and verify they appear sorted correctly in active list
- US3: Toggle task completion status bidirectionally (todo ↔ completed) and verify they move between groups
- US4: Delete tasks and verify they're removed permanently

**Clarifications Applied** (Session 2025-11-06):

- Task titles limited to 100 characters (FR-008)
- Tasks with same priority sorted by creation timestamp: oldest first (FR-004)
- Bidirectional completion toggle: completed tasks can be marked incomplete (FR-011)
- LocalStorage fallback: in-memory storage with warning on failure (FR-014, T060)
- Smooth animations: 300ms fade/slide transitions when tasks move between groups (FR-018, T048)

**Format Validation**: ✅ All tasks follow checklist format with Task ID, [P] marker (where applicable), [Story] label (for user story tasks), and file paths in descriptions
