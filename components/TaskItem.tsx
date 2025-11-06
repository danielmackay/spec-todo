/**
 * TaskItem component - Individual task display
 * Client Component for interactive features
 */

'use client';

import type { Task } from '@/lib/types';
import { PRIORITY_CONFIG, STATUS_CONFIG } from '@/lib/types';

interface TaskItemProps {
  task: Task;
  onStatusChange?: (id: string, completed: boolean) => void;
  onDelete?: (id: string) => void;
}

export function TaskItem({ task, onStatusChange, onDelete }: TaskItemProps) {
  const priorityMeta = PRIORITY_CONFIG[task.priority];
  const isCompleted = task.status === 'completed';

  const handleCheckboxChange = () => {
    if (onStatusChange) {
      onStatusChange(task.id, !isCompleted);
    }
  };

  const handleDelete = () => {
    if (onDelete) {
      onDelete(task.id);
    }
  };

  return (
    <div
      className={`
        group relative flex items-start gap-3 p-4 rounded-lg border-2 
        transition-all duration-200
        ${isCompleted ? 'bg-gray-50 border-gray-200' : 'bg-white border-gray-300'}
        hover:border-purple-300 hover:shadow-md
      `}
    >
      {/* Checkbox */}
      {onStatusChange && (
        <div className="flex-shrink-0 pt-0.5">
          <input
            type="checkbox"
            checked={isCompleted}
            onChange={handleCheckboxChange}
            className="w-5 h-5 text-purple-600 border-gray-300 rounded focus:ring-2 focus:ring-purple-500 focus:ring-offset-0 cursor-pointer transition-colors"
            aria-label={
              isCompleted ? 'Mark as incomplete' : 'Mark as complete'
            }
          />
        </div>
      )}

      {/* Content */}
      <div className="flex-1 min-w-0">
        {/* Title */}
        <p
          className={`
            text-base font-medium leading-snug
            ${isCompleted ? 'text-gray-500 line-through' : 'text-gray-900'}
          `}
        >
          {task.title}
        </p>

        {/* Priority Badge */}
        <div className="mt-2">
          <span
            className={`
              inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium
              ${priorityMeta.color} ${priorityMeta.bgColor}
            `}
          >
            {priorityMeta.label} Priority
          </span>
        </div>
      </div>

      {/* Delete Button */}
      {onDelete && (
        <div className="flex-shrink-0">
          <button
            onClick={handleDelete}
            className="opacity-0 group-hover:opacity-100 p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-red-500"
            aria-label="Delete task"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
