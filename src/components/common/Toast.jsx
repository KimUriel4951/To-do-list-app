import React from 'react';
import { useTasks } from '../../context/TaskContext';

export default function Toast() {
  const { deletedTask, undoDelete } = useTasks();

  if (!deletedTask) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 glass-panel p-4 flex items-center gap-4 shadow-2xl border-l-4 border-l-indigo-500 animate-slide-up">
      <div className="text-sm text-slate-700 dark:text-slate-200">
        កិច្ចការ <span className="font-semibold">"{deletedTask.title}"</span> បានលុប។
      </div>
      <button
        onClick={undoDelete}
        className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition-all shadow-sm"
      >
        ត្រឡប់វិញ
      </button>
    </div>
  );
}