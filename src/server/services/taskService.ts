import { Task, TaskStatus, TaskType, TaskParams } from '../../types';
import { v4 as uuidv4 } from 'uuid';

/**
 * In-memory task storage for MVP
 * TODO: Replace with Redis/PostgreSQL in production
 */
class TaskService {
  private tasks: Map<string, Task> = new Map();

  /**
   * Create a new task
   */
  async createTask(
    userId: string,
    taskType: TaskType,
    params: TaskParams,
    scheduledFor: Date
  ): Promise<Task> {
    const task: Task = {
      id: uuidv4(),
      userId,
      taskType,
      params,
      status: 'queued',
      scheduledFor,
      createdAt: new Date(),
      updatedAt: new Date(),
      logs: [],
    };

    this.tasks.set(task.id, task);
    return task;
  }

  /**
   * Get a task by ID
   */
  async getTask(taskId: string): Promise<Task | null> {
    return this.tasks.get(taskId) || null;
  }

  /**
   * Get all tasks for a user
   */
  async getUserTasks(userId: string): Promise<Task[]> {
    return Array.from(this.tasks.values())
      .filter(task => task.userId === userId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  /**
   * Update task status
   */
  async updateTaskStatus(taskId: string, status: TaskStatus): Promise<Task | null> {
    const task = this.tasks.get(taskId);
    if (!task) return null;

    task.status = status;
    task.updatedAt = new Date();
    this.tasks.set(taskId, task);
    return task;
  }

  /**
   * Update task result
   */
  async updateTaskResult(taskId: string, result: string): Promise<Task | null> {
    const task = this.tasks.get(taskId);
    if (!task) return null;

    task.result = result;
    task.status = 'completed';
    task.updatedAt = new Date();
    this.tasks.set(taskId, task);
    return task;
  }

  /**
   * Update task error
   */
  async updateTaskError(taskId: string, error: string): Promise<Task | null> {
    const task = this.tasks.get(taskId);
    if (!task) return null;

    task.error = error;
    task.status = 'failed';
    task.updatedAt = new Date();
    this.tasks.set(taskId, task);
    return task;
  }

  /**
   * Update task progress
   */
  async updateTaskProgress(taskId: string, progress: number): Promise<Task | null> {
    const task = this.tasks.get(taskId);
    if (!task) return null;

    task.progress = Math.min(100, Math.max(0, progress));
    task.updatedAt = new Date();
    this.tasks.set(taskId, task);
    return task;
  }

  /**
   * Add log entry to task
   */
  async addTaskLog(taskId: string, level: 'info' | 'warn' | 'error', message: string): Promise<Task | null> {
    const task = this.tasks.get(taskId);
    if (!task) return null;

    if (!task.logs) {
      task.logs = [];
    }

    task.logs.push({
      timestamp: new Date(),
      level,
      message,
    });

    task.updatedAt = new Date();
    this.tasks.set(taskId, task);
    return task;
  }

  /**
   * Get tasks that are ready to be processed (scheduled time has passed)
   */
  async getReadyTasks(): Promise<Task[]> {
    const now = new Date();
    return Array.from(this.tasks.values())
      .filter(task => 
        task.status === 'queued' && 
        task.scheduledFor <= now
      );
  }

  /**
   * Delete a task
   */
  async deleteTask(taskId: string): Promise<boolean> {
    return this.tasks.delete(taskId);
  }

  /**
   * Get task statistics for a user
   */
  async getUserTaskStats(userId: string): Promise<{
    total: number;
    queued: number;
    running: number;
    completed: number;
    failed: number;
  }> {
    const userTasks = await this.getUserTasks(userId);
    
    return {
      total: userTasks.length,
      queued: userTasks.filter(t => t.status === 'queued').length,
      running: userTasks.filter(t => t.status === 'running').length,
      completed: userTasks.filter(t => t.status === 'completed').length,
      failed: userTasks.filter(t => t.status === 'failed').length,
    };
  }
}

// Export singleton instance
export const taskService = new TaskService(); 