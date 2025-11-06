/**
 * LocalStorage wrapper for task persistence
 * Provides type-safe operations with error handling and in-memory fallback
 */

import type { Task } from './types';

const STORAGE_KEY = 'spec-todo-tasks';
const STORAGE_FALLBACK_EVENT = 'storage-fallback-activated';

// In-memory fallback storage
let inMemoryTasks: Task[] | null = null;
let isStorageAvailable = true;

/**
 * Check if LocalStorage is available
 */
function checkStorageAvailability(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  try {
    const testKey = '__storage_test__';
    localStorage.setItem(testKey, 'test');
    localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

/**
 * Activate fallback mode and emit warning event
 */
function activateFallbackMode(reason: string): void {
  if (isStorageAvailable) {
    isStorageAvailable = false;
    console.warn(
      `LocalStorage unavailable (${reason}). Falling back to in-memory storage. Tasks will not persist after page refresh.`,
    );

    // Emit custom event for UI warning banner
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent(STORAGE_FALLBACK_EVENT, {
          detail: { reason },
        }),
      );
    }
  }
}

/**
 * Load tasks from LocalStorage or in-memory fallback
 * @returns Array of tasks, or empty array if none exist
 */
export function loadTasks(): Task[] {
  if (typeof window === 'undefined') {
    return [];
  }

  // If already in fallback mode, return in-memory tasks
  if (!isStorageAvailable) {
    return inMemoryTasks || [];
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
    activateFallbackMode('load_error');
    return inMemoryTasks || [];
  }
}

/**
 * Save tasks to LocalStorage or in-memory fallback
 * @param tasks - Array of tasks to persist
 * @returns true if successful, false on error
 */
export function saveTasks(tasks: Task[]): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  // If in fallback mode, save to in-memory storage
  if (!isStorageAvailable) {
    inMemoryTasks = tasks;
    return true;
  }

  try {
    const data = JSON.stringify(tasks);
    localStorage.setItem(STORAGE_KEY, data);
    return true;
  } catch (error) {
    console.error('Failed to save tasks to LocalStorage:', error);
    activateFallbackMode('save_error');
    // Save to in-memory fallback
    inMemoryTasks = tasks;
    return true; // Return true since we saved to fallback
  }
}

/**
 * Clear all tasks from LocalStorage or in-memory fallback
 * @returns true if successful, false on error
 */
export function clearTasks(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  // Clear in-memory storage
  inMemoryTasks = [];

  if (!isStorageAvailable) {
    return true;
  }

  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('Failed to clear tasks from LocalStorage:', error);
    return false;
  }
}

/**
 * Check if storage is currently using fallback mode
 * @returns true if using in-memory fallback, false if using LocalStorage
 */
export function isUsingFallback(): boolean {
  return !isStorageAvailable;
}

/**
 * Get the storage fallback event name for listening
 */
export const STORAGE_FALLBACK_EVENT_NAME = STORAGE_FALLBACK_EVENT;

// Initialize storage availability check on module load
if (typeof window !== 'undefined') {
  isStorageAvailable = checkStorageAvailability();
  if (!isStorageAvailable) {
    activateFallbackMode('unavailable');
  }
}
