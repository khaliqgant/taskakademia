import React, { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import TaskStats from './components/TaskStats';
import { Task } from '../types';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // For MVP, using a fixed user ID
  const userId = 'demo-user-123';

  /**
   * Fetch tasks from the API
   */
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/tasks?userId=${userId}`);
      const data = await response.json();
      
      if (data.success) {
        setTasks(data.tasks);
      } else {
        setError(data.error || 'Failed to fetch tasks');
      }
    } catch (err) {
      setError('Network error while fetching tasks');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Create a new task
   */
  const handleCreateTask = async (taskData: {
    taskType: string;
    params: any;
    scheduledFor: string;
  }) => {
    try {
      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...taskData,
          userId,
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        // Refresh tasks list
        await fetchTasks();
        return { success: true };
      } else {
        return { success: false, error: data.error };
      }
    } catch (err) {
      return { success: false, error: 'Network error while creating task' };
    }
  };

  /**
   * Delete a task
   */
  const handleDeleteTask = async (taskId: string) => {
    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: 'DELETE',
      });

      const data = await response.json();
      
      if (data.success) {
        await fetchTasks();
        return { success: true };
      } else {
        return { success: false, error: data.error };
      }
    } catch (err) {
      return { success: false, error: 'Network error while deleting task' };
    }
  };

  // Fetch tasks on component mount
  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            TaskAkademia
          </h1>
          <p className="text-gray-600">
            AI-driven background task scheduler for students
          </p>
        </header>

        {/* Error Display */}
        {error && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-800">{error}</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Task Form */}
          <div className="lg:col-span-1">
            <div className="card">
              <h2 className="text-xl font-semibold mb-4">Schedule New Task</h2>
              <TaskForm onSubmit={handleCreateTask} />
            </div>
          </div>

          {/* Task List and Stats */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats */}
            <TaskStats tasks={tasks} />
            
            {/* Task List */}
            <div className="card">
              <h2 className="text-xl font-semibold mb-4">Your Tasks</h2>
              {loading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                  <p className="mt-2 text-gray-600">Loading tasks...</p>
                </div>
              ) : (
                <TaskList 
                  tasks={tasks} 
                  onDelete={handleDeleteTask}
                  onRefresh={fetchTasks}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App; 