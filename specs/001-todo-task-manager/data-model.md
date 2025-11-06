# Data Model: Todo Task Manager

**Date**: 2025-11-06
**Feature**: 001-todo-task-manager

## Overview

This document defines the data structures for the todo task manager. All data is stored client-side in browser LocalStorage with no backend or database.

## Core Entities

### Task

The primary entity representing a single todo item.

**TypeScript Interface**:

```typescript
interface Task {
  id: string;           // Unique identifier (UUID v4)
  title: string;        // Task description/name
  priority: Priority;   // Task priority level
  status: Status;       // Current task status
  createdAt: number;    // Unix timestamp (milliseconds)
}
```

**Field Specifications**:

| Field | Type | Required | Constraints | Description |
|-------|------|----------|-------------|-------------|
| `id` | string | Yes | UUID v4 format | Unique identifier generated via `crypto.randomUUID()` |
| `title` | string | Yes | 1-100 chars, trimmed | Task description - cannot be empty or whitespace-only |
| `priority` | Priority | Yes | Enum: 'low' \| 'medium' \| 'high' | Determines sort order within status groups |
| `status` | Status | Yes | Enum: 'todo' \| 'completed' | Task completion state - determines grouping |
| `createdAt` | number | Yes | Positive integer | Creation timestamp - used for tie-breaking when priorities match (oldest first) |

**Validation Rules**:

```typescript
function validateTask(task: Partial<Task>): string[] {
  const errors: string[] = [];
  
  // Title validation
  if (!task.title || task.title.trim().length === 0) {
    errors.push('Title is required and cannot be empty');
  }
  if (task.title && task.title.length > 100) {
    errors.push('Title must be 100 characters or less');
  }
  
  // Priority validation
  if (!task.priority || !['low', 'medium', 'high'].includes(task.priority)) {
    errors.push('Priority must be low, medium, or high');
  }
  
  // Status validation
  if (!task.status || !['todo', 'completed'].includes(task.status)) {
    errors.push('Status must be todo or completed');
  }
  
  return errors;
}
```

## Type Definitions

### Priority

```typescript
type Priority = 'low' | 'medium' | 'high';

const PRIORITY_ORDER: Record<Priority, number> = {
  high: 1,
  medium: 2,
  low: 3
};
```

**Display Values**:

- `high`: "High Priority" - Red/urgent indicator
- `medium`: "Medium Priority" - Yellow/normal indicator  
- `low`: "Low Priority" - Blue/low indicator

### Status

```typescript
type Status = 'todo' | 'completed';
```

**State Transitions**:

```text
todo ↔ completed  (bidirectional toggle)
  - todo → completed: Mark task as complete (moves to completed group)
  - completed → todo: Mark task as incomplete (moves back to active group)
```

**Display Mapping**:

- `todo`: Active task - normal appearance, full opacity
- `completed`: Completed task - greyed out, reduced opacity

## Derived Data Structures

### TaskGroup

Used for rendering tasks in separate active/completed sections.

```typescript
interface TaskGroup {
  active: Task[];      // Tasks with status='todo'
  completed: Task[];   // Tasks with status='completed'
}

function groupTasks(tasks: Task[]): TaskGroup {
  return {
    active: tasks.filter(t => t.status === 'todo'),
    completed: tasks.filter(t => t.status === 'completed')
  };
}
```

### TaskCreateInput

Data required to create a new task (omits auto-generated fields).

```typescript
interface TaskCreateInput {
  title: string;
  priority: Priority;
}

function createTask(input: TaskCreateInput): Task {
  return {
    id: crypto.randomUUID(),
    title: input.title.trim(),
    priority: input.priority,
    status: 'todo',
    createdAt: Date.now()
  };
}
```

## Sorting Logic

Tasks MUST be sorted by priority within each status group.

**Sort Function**:

```typescript
function sortTasks(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => {
    // Primary sort: Priority (high → medium → low)
    const priorityDiff = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
    if (priorityDiff !== 0) return priorityDiff;
    
    // Secondary sort: Creation time (OLDEST FIRST for tie-breaking)
    return a.createdAt - b.createdAt;
  });
}
```

**Example Sort Order**:

```text
Active Tasks:
  1. High Priority Task (created 2025-11-01)
  2. High Priority Task (created 2025-11-02)
  3. Medium Priority Task
  4. Low Priority Task A
  5. Low Priority Task B

Completed Tasks:
  1. High Priority Task (completed)
  2. Medium Priority Task (completed)
  3. Low Priority Task (completed)
```

## Storage Schema

### LocalStorage Key

```typescript
const STORAGE_KEY = 'spec-todo-tasks';
```

### Storage Format

Tasks are stored as a JSON array in LocalStorage.

**Structure**:

```json
{
  "spec-todo-tasks": "[{\"id\":\"...\",\"title\":\"...\",\"priority\":\"high\",\"status\":\"todo\",\"createdAt\":1699286400000}]"
}
```

