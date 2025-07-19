import * as chrono from 'chrono-node';
import { ParsedTime } from '../../types';

/**
 * Parse natural language time string into a precise Date object
 * @param timeString - Natural language time (e.g., "Monday at 9am", "tomorrow at 3pm")
 * @returns ParsedTime object with date and validation status
 */
export function parseNaturalTime(timeString: string): ParsedTime {
  try {
    // Parse the time string using chrono-node
    const parsedDate = chrono.parseDate(timeString);
    
    if (!parsedDate) {
      return {
        date: new Date(),
        isValid: false,
        error: 'Could not parse the time string. Please try a different format.',
      };
    }

    // Check if the parsed date is in the past
    const now = new Date();
    if (parsedDate <= now) {
      return {
        date: parsedDate,
        isValid: false,
        error: 'The specified time is in the past. Please choose a future time.',
      };
    }

    return {
      date: parsedDate,
      isValid: true,
    };
  } catch (error) {
    return {
      date: new Date(),
      isValid: false,
      error: `Error parsing time: ${error instanceof Error ? error.message : 'Unknown error'}`,
    };
  }
}

/**
 * Calculate delay in milliseconds from now until the specified date
 * @param targetDate - The target date to calculate delay for
 * @returns Delay in milliseconds
 */
export function calculateDelay(targetDate: Date): number {
  const now = Date.now();
  const target = targetDate.getTime();
  return Math.max(0, target - now);
}

/**
 * Format a date for display
 * @param date - Date to format
 * @returns Formatted date string
 */
export function formatDateForDisplay(date: Date): string {
  return date.toLocaleString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

/**
 * Get relative time description (e.g., "in 2 hours", "tomorrow")
 * @param date - Date to get relative time for
 * @returns Relative time string
 */
export function getRelativeTime(date: Date): string {
  const now = new Date();
  const diffMs = date.getTime() - now.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffHours / 24);

  if (diffDays > 0) {
    return diffDays === 1 ? 'tomorrow' : `in ${diffDays} days`;
  } else if (diffHours > 0) {
    return diffHours === 1 ? 'in 1 hour' : `in ${diffHours} hours`;
  } else {
    const diffMinutes = Math.floor(diffMs / (1000 * 60));
    return diffMinutes <= 1 ? 'in less than a minute' : `in ${diffMinutes} minutes`;
  }
} 