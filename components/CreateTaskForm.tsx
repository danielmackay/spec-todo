/**
 * CreateTaskForm component - Form for creating new tasks
 * Client Component with form state management
 */

'use client';

import { useState, type FormEvent } from 'react';
import type { Priority } from '@/lib/types';

interface CreateTaskFormProps {
  onCreateTask: (title: string, priority: Priority) => void;
}

export function CreateTaskForm({ onCreateTask }: CreateTaskFormProps) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    // Validate
    const trimmedTitle = title.trim();
    if (trimmedTitle.length === 0) {
      setError('Task title cannot be empty');
      return;
    }
    if (trimmedTitle.length > 100) {
      setError('Task title must be 100 characters or less');
      return;
    }

    // Create task
    onCreateTask(trimmedTitle, priority);

    // Reset form
    setTitle('');
    setPriority('medium');
    setError('');
  };

  const handleTitleChange = (value: string) => {
    setTitle(value);
    if (error) setError('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow-md border border-gray-200 p-6"
    >
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        Create New Task
      </h2>

      {/* Task Title Input */}
      <div className="mb-4">
        <label
          htmlFor="task-title"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Task Title
        </label>
        <input
          type="text"
          id="task-title"
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          className={`
            w-full px-4 py-2 border rounded-lg
            focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent
            transition-colors
            ${error ? 'border-red-500' : 'border-gray-300'}
          `}
          placeholder="Enter task description..."
          maxLength={100}
          autoComplete="off"
        />
        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
        <p className="mt-1 text-xs text-gray-500">
          {title.length} / 100 characters
        </p>
      </div>

      {/* Priority Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Priority
        </label>
        <div className="grid grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => setPriority('high')}
            className={`
              px-4 py-2 rounded-lg font-medium transition-all
              focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2
              ${
                priority === 'high'
                  ? 'bg-red-600 text-white shadow-md'
                  : 'bg-red-50 text-red-700 hover:bg-red-100'
              }
            `}
          >
            High
          </button>
          <button
            type="button"
            onClick={() => setPriority('medium')}
            className={`
              px-4 py-2 rounded-lg font-medium transition-all
              focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2
              ${
                priority === 'medium'
                  ? 'bg-orange-600 text-white shadow-md'
                  : 'bg-orange-50 text-orange-700 hover:bg-orange-100'
              }
            `}
          >
            Medium
          </button>
          <button
            type="button"
            onClick={() => setPriority('low')}
            className={`
              px-4 py-2 rounded-lg font-medium transition-all
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
              ${
                priority === 'low'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
              }
            `}
          >
            Low
          </button>
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full btn-primary"
        disabled={title.trim().length === 0}
      >
        Create Task
      </button>
    </form>
  );
}