**Storage Operations**:

```typescript
class TaskStorage {
  private readonly STORAGE_KEY = 'spec-todo-tasks';
  private inMemoryFallback: Task[] | null = null;
  private storageAvailable = true;
  
  // Load all tasks from storage
  loadTasks(): Task[] {
    // Check if using fallback mode
    if (!this.storageAvailable && this.inMemoryFallback !== null) {
      return this.inMemoryFallback;
    }
    
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      if (!data) return [];
      
      const tasks = JSON.parse(data) as Task[];
      return tasks.filter(this.isValidTask);
    } catch (error) {
      console.error('Failed to load tasks:', error);
      this.activateFallbackMode();
      return this.inMemoryFallback || [];
    }
  }
  
  // Save all tasks to storage
  saveTasks(tasks: Task[]): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(tasks));
      this.storageAvailable = true;
    } catch (error) {
      console.error('Failed to save tasks:', error);
      this.activateFallbackMode();
      this.inMemoryFallback = tasks;
      
      if (error instanceof DOMException && error.name === 'QuotaExceededError') {
        throw new Error('Storage quota exceeded - using in-memory fallback');
      }
      throw new Error('Storage unavailable - using in-memory fallback');
    }
  }
  
  // Activate fallback mode with warning
  private activateFallbackMode(): void {
    this.storageAvailable = false;
    if (this.inMemoryFallback === null) {
      this.inMemoryFallback = [];
    }
    // Emit warning event for UI to display banner
    window.dispatchEvent(new CustomEvent('storage-fallback', {
      detail: { message: 'Tasks will not persist across sessions' }
    }));
  }
  
  // Validate task structure
  private isValidTask(task: unknown): task is Task {
    if (typeof task !== 'object' || task === null) return false;
    const t = task as Record<string, unknown>;
    
    return (
      typeof t.id === 'string' &&
      typeof t.title === 'string' &&
      t.title.length >= 1 &&
      t.title.length <= 100 &&
      ['low', 'medium', 'high'].includes(t.priority as string) &&
      ['todo', 'completed'].includes(t.status as string) &&
      typeof t.createdAt === 'number'
    );
  }
}
```

## Storage Capacity

### Limits

- **LocalStorage Quota**: 5-10MB per origin (browser-dependent)
- **Estimated Task Size**: ~150 bytes per task (JSON serialized)
- **Practical Limit**: ~30,000 tasks (4.5MB) before quota issues
- **Recommended Limit**: 1,000 tasks (~150KB) for performance

### Monitoring

```typescript
function getStorageUsage(): { used: number; total: number; percent: number } {
  const estimate = navigator.storage?.estimate;
  if (!estimate) {
    // Fallback: measure actual stored data
    const tasks = localStorage.getItem('spec-todo-tasks') || '[]';
    return {
      used: tasks.length * 2, // UTF-16 encoding
      total: 5 * 1024 * 1024, // Assume 5MB
      percent: (tasks.length * 2) / (5 * 1024 * 1024) * 100
    };
  }
  
  // Return promise for modern browsers
  return estimate().then(({ usage = 0, quota = 0 }) => ({
    used: usage,
    total: quota,
    percent: (usage / quota) * 100
  }));
}
```

## Data Migration

### Future Considerations

If storage schema changes in future versions:

```typescript
interface StorageVersion {
  version: number;
  tasks: Task[];
}

function migrateStorage(data: string): Task[] {
  const parsed = JSON.parse(data);
  
  // V1: Just array of tasks
  if (Array.isArray(parsed)) {
    return parsed;
  }
  
  // V2: Versioned structure
  if (parsed.version === 2) {
    return parsed.tasks;
  }
  
  throw new Error('Unknown storage version');
}
```

## Export/Import (Future Enhancement)

### JSON Export Format

```typescript
interface TaskExport {
  exportedAt: number;
  version: number;
  tasks: Task[];
}

function exportTasks(tasks: Task[]): string {
  const data: TaskExport = {
    exportedAt: Date.now(),
    version: 1,
    tasks
  };
  return JSON.stringify(data, null, 2);
}

function importTasks(json: string): Task[] {
  const data = JSON.parse(json) as TaskExport;
  return data.tasks.filter(isValidTask);
}
```

## Summary

### Entity Count

- **1 Core Entity**: Task
- **2 Type Definitions**: Priority, Status
- **2 Derived Types**: TaskGroup, TaskCreateInput

### Storage

- **Location**: Browser LocalStorage
- **Key**: `spec-todo-tasks`
- **Format**: JSON array of Task objects
- **Capacity**: 1,000 tasks recommended, 30,000 theoretical max

### Validation

- Title: 1-500 characters, non-empty
- Priority: Must be low/medium/high
- Status: Must be todo/completed
- All fields required

### Sorting

- Primary: Priority (high → medium → low)
- Secondary: Creation timestamp (oldest first)
- Applied within each status group
