import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { taskService } from '../services/taskService';
import { parseNaturalTime } from '../utils/timeParser';
import { CreateTaskResponse, GetTaskResponse, ListTasksResponse } from '../../types';

const router = Router();

// Validation schemas
const createTaskSchema = z.object({
  taskType: z.enum(['write-paper', 'email-result', 'shutdown', 'research', 'summarize']),
  params: z.object({
    topic: z.string().optional(),
    length: z.string().optional(),
    style: z.string().optional(),
    email: z.string().email().optional(),
  }).passthrough(),
  scheduledFor: z.string().min(1, 'Scheduled time is required'),
  userId: z.string().min(1, 'User ID is required'),
});

/**
 * Create a new task
 * POST /api/tasks
 */
router.post('/', async (req: Request, res: Response<CreateTaskResponse>) => {
  try {
    // Validate request body
    const validatedData = createTaskSchema.parse(req.body);
    const { taskType, params, scheduledFor, userId } = validatedData;

    // Parse natural language time
    const parsedTime = parseNaturalTime(scheduledFor);
    if (!parsedTime.isValid) {
      return res.status(400).json({
        success: false,
        error: parsedTime.error || 'Invalid time format',
      });
    }

    // Create task
    const task = await taskService.createTask(
      userId,
      taskType,
      params,
      parsedTime.date
    );

    // Add initial log
    await taskService.addTaskLog(task.id, 'info', `Task scheduled for ${parsedTime.date.toLocaleString()}`);

    res.status(201).json({
      success: true,
      task,
    });
  } catch (error) {
    console.error('Error creating task:', error);
    
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: `Validation error: ${error.errors.map(e => e.message).join(', ')}`,
      });
    }

    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
});

/**
 * Get task statistics for a user
 * GET /api/tasks/stats?userId=123
 */
router.get('/stats', async (req: Request, res: Response) => {
  try {
    const { userId } = req.query;

    if (!userId || typeof userId !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'User ID is required',
      });
    }

    const stats = await taskService.getUserTaskStats(userId);

    res.json({
      success: true,
      stats,
    });
  } catch (error) {
    console.error('Error getting task stats:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
});

/**
 * Get a specific task by ID
 * GET /api/tasks/:id
 */
router.get('/:id', async (req: Request, res: Response<GetTaskResponse>) => {
  try {
    const { id } = req.params;
    const task = await taskService.getTask(id);

    if (!task) {
      return res.status(404).json({
        success: false,
        error: 'Task not found',
      });
    }

    res.json({
      success: true,
      task,
    });
  } catch (error) {
    console.error('Error getting task:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
});

/**
 * Get all tasks for a user
 * GET /api/tasks?userId=123
 */
router.get('/', async (req: Request, res: Response<ListTasksResponse>) => {
  try {
    const { userId } = req.query;

    if (!userId || typeof userId !== 'string') {
      return res.status(400).json({
        success: false,
        tasks: [],
        error: 'User ID is required',
      });
    }

    const tasks = await taskService.getUserTasks(userId);

    res.json({
      success: true,
      tasks,
    });
  } catch (error) {
    console.error('Error getting user tasks:', error);
    res.status(500).json({
      success: false,
      tasks: [],
      error: 'Internal server error',
    });
  }
});

/**
 * Delete a task
 * DELETE /api/tasks/:id
 */
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await taskService.deleteTask(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        error: 'Task not found',
      });
    }

    res.json({
      success: true,
      message: 'Task deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
});

export default router; 