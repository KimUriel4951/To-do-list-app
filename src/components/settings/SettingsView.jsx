// src/components/settings/SettingsView.jsx
import React, { useState } from 'react';
import { 
  Sun, 
  Moon, 
  Trash2, 
  Download, 
  Upload, 
  Bell, 
  ShieldAlert, 
  CheckCircle2 
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useTasks } from '../../context/TaskContext';

export default function SettingsView() {
  const { theme, toggleTheme } = useTheme();
  const { rawTasks } = useTasks();
  const [notifications, setNotifications] = useState(true);
  const [showConfirmReset, setShowConfirmReset] = useState(false);
  const [actionMessage, setActionMessage] = useState('');

  // Export Tasks as JSON File
  const handleExportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(rawTasks, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `taskspace_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    showToastMessage("ទិន្នន័យត្រូវបាននាំចេញដោយជោគជ័យ!");
  };

  // Reset/Clear LocalStorage
  const handleClearAllData = () => {
    localStorage.removeItem('todo_tasks_v1');
    window.location.reload();
  };

  const showToastMessage = (msg) => {
    setActionMessage(msg);
    setTimeout(() => setActionMessage(''), 3000);
  };

  return (
    <div className="glass-panel p-6 md:p-8 flex flex-col gap-8 max-w-4xl animate-fadeIn">
      {/* Toast Feedback Banner */}
      {actionMessage && (
        <div className="flex items-center gap-2 p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xl text-sm">
          <CheckCircle2 size={18} />
          <span>{actionMessage}</span>
        </div>
      )}

      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">ការកំណត់</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          រៀបចំការកំណត់ និងរចនាប័ទ្មកម្មវិធីរបស់អ្នក។
        </p>
      </div>

      <div className="flex flex-col gap-6">
        {/* SECTION 1: Appearance & Theme */}
        <section className="space-y-4">
          <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            ទិដ្ឋភាព
          </h3>
          <div className="flex items-center justify-between p-4 bg-slate-100/50 dark:bg-slate-800/40 rounded-2xl border border-slate-200/50 dark:border-slate-700/40">
            <div className="flex items-center gap-3">
              {theme === 'dark' ? (
                <Moon className="text-indigo-400" size={22} />
              ) : (
                <Sun className="text-amber-500" size={22} />
              )}
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  រចនាប័ទ្ម
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  បច្ចុប្បន្នបានកំណត់ជា {theme === 'dark' ? 'ម៉ូដងងឹត' : 'ម៉ូដភ្លឺ'}
                </p>
              </div>
            </div>

            <button
              onClick={toggleTheme}
              className="px-4 py-2 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-500/20 transition-all"
            >
              ប្តូរទៅ {theme === 'dark' ? 'ភ្លឺ' : 'ងងឹត'}
            </button>
          </div>
        </section>

        {/* SECTION 2: Notification Preferences */}
        <section className="space-y-4">
          <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            ការជូនដំណឹង
          </h3>
          <div className="flex items-center justify-between p-4 bg-slate-100/50 dark:bg-slate-800/40 rounded-2xl border border-slate-200/50 dark:border-slate-700/40">
            <div className="flex items-center gap-3">
              <Bell className="text-indigo-500" size={22} />
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  ការរំលឹកកិច្ចការ
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  ទទួលបានការជូនដំណឹងសម្រាប់កិច្ចការដែលនឹងកំណត់
                </p>
              </div>
            </div>

            <button
              onClick={() => setNotifications(!notifications)}
              className={`w-12 h-6 rounded-full transition-colors relative p-1 ${
                notifications ? 'bg-indigo-600' : 'bg-slate-300 dark:bg-slate-700'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-white transition-transform ${
                  notifications ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </section>

        {/* SECTION 3: Workspace Data & Backups */}
        <section className="space-y-4">
          <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            ការគ្រប់គ្រងទិន្នន័យ
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Export */}
            <div className="p-4 bg-slate-100/50 dark:bg-slate-800/40 rounded-2xl border border-slate-200/50 dark:border-slate-700/40 flex flex-col justify-between gap-4">
              <div className="flex items-center gap-3">
                <Download className="text-indigo-400" size={20} />
                <div>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">នាំចេញបម្រុងទុក</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">រក្សាទុកកិច្ចការទាំងអស់ទៅជាឯកសារ JSON</p>
                </div>
              </div>
              <button
                onClick={handleExportData}
                className="w-full py-2 bg-slate-200 dark:bg-slate-700/60 hover:bg-indigo-600 hover:text-white text-slate-700 dark:text-slate-200 text-xs font-medium rounded-xl transition-all"
              >
                នាំចេញ JSON
              </button>
            </div>

            {/* Clear All Data */}
            <div className="p-4 bg-red-500/5 border border-red-500/20 rounded-2xl flex flex-col justify-between gap-4">
              <div className="flex items-center gap-3">
                <Trash2 className="text-red-400" size={20} />
                <div>
                  <p className="text-sm font-semibold text-red-400">សម្អាតកន្លែងធ្វើការ</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">លុបកិច្ចការទាំងអស់ក្នុងការផ្ទុកក្នុងមូលដ្ឋាន</p>
                </div>
              </div>

              {!showConfirmReset ? (
                <button
                  onClick={() => setShowConfirmReset(true)}
                  className="w-full py-2 bg-red-500/10 hover:bg-red-500 hover:text-white text-red-400 text-xs font-medium rounded-xl transition-all"
                >
                  កំណត់ឡើងវិញ
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={handleClearAllData}
                    className="flex-1 py-2 bg-red-600 text-white text-xs font-bold rounded-xl hover:bg-red-700 transition-all"
                  >
                    បញ្ជាក់ការសម្អាត
                  </button>
                  <button
                    onClick={() => setShowConfirmReset(false)}
                    className="px-3 py-2 bg-slate-700 text-slate-300 text-xs rounded-xl"
                  >
                    បោះបង់
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}