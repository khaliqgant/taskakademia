// Task-related types
export interface Task {
  id: string;
  userId: string;
  taskType: TaskType;
  params: TaskParams;
  status: TaskStatus;
  scheduledFor: Date;
  createdAt: Date;
  updatedAt: Date;
  result?: string;
  error?: string;
  progress?: number;
  logs?: TaskLog[];
}

export type TaskType = 'write-paper' | 'email-result' | 'shutdown' | 'research' | 'summarize';

export type TaskStatus = 'queued' | 'running' | 'completed' | 'failed' | 'cancelled';

export interface TaskParams {
  topic?: string;
  length?: string;
  style?: string;
  email?: string;
  [key: string]: any;
}

export interface TaskLog {
  timestamp: Date;
  level: 'info' | 'warn' | 'error';
  message: string;
}

// API Request/Response types
export interface CreateTaskRequest {
  taskType: TaskType;
  params: TaskParams;
  scheduledFor: string; // Natural language time string
  userId: string;
}

export interface CreateTaskResponse {
  success: boolean;
  task?: Task;
  error?: string;
}

export interface GetTaskResponse {
  success: boolean;
  task?: Task;
  error?: string;
}

export interface ListTasksResponse {
  success: boolean;
  tasks: Task[];
  error?: string;
}

// Job Queue types
export interface JobData {
  taskId: string;
  userId: string;
  taskType: TaskType;
  params: TaskParams;
  scheduledFor: Date;
}

// Time parsing types
export interface ParsedTime {
  date: Date;
  isValid: boolean;
  error?: string;
}

// Notification types
export interface EmailNotification {
  to: string;
  subject: string;
  body: string;
  taskId: string;
}

// User types (for future authentication)
export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
} 