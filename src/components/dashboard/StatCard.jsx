import React from 'react';

export default function StatCard({ label, value, colorClass }) {
  return (
    <div className="glass-card p-4 flex-1 min-w-50 flex flex-col justify-between">
      <span className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
        {label}
      </span>
      <p className={`text-2xl font-extrabold mt-1 ${colorClass || 'text-slate-900 dark:text-white'}`}>
        {value}
      </p>
    </div>
  );
}