/**
 * TaskList component - Displays grouped and sorted tasks
 * Client Component for interactive collapsible sections
 */

'use client';

import { useState } from 'react';
import type { Task } from '@/lib/types';
import { TaskItem } from './TaskItem';

interface TaskListProps {
  /** All tasks to display */
  tasks: Task[];

  /** Callback when task status changes */
  onStatusChange?: (id: string, completed: boolean) => void;

  /** Callback when task is deleted */
  onDelete?: (id: string) => void;
}

export function TaskList({ tasks, onStatusChange, onDelete }: TaskListProps) {
  const [completedCollapsed, setCompletedCollapsed] = useState(false);

  // Group tasks by status
  const todoTasks = tasks.filter((task) => task.status === 'todo');
  const completedTasks = tasks.filter((task) => task.status === 'completed');

  const toggleCompleted = () => {
    setCompletedCollapsed(!completedCollapsed);
  };

  return (
    <div className="space-y-8">
      {/* Active Tasks Section */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold text-gray-900">
            Active Tasks
            {todoTasks.length > 0 && (
              <span className="ml-3 text-lg font-normal text-gray-500">
                ({todoTasks.length})
              </span>
            )}
          </h2>
        </div>

        {todoTasks.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="mt-4 text-lg text-gray-500">No active tasks</p>
            <p className="mt-1 text-sm text-gray-400">
              Create a new task to get started
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {todoTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onStatusChange={onStatusChange}
                onDelete={onDelete}
              />
            ))}
          </div>
        )}
      </section>

      {/* Completed Tasks Section */}
      {completedTasks.length > 0 && (
        <section>
          <button
            onClick={toggleCompleted}
            className="flex items-center justify-between w-full mb-4 p-3 rounded-lg hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
            aria-expanded={!completedCollapsed}
          >
            <h2 className="text-2xl font-semibold text-gray-900">
              Completed Tasks
              <span className="ml-3 text-lg font-normal text-gray-500">
                ({completedTasks.length})
              </span>
            </h2>

            <svg
              className={`w-6 h-6 text-gray-500 transition-transform ${
                completedCollapsed ? '' : 'rotate-180'
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>

          {!completedCollapsed && (
            <div className="space-y-3 animate-fade-in">
              {completedTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onStatusChange={onStatusChange}
                  onDelete={onDelete}
                />
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
