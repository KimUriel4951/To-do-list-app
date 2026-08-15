import React from 'react';
import { 
  Calendar, 
  Clock, 
  FolderCheck, 
  BarChart2, 
  Settings 
} from 'lucide-react';
import { useTasks } from '../../context/TaskContext';
import { useTaskStats } from '../../hooks/useTaskStats';

const NAV_ITEMS = [
  { label: 'ថ្ងៃនេះ', value: 'Due Today', icon: Calendar },
  { label: 'ថ្ងៃខាងមុខ', value: 'Upcoming', icon: Clock },
  { label: 'ប្រភេទ', value: 'Categories', icon: FolderCheck },
  { label: 'វិភាគ', value: 'Analytics', icon: BarChart2 },
  { label: 'ការកំណត់', value: 'Settings', icon: Settings },
];

export default function Sidebar() {
  const { activeCategory, setActiveCategory, rawTasks } = useTasks();
  const stats = useTaskStats(rawTasks);

  return (
    <aside className="glass-panel p-4 w-full md:w-64 flex flex-col justify-between shrink-0 min-h-120">
      {/* Top Navigation Links */}
      <div className="flex flex-col gap-2">
        <h2 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-3 py-2">
          មីនុយ
        </h2>
        
        <nav className="flex flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              activeCategory === item.value ||
              (item.label === 'ថ្ងៃនេះ' && activeCategory === 'Due Today');

            return (
              <button
                key={item.label}
                onClick={() => setActiveCategory(item.value)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-left ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800/40'
                }`}
              >
                <Icon size={18} className={isActive ? 'text-white' : 'text-slate-400'} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Goal Widget (Fills empty vertical space) */}
      <div className="pt-4 border-t border-slate-200/50 dark:border-slate-700/40 space-y-3">
        <div className="p-3.5 bg-slate-100/60 dark:bg-slate-800/40 rounded-xl border border-slate-200/50 dark:border-slate-700/40">
          <div className="flex justify-between items-center text-xs mb-2">
            <span className="font-medium text-slate-600 dark:text-slate-400">គោលដៅប្រចាំថ្ងៃ</span>
            <span className="font-bold text-indigo-600 dark:text-indigo-400">{stats.progress}%</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-700/50 h-2 rounded-full overflow-hidden">
            <div
              className="bg-indigo-600 dark:bg-indigo-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${stats.progress}%` }}
            ></div>
          </div>
        </div>

        <div className="text-[11px] text-slate-400 dark:text-slate-500 text-center">
          ផ្ទាំងគ្រប់គ្រង TaskSpace v1.0
        </div>
      </div>
    </aside>
  );
}