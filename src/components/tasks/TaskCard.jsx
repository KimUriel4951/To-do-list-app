import React from 'react';
import { CheckCircle, Circle, Trash2, Calendar, Tag, CheckSquare, Square } from 'lucide-react';
import { useTasks } from '../../context/TaskContext';

export default function TaskCard({ task }) {
  const { toggleTask, deleteTask, selectedTaskIds, toggleSelectTask } = useTasks();

  if (!task) return null;

  const isSelected = selectedTaskIds.includes(task.id);

  const priorityColors = {
    High: 'bg-red-500/10 text-red-500 border-red-500/20',
    Medium: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
    Low: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
  };

  const priorityLabels = {
    High: 'ខ្ពស់',
    Medium: 'មធ្យម',
    Low: 'ទាប'
  };

  const displayDate = task.dueDate 
    ? new Date(task.dueDate).toLocaleDateString('km-KH', { month: 'short', day: 'numeric' })
    : 'គ្មានកាលបរិច្ឆេទ';

  return (
    <div
      className={`glass-card p-4 flex flex-col justify-between transition-all duration-200 ease-out animate-fadeInUp hover:-translate-y-0.5 hover:shadow-md border ${
        isSelected
          ? 'border-indigo-500/50 bg-indigo-500/5 dark:bg-indigo-500/10'
          : 'border-transparent'
      } ${task.completed ? 'opacity-60' : ''}`}
    >
      <div>
        {/* Card Header */}
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            {/* Selection Checkbox */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleSelectTask(task.id);
              }}
              className="text-slate-400 hover:text-indigo-500 transition-colors active:scale-90"
              title={isSelected ? 'មិនជ្រើសកិច្ចការ' : 'ជ្រើសកិច្ចការ'}
            >
              {isSelected ? (
                <CheckSquare className="w-4 h-4 text-indigo-600 dark:text-indigo-400 animate-pop" />
              ) : (
                <Square className="w-4 h-4" />
              )}
            </button>

            <span className={`text-xs px-2.5 py-0.5 rounded-full border font-semibold flex items-center gap-1 ${priorityColors[task.priority] || priorityColors.Low}`}>
              <Tag className="w-3 h-3" />
              {priorityLabels[task.priority] || 'ទាប'} អាទិភាព
            </span>
          </div>

          <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {displayDate}
          </span>
        </div>

        {/* Task Title */}
        <h3 className={`font-semibold text-base text-slate-800 dark:text-slate-100 transition-all ${task.completed ? 'line-through text-slate-400 dark:text-slate-500' : ''}`}>
          {task.title}
        </h3>
        
        {/* Task Description */}
        {task.description && (
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
            {task.description}
          </p>
        )}
      </div>

      {/* Card Footer Actions */}
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-200/50 dark:border-slate-700/50">
        <button
          onClick={() => toggleTask(task.id)}
          className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-all active:scale-95 flex items-center gap-1.5 ${
            task.completed
              ? 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
              : 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/50'
          }`}
        >
          {task.completed ? (
            <>
              <CheckCircle className="w-3.5 h-3.5 text-emerald-500 animate-pop" />
              <span>បានបញ្ចប់</span>
            </>
          ) : (
            <>
              <Circle className="w-3.5 h-3.5" />
              <span>សម្គាល់ថាបញ្ចប់</span>
            </>
          )}
        </button>

        <button
          onClick={() => deleteTask(task.id)}
          className="text-xs text-red-500 hover:text-red-700 font-medium p-1.5 rounded-md hover:bg-red-50 dark:hover:bg-red-950/30 transition-all active:scale-90 flex items-center gap-1"
          title="លុបកិច្ចការ"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}