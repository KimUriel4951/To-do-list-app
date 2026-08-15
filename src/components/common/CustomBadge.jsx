import React from 'react';

export default function CustomBadge({ variant = 'default', children, className = '' }) {
  const variantStyles = {
    high: 'bg-red-500/15 text-red-500 border-red-500/30 dark:bg-red-500/20 dark:text-red-400',
    medium: 'bg-amber-500/15 text-amber-500 border-amber-500/30 dark:bg-amber-500/20 dark:text-amber-400',
    low: 'bg-emerald-500/15 text-emerald-500 border-emerald-500/30 dark:bg-emerald-500/20 dark:text-emerald-400',
    info: 'bg-cyan-500/15 text-cyan-500 border-cyan-500/30 dark:bg-cyan-500/20 dark:text-cyan-400',
    default: 'bg-slate-500/15 text-slate-600 border-slate-500/30 dark:text-slate-300',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-semibold rounded-full border ${
        variantStyles[variant.toLowerCase()] || variantStyles.default
      } ${className}`}
    >
      {children}
    </span>
  );
}