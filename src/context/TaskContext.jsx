import React, { createContext, useContext, useState, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { INITIAL_TASKS } from '../utils/sampleData';

const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [allTasks, setAllTasks] = useLocalStorage('todo_tasks_v1', INITIAL_TASKS);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('date'); // 'date' | 'priority' | 'title'
  const [selectedTaskIds, setSelectedTaskIds] = useState([]);
  const [deletedTask, setDeletedTask] = useState(null);
  const [undoTimeoutId, setUndoTimeoutId] = useState(null);

  // --- TASK ACTIONS ---
  const addTask = (newTaskData) => {
    const newTask = {
      id: `task-${Date.now()}`,
      completed: false,
      createdAt: new Date().toISOString(),
      ...newTaskData
    };
    setAllTasks((prev) => [newTask, ...prev]);
  };

  const toggleTask = (id) => {
    setAllTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    const taskToDelete = allTasks.find((t) => t.id === id);
    if (!taskToDelete) return;

    if (undoTimeoutId) clearTimeout(undoTimeoutId);

    setDeletedTask(taskToDelete);
    setAllTasks((prev) => prev.filter((t) => t.id !== id));
    setSelectedTaskIds((prev) => prev.filter((taskId) => taskId !== id));

    const timeout = setTimeout(() => {
      setDeletedTask(null);
    }, 5000);

    setUndoTimeoutId(timeout);
  };

  const undoDelete = () => {
    if (!deletedTask) return;
    setAllTasks((prev) => [deletedTask, ...prev]);
    if (undoTimeoutId) clearTimeout(undoTimeoutId);
    setDeletedTask(null);
  };

  // --- BATCH / BULK ACTIONS ---
  const toggleSelectTask = (id) => {
    setSelectedTaskIds((prev) =>
      prev.includes(id) ? prev.filter((taskId) => taskId !== id) : [...prev, id]
    );
  };

  const selectAllFilteredTasks = (taskIds) => {
    setSelectedTaskIds(taskIds);
  };

  const clearSelection = () => {
    setSelectedTaskIds([]);
  };

  const bulkCompleteTasks = () => {
    setAllTasks((prev) =>
      prev.map((task) =>
        selectedTaskIds.includes(task.id) ? { ...task, completed: true } : task
      )
    );
    setSelectedTaskIds([]);
  };

  const bulkDeleteTasks = () => {
    setAllTasks((prev) => prev.filter((task) => !selectedTaskIds.includes(task.id)));
    setSelectedTaskIds([]);
  };

  // --- FILTERING & SORTING LOGIC ---
  const filteredTasks = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // 1. Filter Tasks
    const filtered = allTasks.filter((task) => {
      let isTodayTask = false;
      let isUpcomingTask = false;

      if (task.dueDate) {
        const [year, month, day] = task.dueDate.split('-').map(Number);
        const taskDate = new Date(year, month - 1, day);
        taskDate.setHours(0, 0, 0, 0);

        isTodayTask = taskDate.getTime() === today.getTime();
        isUpcomingTask = taskDate.getTime() > today.getTime();
      }

      let matchesCategory = false;
      if (activeCategory === 'All' || activeCategory === 'Categories') {
        matchesCategory = true;
      } else if (activeCategory === 'Due Today') {
        matchesCategory = isTodayTask;
      } else if (activeCategory === 'Upcoming') {
        matchesCategory = isUpcomingTask;
      } else {
        matchesCategory = task.category === activeCategory;
      }

      const matchesSearch =
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description?.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSearch;
    });

    // 2. Sort Tasks
    const priorityWeight = { High: 3, Medium: 2, Low: 1 };

    return [...filtered].sort((a, b) => {
      if (sortBy === 'priority') {
        const pA = priorityWeight[a.priority] || 0;
        const pB = priorityWeight[b.priority] || 0;
        return pB - pA;
      }

      if (sortBy === 'title') {
        return a.title.localeCompare(b.title);
      }

      // Default: Sort by Due Date
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return new Date(a.dueDate) - new Date(b.dueDate);
    });
  }, [allTasks, activeCategory, searchQuery, sortBy]);

  return (
    <TaskContext.Provider
      value={{
        tasks: filteredTasks,
        rawTasks: allTasks,
        searchQuery,
        setSearchQuery,
        activeCategory,
        setActiveCategory,
        sortBy,
        setSortBy,
        selectedTaskIds,
        toggleSelectTask,
        selectAllFilteredTasks,
        clearSelection,
        bulkCompleteTasks,
        bulkDeleteTasks,
        addTask,
        toggleTask,
        deleteTask,
        undoDelete,
        deletedTask
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => useContext(TaskContext);