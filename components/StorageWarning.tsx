/**
 * StorageWarning component - Displays warning when LocalStorage is unavailable
 * Client Component that listens for storage fallback events
 */

'use client';

import { useEffect, useState } from 'react';
import { STORAGE_FALLBACK_EVENT_NAME } from '@/lib/storage';

export function StorageWarning() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const handleFallback = () => {
      setIsVisible(true);
    };

    window.addEventListener(STORAGE_FALLBACK_EVENT_NAME, handleFallback);

    return () => {
      window.removeEventListener(STORAGE_FALLBACK_EVENT_NAME, handleFallback);
    };
  }, []);

  if (!isVisible || isDismissed) {
    return null;
  }

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-yellow-50 border-b-2 border-yellow-400 px-4 py-3 shadow-md">
      <div className="container-custom">
        <div className="flex items-start gap-3">
          {/* Warning Icon */}
          <div className="flex-shrink-0 pt-0.5">
            <svg
              className="w-6 h-6 text-yellow-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>

          {/* Warning Message */}
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-semibold text-yellow-900">
              Storage Warning
            </h3>
            <p className="mt-1 text-sm text-yellow-800">
              Browser storage is unavailable. Your tasks are stored temporarily
              in memory and <strong>will not persist</strong> after closing
              this page. This may be due to private browsing mode or storage
              quota limits.
            </p>
          </div>

          {/* Dismiss Button */}
          <button
            onClick={() => setIsDismissed(true)}
            className="flex-shrink-0 p-1 rounded-lg text-yellow-600 hover:text-yellow-800 hover:bg-yellow-100 transition-colors focus:outline-none focus:ring-2 focus:ring-yellow-500"
            aria-label="Dismiss warning"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
