// src/components/common/EmptyIllustration.jsx
import React from 'react';

export default function EmptyIllustration({ className = "w-40 h-40" }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 200 200" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="100" cy="100" r="80" className="fill-slate-800/50 stroke-slate-700/50" strokeWidth="2" />
      <path d="M70 90L90 110L130 70" className="stroke-indigo-400" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="140" cy="60" r="4" className="fill-indigo-400 animate-pulse" />
      <circle cx="60" cy="140" r="6" className="fill-slate-600" />
    </svg>
  );
}