import React from 'react';
import { ArrowUpDown, CheckSquare, Trash2, X, Square } from 'lucide-react';
import { useTasks } from '../../context/TaskContext';

export default function TaskFilters() {
  const {
    tasks,
    activeCategory,
    sortBy,
    setSortBy,
    selectedTaskIds,
    selectAllFilteredTasks,
    clearSelection,
    bulkCompleteTasks,
    bulkDeleteTasks
  } = useTasks();

  const allFilteredSelected =
    tasks.length > 0 && tasks.every((t) => selectedTaskIds.includes(t.id));

  const categoryLabels = {
    All: 'ទាំងអស់',
    'Due Today': 'ថ្ងៃនេះ',
    Upcoming: 'ថ្ងៃខាងមុខ',
    Categories: 'ប្រភេទ',
    Analytics: 'វិភាគ',
    Settings: 'ការកំណត់',
    Work: 'ការងារ',
    Personal: 'ផ្ទាល់ខ្លួន',
    Coding: 'កូដ',
    Study: 'ការសិក្សា'
  };

  const handleSelectAllToggle = () => {
    if (allFilteredSelected) {
      clearSelection();
    } else {
      selectAllFilteredTasks(tasks.map((t) => t.id));
    }
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-200/50 dark:border-slate-700/40">
      {/* Current Active Category Badge */}
      <div className="flex items-center gap-2">
        <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
          ទិដ្ឋភាព:
        </span>
        <span className="text-xs font-semibold px-2.5 py-1 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-lg border border-indigo-500/20">
          {categoryLabels[activeCategory] || activeCategory} ({tasks.length})
        </span>
      </div>

      {/* Control Bar: Batch Actions & Sort Dropdown */}
      <div className="flex items-center gap-3">
        {selectedTaskIds.length > 0 ? (
          <div className="flex items-center gap-2 animate-fadeInUp">
            <span className="text-xs font-semibold px-2.5 py-1 bg-indigo-500/10 text-indigo-500 rounded-lg">
              {selectedTaskIds.length} បានជ្រើស
            </span>

            <button
              onClick={bulkCompleteTasks}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 hover:bg-emerald-500 text-emerald-600 hover:text-white dark:text-emerald-400 rounded-xl text-xs font-medium transition-all active:scale-95"
            >
              <CheckSquare size={14} />
              <span>បញ្ចប់</span>
            </button>

            <button
              onClick={bulkDeleteTasks}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-red-500/10 hover:bg-red-500 text-red-600 hover:text-white dark:text-red-400 rounded-xl text-xs font-medium transition-all active:scale-95"
            >
              <Trash2 size={14} />
              <span>លុប</span>
            </button>

            <button
              onClick={clearSelection}
              className="p-1.5 text-slate-400 hover:text-slate-200 text-xs rounded-lg active:scale-90"
              title="មិនជ្រើសទាំងអស់"
            >
              <X size={16} />
            </button>
          </div>
        ) : (
          <button
            onClick={handleSelectAllToggle}
            className="text-xs text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium flex items-center gap-1.5"
          >
            {allFilteredSelected ? (
              <CheckSquare size={15} className="text-indigo-600 dark:text-indigo-400" />
            ) : (
              <Square size={15} />
            )}
            <span>ជ្រើសរើសទាំងអស់</span>
          </button>
        )}

        {/* Sort Dropdown */}
        <div className="flex items-center gap-2 pl-3 border-l border-slate-200 dark:border-slate-700/60">
          <ArrowUpDown size={14} className="text-slate-400" />
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-medium rounded-xl px-3 py-1.5 border border-slate-200/50 dark:border-slate-700/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
          >
            <option value="date">កាលបរិច្ឆេទកំណត់</option>
            <option value="priority">កំរិតអាទិភាព</option>
            <option value="title">តាមលំដាប់អក្សរ (A-Z)</option>
          </select>
        </div>
      </div>
    </div>
  );
}