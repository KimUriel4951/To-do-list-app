// src/App.jsx
import React, { useState, useEffect, Suspense } from 'react';
import { TaskProvider, useTasks } from './context/TaskContext';
import { ThemeProvider } from './context/ThemeContext';
import { useTaskStats } from './hooks/useTaskStats';

// Layout & Dashboard Components
import AppHeader from './components/layout/AppHeader';
import Sidebar from './components/layout/Sidebar';
import StatCard from './components/dashboard/StatCard';
import TaskOverviewGraph from './components/dashboard/TaskOverviewGraph';

// Task Domain Components
import TaskFilters from './components/tasks/TaskFilters';
import TaskList from './components/tasks/TaskList';
import TaskForm from './components/tasks/TaskForm';

// Common UI Components
import Toast from './components/common/Toast';

// Settings Components
import SettingsView from './components/settings/SettingsView';

// 3D Experience Components
import BackgroundGlassOrb from './components/3d/BackgroundGlassOrb';
import TrophyModal3D from './components/3d/TrophyModal3D';
import Badge3D from './components/3d/Badge3D';
import Confetti3D from './components/3d/Confetti3D';
import EarthSnowGlobe from './components/3d/EarthSnowGlobe';

function DashboardContent() {
  const { rawTasks, activeCategory } = useTasks();
  const stats = useTaskStats(rawTasks);
  const [isFormOpen, setIsFormOpen] = useState(false);
  
  // State to trigger 3D Completion Effects
  const [showTrophy, setShowTrophy] = useState(false);
  const [hasDismissedTrophy, setHasDismissedTrophy] = useState(false);

  // Trigger 3D Trophy & Confetti when 100% completion is reached
  useEffect(() => {
    if (stats.total > 0 && stats.progress === 100) {
      if (!hasDismissedTrophy) {
        setShowTrophy(true);
      }
    } else {
      setHasDismissedTrophy(false);
      setShowTrophy(false);
    }
  }, [stats.progress, stats.total, hasDismissedTrophy]);

  const handleCloseTrophy = () => {
    setShowTrophy(false);
    setHasDismissedTrophy(true);
  };

  return (
    <div className="relative min-h-screen text-slate-900 dark:text-slate-100 overflow-x-hidden">
      {/* 1. Ambient Background 3D Snow */}
      <BackgroundGlassOrb />

      {/* 2. Full-Screen 3D Celebration Confetti (Fires on 100% completion) */}
      <Confetti3D isActive={showTrophy} />

      {/* Main UI Container */}
      <div className="relative z-10 min-h-screen p-4 md:p-8 max-w-7xl mx-auto flex flex-col">
        {/* Top Header Bar */}
        <AppHeader onOpenAddModal={() => setIsFormOpen(true)} />

        {/* Main Dashboard Layout Split */}
        <div className="flex flex-col md:flex-row gap-6 flex-1 mt-6 items-start">
          {/* Sidebar Area with 3D Earth Snow Globe Widget */}
          <aside className="w-full md:w-64 shrink-0 md:sticky md:top-8 flex flex-col gap-6">
            <Sidebar />
            
            {/* 3D Snow Globe Mascot Widget */}
            <div className="glass-panel p-4 flex flex-col items-center justify-center text-center">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                បាល់ផែនដី 3D
              </p>
              
              <Suspense fallback={
                <div className="w-36 h-36 flex items-center justify-center text-xs text-slate-400">
                  កំពុងផ្ទុកផែនដី...
                </div>
              }>
                <EarthSnowGlobe className="w-36 h-36" />
              </Suspense>

              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                អូសដើម្បីបង្វិល
              </p>
            </div>
          </aside>

          {/* Dynamic Content Main Panel */}
          <main className="flex-1 min-w-0 w-full flex flex-col gap-6">
            {/* 1. ANALYTICS VIEW */}
            {activeCategory === 'Analytics' && (
              <div className="glass-panel p-6 flex flex-col gap-6">
                <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">
                  វិភាគ និងដំណើរការ
                </h2>
                <TaskOverviewGraph />
              </div>
            )}

            {/* 2. SETTINGS VIEW */}
            {activeCategory === 'Settings' && <SettingsView />}

            {/* 3. TODAY / UPCOMING / CATEGORIES / ALL TASKS VIEW */}
            {activeCategory !== 'Analytics' && activeCategory !== 'Settings' && (
              <>
                {/* Metric Cards Grid + 3D Achievement Star Badge */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 items-center">
                  <StatCard label="កិច្ចការទាំងអស់" value={stats.total} />
                  <StatCard label="បានបញ្ចប់" value={stats.completed} colorClass="text-emerald-500" />
                  <StatCard label="កំពុងរង់ចាំ" value={stats.pending} colorClass="text-amber-500" />
                   
                  {/* Progress Card wrapped with 3D Star Badge */}
                  <div className="glass-panel p-4 relative overflow-hidden flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">ដំណើរការ</p>
                      <p className="text-2xl font-bold text-indigo-500 mt-1">{stats.progress}%</p>
                    </div>
                    {/* Spinning 3D Star Medal */}
                    <div className="w-16 h-16 shrink-0 -mr-2">
                      <Badge3D className="w-full h-full" />
                    </div>
                  </div>
                </div>

                {/* Category Progress Overview */}
                <TaskOverviewGraph />

                {/* Filter Bar & Task Cards List */}
                <div className="glass-panel p-6 flex-1 flex flex-col">
                  <TaskFilters />
                  <TaskList />
                </div>
              </>
            )}
          </main>
        </div>

        {/* Quick Add Modal Form */}
        <TaskForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />

        {/* Soft Delete Notification Toast */}
        <Toast />

        {/* 3D Gamified Completion Trophy Modal */}
        <TrophyModal3D isOpen={showTrophy} onClose={handleCloseTrophy} />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <TaskProvider>
        <DashboardContent />
      </TaskProvider>
    </ThemeProvider>
  );
}