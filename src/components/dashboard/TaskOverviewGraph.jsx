import React from 'react';
import { useTasks } from '../../context/TaskContext';
import { useTaskStats } from '../../hooks/useTaskStats';
import ProgressBar from '../common/ProgressBar';

export default function TaskOverviewGraph() {
  const { rawTasks } = useTasks();
  const stats = useTaskStats(rawTasks);

  const categories = ['Work', 'Personal', 'Coding', 'Study'];
  const categoryLabels = {
    Work: 'ការងារ',
    Personal: 'ផ្ទាល់ខ្លួន',
    Coding: 'កូដ',
    Study: 'ការសិក្សា'
  };

  const categoryCounts = categories.map((cat) => {
    const total = rawTasks.filter((t) => t.category === cat).length;
    const completed = rawTasks.filter((t) => t.category === cat && t.completed).length;
    return { name: cat, total, completed };
  });

  return (
    <div className="glass-panel p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base">
          គោលការណ៍សរុបនៃការងារ
        </h3>
        <span className="text-xs font-semibold text-indigo-500 bg-indigo-500/10 px-2.5 py-1 rounded-full">
          {stats.progress}% សម្រេច
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {categoryCounts.map((cat) => {
          const pct = cat.total > 0 ? Math.round((cat.completed / cat.total) * 100) : 0;
          return (
            <div key={cat.name} className="flex flex-col gap-1.5">
              <div className="flex justify-between text-xs font-medium text-slate-600 dark:text-slate-300">
                <span>{categoryLabels[cat.name] || cat.name}</span>
                <span>
                  {cat.completed}/{cat.total} ({pct}%)
                </span>
              </div>
              <ProgressBar progress={pct} height="h-1.5" />
            </div>
          );
        })}
      </div>
    </div>
  );
}