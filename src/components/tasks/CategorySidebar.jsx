// src/components/tasks/CategorySidebar.jsx
import React from 'react';
import { Tag, Folder, Plus, CheckCircle2, ListTodo } from 'lucide-react';
import { useTasks } from '../../context/TaskContext';

export default function CategorySidebar() {
  const { activeCategory, setActiveCategory, rawTasks } = useTasks();

  const categories = ['All', 'Work', 'Personal', 'Coding', 'Study'];

  // Calculate live counts per category
  const getCategoryCount = (cat) => {
    if (cat === 'All') return rawTasks.length;
    return rawTasks.filter((t) => t.category === cat).length;
  };

  // Quick stats calculation
  const totalTasks = rawTasks.length;
  const completedTasks = rawTasks.filter((t) => t.completed).length;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <aside className="w-64 shrink-0 h-[calc(100vh-2rem)] sticky top-4 glass-card p-4 flex flex-col justify-between border border-slate-800/80 rounded-2xl bg-slate-900/40 backdrop-blur-xl">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-2 px-2 pb-3 border-b border-slate-800/60">
          <Folder size={18} className="text-indigo-400" />
          <h2 className="text-sm font-bold text-slate-200 tracking-wide uppercase">
            Categories
          </h2>
        </div>

        {/* Category List */}
        <nav className="space-y-1.5">
          {categories.map((cat) => {
            const count = getCategoryCount(cat);
            const isActive = activeCategory === cat;

            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 active:scale-95 ${
                  isActive
                    ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 shadow-sm shadow-indigo-500/10'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {cat === 'All' ? (
                    <ListTodo size={15} className={isActive ? 'text-indigo-400' : 'text-slate-500'} />
                  ) : (
                    <Tag size={15} className={isActive ? 'text-indigo-400' : 'text-slate-500'} />
                  )}
                  <span>{cat}</span>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition-colors ${
                    isActive
                      ? 'bg-indigo-500/20 text-indigo-300'
                      : 'bg-slate-800/80 text-slate-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Mini Progress Card */}
      <div className="p-3.5 rounded-xl bg-slate-950/40 border border-slate-800/60 space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="flex items-center gap-1.5 text-slate-400">
            <CheckCircle2 size={14} className="text-emerald-400" />
            Done Ratio
          </span>
          <span className="text-slate-200">{completionRate}%</span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-indigo-500 h-full transition-all duration-500 rounded-full"
            style={{ width: `${completionRate}%` }}
          />
        </div>

        <p className="text-[11px] text-slate-500 text-right">
          {completedTasks} / {totalTasks} Completed
        </p>
      </div>
    </aside>
  );
}