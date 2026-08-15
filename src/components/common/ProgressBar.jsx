import React from 'react';

export default function ProgressBar({ progress = 0, height = 'h-2' }) {
  const clampedProgress = Math.min(100, Math.max(0, progress));

  return (
    <div
      className={`w-full bg-slate-200/60 dark:bg-slate-700/60 rounded-full overflow-hidden ${height}`}
    >
      <div
        className="h-full bg-linear-to-r from-indigo-500 to-purple-600 transition-all duration-500 ease-out rounded-full"
        style={{ width: `${clampedProgress}%` }}
      />
    </div>
  );
}