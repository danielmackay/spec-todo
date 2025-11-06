/**
 * Core type definitions for the todo task manager
 */

/**
 * Task priority levels
 */
export type Priority = 'low' | 'medium' | 'high';

/**
 * Task status states
 */
export type Status = 'todo' | 'completed';

/**
 * Task entity
 */
export interface Task {
  /** Unique identifier (UUID v4) */
  id: string;

  /** Task title (1-500 characters) */
  title: string;

  /** Priority level affecting sort order */
  priority: Priority;

  /** Current status */
  status: Status;

  /** Unix timestamp (milliseconds) when task was created */
  createdAt: number;
}

/**
 * Priority display metadata
 */
export interface PriorityMeta {
  label: string;
  color: string;
  bgColor: string;
  order: number;
}

/**
 * Priority configuration map
 */
export const PRIORITY_CONFIG: Record<Priority, PriorityMeta> = {
  high: {
    label: 'High',
    color: 'text-red-700',
    bgColor: 'bg-red-50',
    order: 1,
  },
  medium: {
    label: 'Medium',
    color: 'text-orange-700',
    bgColor: 'bg-orange-50',
    order: 2,
  },
  low: {
    label: 'Low',
    color: 'text-blue-700',
    bgColor: 'bg-blue-50',
    order: 3,
  },
};

/**
 * Status display metadata
 */
export interface StatusMeta {
  label: string;
  color: string;
}

/**
 * Status configuration map
 */
export const STATUS_CONFIG: Record<Status, StatusMeta> = {
  todo: {
    label: 'To Do',
    color: 'text-gray-700',
  },
  completed: {
    label: 'Completed',
    color: 'text-green-700',
  },
};
