/**
 * Task utility functions for sorting, grouping, and filtering
 */

import type { Task, Priority } from '../types';
import { PRIORITY_CONFIG } from '../types';

/**
 * Sort tasks by priority (high → medium → low) then by creation date (OLDEST first)
 * @param tasks - Array of tasks to sort
 * @returns Sorted copy of tasks array
 */
export function sortTasksByPriority(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => {
    // Sort by priority first
    const priorityDiff =
      PRIORITY_CONFIG[a.priority].order - PRIORITY_CONFIG[b.priority].order;
    if (priorityDiff !== 0) {
      return priorityDiff;
    }

    // Then by creation date (OLDEST FIRST - ascending timestamp)
    return a.createdAt - b.createdAt;
  });
}

/**
 * Group tasks by status
 * @param tasks - Array of tasks to group
 * @returns Object with 'todo' and 'completed' arrays
 */
export function groupTasksByStatus(tasks: Task[]): {
  todo: Task[];
  completed: Task[];
} {
  return {
    todo: tasks.filter((task) => task.status === 'todo'),
    completed: tasks.filter((task) => task.status === 'completed'),
  };
}

/**
 * Filter tasks by priority
 * @param tasks - Array of tasks to filter
 * @param priority - Priority level to filter by
 * @returns Filtered array of tasks
 */
export function filterTasksByPriority(
  tasks: Task[],
  priority: Priority,
): Task[] {
  return tasks.filter((task) => task.priority === priority);
}

/**
 * Get task count by priority
 * @param tasks - Array of tasks to analyze
 * @returns Object with counts for each priority level
 */
export function getTaskCountByPriority(tasks: Task[]): Record<
  Priority,
  number
> {
  return {
    high: tasks.filter((task) => task.priority === 'high').length,
    medium: tasks.filter((task) => task.priority === 'medium').length,
    low: tasks.filter((task) => task.priority === 'low').length,
  };
}

/**
 * Validate task title
 * @param title - Title to validate
 * @returns true if valid (1-100 characters), false otherwise
 */
export function isValidTaskTitle(title: string): boolean {
  const trimmed = title.trim();
  return trimmed.length >= 1 && trimmed.length <= 100;
}

/**
 * Generate a simple unique ID (timestamp + random)
 * @returns Unique string identifier
 */
export function generateTaskId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}
