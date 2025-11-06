/**
 * Custom React hook for managing tasks with LocalStorage persistence
 */

'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Task, Priority, Status } from '../types';
import { loadTasks, saveTasks } from '../storage';
import {
  sortTasksByPriority,
  generateTaskId,
  isValidTaskTitle,
} from '../utils/taskUtils';

export interface UseTasksReturn {
  /** All tasks (sorted by priority then date) */
  tasks: Task[];

  /** Loading state (true during initial load) */
  isLoading: boolean;

  /** Create a new task */
  createTask: (title: string, priority: Priority) => boolean;

  /** Update task status */
  updateTaskStatus: (id: string, status: Status) => boolean;

  /** Delete a task */
  deleteTask: (id: string) => boolean;

  /** Get tasks filtered by status */
  getTasksByStatus: (status: Status) => Task[];
}

/**
 * Hook for managing task state with LocalStorage persistence
 */
export function useTasks(): UseTasksReturn {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load tasks from LocalStorage on mount
  useEffect(() => {
    const loadedTasks = loadTasks();
    setTasks(sortTasksByPriority(loadedTasks));
    setIsLoading(false);
  }, []);

  // Save tasks to LocalStorage whenever they change
  useEffect(() => {
    if (!isLoading) {
      saveTasks(tasks);
    }
  }, [tasks, isLoading]);

  /**
   * Create a new task
   */
  const createTask = useCallback(
    (title: string, priority: Priority): boolean => {
      if (!isValidTaskTitle(title)) {
        console.warn('Invalid task title');
        return false;
      }

      const newTask: Task = {
        id: generateTaskId(),
        title: title.trim(),
        priority,
        status: 'todo',
        createdAt: Date.now(),
      };

      setTasks((prev) => sortTasksByPriority([...prev, newTask]));
      return true;
    },
    [],
  );

  /**
   * Update task status
   */
  const updateTaskStatus = useCallback(
    (id: string, status: Status): boolean => {
      setTasks((prev) => {
        const task = prev.find((t) => t.id === id);
        if (!task) {
          console.warn(`Task not found: ${id}`);
          return prev;
        }

        const updated = prev.map((t) =>
          t.id === id ? { ...t, status } : t,
        );
        return sortTasksByPriority(updated);
      });
      return true;
    },
    [],
  );

  /**
   * Delete a task
   */
  const deleteTask = useCallback((id: string): boolean => {
    setTasks((prev) => {
      const filtered = prev.filter((t) => t.id !== id);
      if (filtered.length === prev.length) {
        console.warn(`Task not found: ${id}`);
        return prev;
      }
      return filtered;
    });
    return true;
  }, []);

  /**
   * Get tasks by status
   */
  const getTasksByStatus = useCallback(
    (status: Status): Task[] => {
      return tasks.filter((task) => task.status === status);
    },
    [tasks],
  );

  return {
    tasks,
    isLoading,
    createTask,
    updateTaskStatus,
    deleteTask,
    getTasksByStatus,
  };
}
