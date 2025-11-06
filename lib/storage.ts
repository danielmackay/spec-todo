/**
 * LocalStorage wrapper for task persistence
 * Provides type-safe operations with error handling
 */

import type { Task } from './types';

const STORAGE_KEY = 'spec-todo-tasks';

/**
 * Load tasks from LocalStorage
 * @returns Array of tasks, or empty array if none exist or on error
 */
export function loadTasks(): Task[] {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      return [];
    }

    const parsed = JSON.parse(data);
    if (!Array.isArray(parsed)) {
      console.warn('Invalid tasks data in LocalStorage, resetting to empty');
      return [];
    }

    return parsed as Task[];
  } catch (error) {
    console.error('Failed to load tasks from LocalStorage:', error);
    return [];
  }
}

/**
 * Save tasks to LocalStorage
 * @param tasks - Array of tasks to persist
 * @returns true if successful, false on error
 */
export function saveTasks(tasks: Task[]): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  try {
    const data = JSON.stringify(tasks);
    localStorage.setItem(STORAGE_KEY, data);
    return true;
  } catch (error) {
    console.error('Failed to save tasks to LocalStorage:', error);
    return false;
  }
}

/**
 * Clear all tasks from LocalStorage
 * @returns true if successful, false on error
 */
export function clearTasks(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('Failed to clear tasks from LocalStorage:', error);
    return false;
  }
}
