import React, { useState } from 'react';
import { TaskType } from '../../types';

interface TaskFormProps {
  onSubmit: (taskData: {
    taskType: string;
    params: any;
    scheduledFor: string;
  }) => Promise<{ success: boolean; error?: string }>;
}

const TaskForm: React.FC<TaskFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    taskType: 'write-paper' as TaskType,
    topic: '',
    length: '1000 words',
    style: 'academic',
    email: '',
    scheduledFor: '',
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  /**
   * Handle form input changes
   */
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  /**
   * Handle form submission
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.topic.trim() || !formData.scheduledFor.trim()) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const result = await onSubmit({
        taskType: formData.taskType,
        params: {
          topic: formData.topic,
          length: formData.length,
          style: formData.style,
          email: formData.email,
        },
        scheduledFor: formData.scheduledFor,
      });

      if (result.success) {
        setSuccess(true);
        // Reset form
        setFormData({
          taskType: 'write-paper',
          topic: '',
          length: '1000 words',
          style: 'academic',
          email: '',
          scheduledFor: '',
        });
        
        // Clear success message after 3 seconds
        setTimeout(() => setSuccess(false), 3000);
      } else {
        setError(result.error || 'Failed to create task');
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Task Type */}
      <div>
        <label htmlFor="taskType" className="block text-sm font-medium text-gray-700 mb-1">
          Task Type
        </label>
        <select
          id="taskType"
          name="taskType"
          value={formData.taskType}
          onChange={handleInputChange}
          className="input"
        >
          <option value="write-paper">Write Paper</option>
          <option value="research">Research Topic</option>
          <option value="summarize">Summarize Text</option>
        </select>
      </div>

      {/* Topic */}
      <div>
        <label htmlFor="topic" className="block text-sm font-medium text-gray-700 mb-1">
          Topic *
        </label>
        <textarea
          id="topic"
          name="topic"
          value={formData.topic}
          onChange={handleInputChange}
          placeholder="e.g., Postmodern feminism in literature"
          className="input min-h-[80px] resize-none"
          required
        />
      </div>

      {/* Length */}
      <div>
        <label htmlFor="length" className="block text-sm font-medium text-gray-700 mb-1">
          Length
        </label>
        <select
          id="length"
          name="length"
          value={formData.length}
          onChange={handleInputChange}
          className="input"
        >
          <option value="500 words">500 words</option>
          <option value="1000 words">1000 words</option>
          <option value="1500 words">1500 words</option>
          <option value="2000 words">2000 words</option>
          <option value="3000 words">3000 words</option>
        </select>
      </div>

      {/* Style */}
      <div>
        <label htmlFor="style" className="block text-sm font-medium text-gray-700 mb-1">
          Style
        </label>
        <select
          id="style"
          name="style"
          value={formData.style}
          onChange={handleInputChange}
          className="input"
        >
          <option value="academic">Academic</option>
          <option value="casual">Casual</option>
          <option value="professional">Professional</option>
          <option value="creative">Creative</option>
        </select>
      </div>

      {/* Email (optional) */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
          Email (optional)
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          placeholder="your@email.com"
          className="input"
        />
        <p className="text-xs text-gray-500 mt-1">
          Receive results via email when complete
        </p>
      </div>

      {/* Scheduled Time */}
      <div>
        <label htmlFor="scheduledFor" className="block text-sm font-medium text-gray-700 mb-1">
          When to run *
        </label>
        <input
          type="text"
          id="scheduledFor"
          name="scheduledFor"
          value={formData.scheduledFor}
          onChange={handleInputChange}
          placeholder="e.g., Monday at 9am, tomorrow at 3pm"
          className="input"
          required
        />
        <p className="text-xs text-gray-500 mt-1">
          Use natural language like "Monday at 9am" or "tomorrow at 3pm"
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-800">{error}</p>
        </div>
      )}

      {/* Success Message */}
      {success && (
        <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-sm text-green-800">
            Task scheduled successfully! 🎉
          </p>
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Scheduling...' : 'Schedule Task'}
      </button>
    </form>
  );
};

export default TaskForm; 