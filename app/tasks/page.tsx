/**
 * Tasks page - Main task management interface
 * Client Component using useTasks hook
 */

'use client';

import Link from 'next/link';
import { useTasks } from '@/lib/hooks/useTasks';
import { TaskList } from '@/components/TaskList';
import { CreateTaskForm } from '@/components/CreateTaskForm';
import { StorageWarning } from '@/components/StorageWarning';
import type { Priority } from '@/lib/types';

export default function TasksPage() {
  const {
    tasks,
    isLoading,
    createTask,
    updateTaskStatus,
    deleteTask,
    getTasksByStatus,
  } = useTasks();

  const handleCreateTask = (title: string, priority: Priority) => {
    createTask(title, priority);
  };

  const handleStatusChange = (id: string, completed: boolean) => {
    updateTaskStatus(id, completed ? 'completed' : 'todo');
  };

  const handleDelete = (id: string) => {
    if (
      window.confirm(
        'Are you sure you want to delete this task? This action cannot be undone.',
      )
    ) {
      deleteTask(id);
    }
  };

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-purple-600 border-r-transparent"></div>
          <p className="mt-4 text-gray-600">Loading tasks...</p>
        </div>
      </div>
    );
  }

  const todoCount = getTasksByStatus('todo').length;
  const completedCount = getTasksByStatus('completed').length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Storage Warning Banner */}
      <StorageWarning />

      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="container-custom py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                href="/"
                className="text-gray-400 hover:text-gray-600 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 rounded-lg p-1"
                aria-label="Back to home"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">My Tasks</h1>
                <p className="text-sm text-gray-500">
                  {todoCount} active · {completedCount} completed
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container-custom py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Task List (Left/Main Column) */}
          <div className="lg:col-span-2">
            <TaskList
              tasks={tasks}
              onStatusChange={handleStatusChange}
              onDelete={handleDelete}
            />
          </div>

          {/* Create Task Form (Right Sidebar) */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <CreateTaskForm onCreateTask={handleCreateTask} />

              {/* Stats Card */}
              <div className="mt-6 bg-purple-50 rounded-xl border border-purple-200 p-6">
                <h3 className="text-lg font-semibold text-purple-900 mb-3">
                  Statistics
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-purple-700">Total Tasks</span>
                    <span className="font-semibold text-purple-900">
                      {tasks.length}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-purple-700">Active</span>
                    <span className="font-semibold text-purple-900">
                      {todoCount}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-purple-700">Completed</span>
                    <span className="font-semibold text-purple-900">
                      {completedCount}
                    </span>
                  </div>
                  {tasks.length > 0 && (
                    <div className="pt-3 mt-3 border-t border-purple-200">
                      <div className="flex justify-between text-sm">
                        <span className="text-purple-700">Completion Rate</span>
                        <span className="font-semibold text-purple-900">
                          {Math.round((completedCount / tasks.length) * 100)}%
                        </span>
                      </div>
                      <div className="mt-2 bg-purple-200 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-purple-600 h-full transition-all duration-500"
                          style={{
                            width: `${(completedCount / tasks.length) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
