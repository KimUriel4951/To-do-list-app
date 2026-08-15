import React from 'react';
import CustomBadge from '../common/CustomBadge';
import CustomButton from '../common/CustomButton';
import { formatDate } from '../../utils/dateHelpers';

export default function TaskDetailModal({ task, isOpen, onClose, onToggleComplete, onDelete }) {
  if (!isOpen || !task) return null;

  const priorityLabels = {
    High: 'ខ្ពស់',
    Medium: 'មធ្យម',
    Low: 'ទាប'
  };

  const categoryLabels = {
    Work: 'ការងារ',
    Personal: 'ផ្ទាល់ខ្លួន',
    Coding: 'កូដ',
    Study: 'ការសិក្សា',
    General: 'ទូទៅ'
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="glass-panel p-6 w-full max-w-lg shadow-2xl flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <CustomBadge variant={task.priority}>{priorityLabels[task.priority] || 'ទាប'} អាទិភាព</CustomBadge>
            <h2 className={`text-xl font-bold mt-2 text-slate-800 dark:text-white ${task.completed ? 'line-through text-slate-400' : ''}`}>
              {task.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-lg"
          >
            ✕
          </button>
        </div>

        <div className="text-sm text-slate-600 dark:text-slate-300 bg-white/40 dark:bg-slate-800/40 p-3 rounded-xl border border-white/20">
          {task.description || 'មិនមានការពិពណ៌នាសម្រាប់កិច្ចការនេះទេ។'}
        </div>

        <div className="flex flex-wrap gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div>
            <span className="font-semibold block text-slate-400">ប្រភេទ:</span>
            {categoryLabels[task.category] || task.category || 'ទូទៅ'}
          </div>
          <div>
            <span className="font-semibold block text-slate-400">កាលបរិច្ឆេទកំណត់:</span>
            {formatDate(task.dueDate) || 'មិនមានកំណត់'}
          </div>
          <div>
            <span className="font-semibold block text-slate-400">ស្ថានភាព:</span>
            {task.completed ? 'បានបញ្ចប់' : 'កំពុងរង់ចាំ'}
          </div>
        </div>

        <div className="flex items-center justify-between mt-2 pt-3 border-t border-slate-200/50 dark:border-slate-700/50">
          <CustomButton
            variant="danger"
            size="sm"
            onClick={() => {
              onDelete(task.id);
              onClose();
            }}
          >
            លុបកិច្ចការ
          </CustomButton>

          <div className="flex gap-2">
            <CustomButton variant="secondary" size="sm" onClick={onClose}>
              បិទ
            </CustomButton>
            <CustomButton
              variant="primary"
              size="sm"
              onClick={() => {
                onToggleComplete(task.id);
                onClose();
              }}
            >
              {task.completed ? 'សម្គាល់ថាកំពុងរង់ចាំ' : 'សម្គាល់ថាបញ្ចប់'}
            </CustomButton>
          </div>
        </div>
      </div>
    </div>
  );
}