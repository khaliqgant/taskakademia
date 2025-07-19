#!/usr/bin/env node

/**
 * Demo script to test TaskAkademia API functionality
 */

const API_BASE = 'http://localhost:5001';

async function testAPI() {
  console.log('🚀 Testing TaskAkademia API...\n');

  try {
    // Test health endpoint
    console.log('1. Testing health endpoint...');
    const healthResponse = await fetch(`${API_BASE}/health`);
    const healthData = await healthResponse.json();
    console.log('✅ Health check:', healthData);
    console.log('');

    // Test creating a task
    console.log('2. Creating a test task...');
    const createResponse = await fetch(`${API_BASE}/api/tasks`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        taskType: 'write-paper',
        params: {
          topic: 'The impact of artificial intelligence on modern education',
          length: '1500 words',
          style: 'academic',
          email: 'student@example.com'
        },
        scheduledFor: 'tomorrow at 2pm',
        userId: 'demo-user-123'
      })
    });
    
    const createData = await createResponse.json();
    if (createData.success) {
      console.log('✅ Task created successfully!');
      console.log('   Task ID:', createData.task.id);
      console.log('   Scheduled for:', new Date(createData.task.scheduledFor).toLocaleString());
      console.log('');
    } else {
      console.log('❌ Failed to create task:', createData.error);
      return;
    }

    // Test getting user tasks
    console.log('3. Fetching user tasks...');
    const tasksResponse = await fetch(`${API_BASE}/api/tasks?userId=demo-user-123`);
    const tasksData = await tasksResponse.json();
    
    if (tasksData.success) {
      console.log(`✅ Found ${tasksData.tasks.length} task(s)`);
      tasksData.tasks.forEach((task, index) => {
        console.log(`   ${index + 1}. ${task.params.topic} (${task.status})`);
      });
      console.log('');
    } else {
      console.log('❌ Failed to fetch tasks:', tasksData.error);
      return;
    }

    // Test getting task statistics
    console.log('4. Getting task statistics...');
    const statsResponse = await fetch(`${API_BASE}/api/tasks/stats?userId=demo-user-123`);
    const statsData = await statsResponse.json();
    
    if (statsData.success) {
      console.log('✅ Task statistics:');
      console.log('   Total:', statsData.stats.total);
      console.log('   Queued:', statsData.stats.queued);
      console.log('   Running:', statsData.stats.running);
      console.log('   Completed:', statsData.stats.completed);
      console.log('   Failed:', statsData.stats.failed);
      console.log('');
    } else {
      console.log('❌ Failed to get stats:', statsData.error);
    }

    console.log('🎉 All tests completed successfully!');
    console.log('\n📝 Next steps:');
    console.log('   1. Open http://localhost:3000 in your browser');
    console.log('   2. Try scheduling more tasks with different parameters');
    console.log('   3. Test natural language time parsing (e.g., "Monday at 9am", "next week")');
    console.log('   4. Explore the task management interface');

  } catch (error) {
    console.error('❌ Error during testing:', error.message);
    console.log('\n💡 Make sure the server is running on port 5001:');
    console.log('   npm run dev:server');
  }
}

// Run the demo
testAPI(); 