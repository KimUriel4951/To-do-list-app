import React from 'react';
import { Search, Plus, Sun, Moon, Sparkles } from 'lucide-react'; // Import icons
import { useTasks } from '../../context/TaskContext';
import { useTheme } from '../../context/ThemeContext';
import CustomButton from '../common/CustomButton';

export default function AppHeader({ onOpenAddModal }) {
  const { searchQuery, setSearchQuery } = useTasks();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="glass-panel p-4 mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
      {/* App Logo */}
      <div className="flex items-center gap-2">
        <Sparkles className="w-6 h-6 text-indigo-500" />
        <h1 className="text-xl font-bold bg-linear-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
          Nara's TaskSpace
        </h1>
      </div>

      {/* Search Input with Icon */}
      <div className="relative w-full sm:w-80">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="ស្វែងរក..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-9 pr-4 py-2 text-sm rounded-xl transition-all outline-none 
                     bg-slate-200/70 border border-slate-300/80 text-slate-800 placeholder-slate-500 
                     focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20
                     dark:bg-slate-800/80 dark:border-slate-700/80 dark:text-slate-100 dark:placeholder-slate-400
                     dark:focus:bg-slate-900 dark:focus:border-indigo-400"
        />
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        <CustomButton variant="primary" onClick={onOpenAddModal} className="flex items-center gap-1.5">
          <Plus className="w-4 h-4" />
          <span>បន្ថែម</span>
        </CustomButton>

        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-xl border transition-all
                     bg-slate-200/70 border-slate-300 text-slate-700 hover:bg-slate-300/80
                     dark:bg-slate-800 dark:border-slate-700 dark:text-amber-400 dark:hover:bg-slate-700"
        >
          {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </div>
    </header>
  );
}