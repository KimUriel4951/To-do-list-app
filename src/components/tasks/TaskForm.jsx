import React, { useState } from 'react';
import { useTasks } from '../../context/TaskContext';

export default function TaskForm({ isOpen, onClose }) {
  const { addTask } = useTasks();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Work');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    addTask({ title, description, category, priority, dueDate });
    setTitle('');
    setDescription('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="glass-panel p-6 w-full max-w-md shadow-2xl">
        <h2 className="text-lg font-bold mb-4 text-slate-800 dark:text-white">បង្កើតកិច្ចការថ្មី</h2>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="ចំណងជើងកិច្ចការ..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full px-3 py-2 rounded-xl bg-white/50 dark:bg-slate-800/50 border border-white/40 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <textarea
            placeholder="ការពិពណ៌នា (ជាជម្រើស)..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full px-3 py-2 rounded-xl bg-white/50 dark:bg-slate-800/50 border border-white/40 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
          />

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-400 font-semibold mb-1 block">ប្រភេទ</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white/50 dark:bg-slate-800/50 border border-white/40 text-sm"
              >
                <option value="Work">ការងារ</option>
                <option value="Personal">ផ្ទាល់ខ្លួន</option>
                <option value="Coding">កូដ</option>
                <option value="Study">ការសិក្សា</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-400 font-semibold mb-1 block">អាទិភាព</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white/50 dark:bg-slate-800/50 border border-white/40 text-sm"
              >
                <option value="Low">ទាប</option>
                <option value="Medium">មធ្យម</option>
                <option value="High">ខ្ពស់</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs text-slate-400 font-semibold mb-1 block">កាលបរិច្ឆេទកំណត់</label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white/50 dark:bg-slate-800/50 border border-white/40 text-sm"
            />
          </div>

          <div className="flex justify-end gap-2 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm font-medium hover:bg-white/40 text-slate-600 dark:text-slate-300"
            >
              បោះបង់
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-500/20"
            >
              បង្កើតកិច្ចការ
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}