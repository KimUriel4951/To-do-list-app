import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Inbox } from 'lucide-react';
import { useTasks } from '../../context/TaskContext';
import TaskCard from './TaskCard';

export default function TaskList() {
  const context = useTasks();

  // Guard against undefined context or tasks array
  const tasks = context?.filteredTasks || context?.tasks || [];

  return (
    <div className="space-y-3">
      <AnimatePresence mode="popLayout">
        {tasks.map((task) => (
          <motion.div
            key={task.id || task._id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, x: -20 }}
            layout
            transition={{ duration: 0.2 }}
          >
            <TaskCard task={task} />
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Nice animated empty state icon */}
      {tasks.length === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col items-center justify-center py-12 text-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-3 shadow-lg shadow-indigo-500/5">
            <Inbox size={32} />
          </div>
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            រកមិនឃើញកិច្ចការ
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            អ្នកស្រាប់ស្រែសម្រាប់ទិដ្ឋភាពនេះ!
          </p>
        </motion.div>
      )}
    </div>
  );
}