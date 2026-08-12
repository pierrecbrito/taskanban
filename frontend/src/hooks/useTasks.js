import { useState, useEffect, useCallback } from 'react';
import { fetchTasks, createTask, updateTask, deleteTask } from '../api/tasks';

export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchTasks();
      setTasks(data || []);
    } catch (err) {
      setError(err.message || "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const addTask = async (taskData) => {
    setLoading(true);
    try {
      await createTask(taskData);
      await loadTasks();
    } catch (err) {
      setError(err.message || "Failed to add task");
      setLoading(false);
      throw err;
    }
  };

  const editTask = async (id, taskData) => {
    setLoading(true);
    try {
      await updateTask(id, taskData);
      await loadTasks();
    } catch (err) {
      setError(err.message || "Failed to update task");
      setLoading(false);
      throw err;
    }
  };

  const removeTask = async (id) => {
    setLoading(true);
    try {
      await deleteTask(id);
      await loadTasks();
    } catch (err) {
      setError(err.message || "Failed to delete task");
      setLoading(false);
      throw err;
    }
  };

  const moveTask = async (id, newStatus) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    await editTask(id, { ...task, status: newStatus });
  };

  return {
    tasks,
    loading,
    error,
    loadTasks,
    addTask,
    editTask,
    removeTask,
    moveTask,
  };
}
