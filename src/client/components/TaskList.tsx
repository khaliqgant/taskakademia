import React, { useState } from 'react';
import { Task } from '../../types';

interface TaskListProps {
  tasks: Task[];
  onDelete: (taskId: string) => Promise<{ success: boolean; error?: string }>;
  onRefresh: () => void;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, onDelete, onRefresh }) => {
  const [deletingTask, setDeletingTask] = useState<string | null>(null);

  /**
   * Handle task deletion
   */
  const handleDelete = async (taskId: string) => {
    if (!confirm('Are you sure you want to delete this task?')) {
      return;
    }

    setDeletingTask(taskId);
    try {
      const result = await onDelete(taskId);
      if (!result.success) {
        alert(`Failed to delete task: ${result.error}`);
      }
    } catch (error) {
      alert('An error occurred while deleting the task');
    } finally {
      setDeletingTask(null);
    }
  };

  /**
   * Format date for display
   */
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  /**
   * Get status badge class
   */
  const getStatusClass = (status: string) => {
    switch (status) {
      case 'queued':
        return 'status-queued';
      case 'running':
        return 'status-running';
      case 'completed':
        return 'status-completed';
      case 'failed':
        return 'status-failed';
      default:
        return 'status-queued';
    }
  };

  /**
   * Get task type display name
   */
  const getTaskTypeDisplay = (taskType: string) => {
    switch (taskType) {
      case 'write-paper':
        return 'Write Paper';
      case 'research':
        return 'Research';
      case 'summarize':
        return 'Summarize';
      default:
        return taskType;
    }
  };

  if (tasks.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-gray-400 mb-4">
          <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks yet</h3>
        <p className="text-gray-500">Schedule your first AI task to get started!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header with refresh button */}
      <div className="flex justify-between items-center">
        <span className="text-sm text-gray-500">
          {tasks.length} task{tasks.length !== 1 ? 's' : ''}
        </span>
        <button
          onClick={onRefresh}
          className="text-sm text-blue-600 hover:text-blue-700 font-medium"
        >
          Refresh
        </button>
      </div>

      {/* Task list */}
      <div className="space-y-3">
        {tasks.map((task) => (
          <div key={task.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
            <div className="flex justify-between items-start mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`status-badge ${getStatusClass(task.status)}`}>
                    {task.status}
                  </span>
                  <span className="text-sm text-gray-500">
                    {getTaskTypeDisplay(task.taskType)}
                  </span>
                </div>
                <h3 className="font-medium text-gray-900 mb-1">
                  {task.params.topic || 'Untitled Task'}
                </h3>
                <p className="text-sm text-gray-600">
                  Scheduled for {formatDate(task.scheduledFor)}
                </p>
              </div>
              
              <button
                onClick={() => handleDelete(task.id)}
                disabled={deletingTask === task.id}
                className="text-gray-400 hover:text-red-600 transition-colors disabled:opacity-50"
                title="Delete task"
              >
                {deletingTask === task.id ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-600"></div>
                ) : (
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                )}
              </button>
            </div>

            {/* Progress bar for running tasks */}
            {task.status === 'running' && task.progress !== undefined && (
              <div className="mb-3">
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>Progress</span>
                  <span>{task.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${task.progress}%` }}
                  ></div>
                </div>
              </div>
            )}

            {/* Task details */}
            <div className="text-sm text-gray-600 space-y-1">
              {task.params.length && (
                <p>Length: {task.params.length}</p>
              )}
              {task.params.style && (
                <p>Style: {task.params.style}</p>
              )}
              {task.params.email && (
                <p>Email: {task.params.email}</p>
              )}
            </div>

            {/* Result or error */}
            {task.result && (
              <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm text-green-800 font-medium mb-1">Result:</p>
                <p className="text-sm text-green-700">{task.result}</p>
              </div>
            )}

            {task.error && (
              <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-800 font-medium mb-1">Error:</p>
                <p className="text-sm text-red-700">{task.error}</p>
              </div>
            )}

            {/* Logs */}
            {task.logs && task.logs.length > 0 && (
              <div className="mt-3">
                <details className="text-sm">
                  <summary className="cursor-pointer text-gray-600 hover:text-gray-800">
                    View logs ({task.logs.length})
                  </summary>
                  <div className="mt-2 space-y-1">
                    {task.logs.map((log, index) => (
                      <div key={index} className="text-xs text-gray-500">
                        <span className="font-mono">
                          {new Date(log.timestamp).toLocaleTimeString()}
                        </span>
                        <span className={`ml-2 px-1 rounded text-xs ${
                          log.level === 'error' ? 'bg-red-100 text-red-800' :
                          log.level === 'warn' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {log.level}
                        </span>
                        <span className="ml-2">{log.message}</span>
                      </div>
                    ))}
                  </div>
                </details>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskList; 