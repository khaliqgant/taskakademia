# TaskAkademia 🚀

AI-driven background task scheduler for students. Schedule AI tasks like essay writing, research, and summarization using natural language time specifications.

## ✨ Features

- **Natural Language Scheduling**: Use phrases like "Monday at 9am" or "tomorrow at 3pm"
- **AI Task Types**: Write papers, research topics, summarize text
- **Real-time Progress**: Track task status and progress
- **Email Notifications**: Receive results via email when tasks complete
- **Modern UI**: Beautiful React interface with Tailwind CSS
- **Task Management**: View, delete, and monitor all your scheduled tasks

## 🏗️ Architecture

```
[React Frontend] → [Express API] → [Task Scheduler] → [AI Workers]
                              ↓
                        [In-Memory Storage]
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Redis (optional for MVP - using in-memory storage)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd taskakademia
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` with your configuration:
   ```env
   PORT=5000
   NODE_ENV=development
   REDIS_URL=redis://localhost:6379
   OPENAI_API_KEY=your_openai_api_key_here
   SENDGRID_API_KEY=your_sendgrid_api_key_here
   FROM_EMAIL=noreply@taskakademia.com
   ```

4. **Start the development servers**
   ```bash
   npm run dev
   ```

   This will start:
   - Frontend: http://localhost:3000
       - Backend: http://localhost:5001

## 📖 Usage

### Scheduling a Task

1. Open the web interface at http://localhost:3000
2. Fill out the task form:
   - **Task Type**: Choose from Write Paper, Research, or Summarize
   - **Topic**: Describe what you want the AI to work on
   - **Length**: Select the desired output length
   - **Style**: Choose the writing style (academic, casual, etc.)
   - **Email**: Optional - receive results via email
   - **When to run**: Use natural language like "Monday at 9am"

3. Click "Schedule Task" to create the task

### Managing Tasks

- View all your tasks in the main dashboard
- See real-time status updates (queued, running, completed, failed)
- Delete tasks you no longer need
- View detailed logs and results
- Monitor progress with visual progress bars

## 🛠️ Development

### Project Structure

```
taskakademia/
├── src/
│   ├── client/           # React frontend
│   │   ├── components/   # React components
│   │   ├── App.tsx       # Main app component
│   │   └── main.tsx      # React entry point
│   ├── server/           # Node.js backend
│   │   ├── config/       # Configuration
│   │   ├── routes/       # API routes
│   │   ├── services/     # Business logic
│   │   ├── utils/        # Utilities
│   │   └── index.ts      # Server entry point
│   └── types/            # TypeScript type definitions
├── package.json
├── tailwind.config.js
└── README.md
```

### Available Scripts

```bash
# Development
npm run dev              # Start both frontend and backend
npm run dev:client       # Start only frontend
npm run dev:server       # Start only backend

# Building
npm run build            # Build both frontend and backend
npm run build:client     # Build only frontend
npm run build:server     # Build only backend

# Production
npm start                # Start production server

# Code Quality
npm run lint             # Run ESLint
npm run type-check       # Run TypeScript type checking
```

### API Endpoints

- `POST /api/tasks` - Create a new task
- `GET /api/tasks` - List all tasks for a user
- `GET /api/tasks/:id` - Get a specific task
- `DELETE /api/tasks/:id` - Delete a task
- `GET /api/tasks/stats` - Get task statistics
- `GET /health` - Health check

### Example API Usage

```bash
# Create a task
curl -X POST http://localhost:5001/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "taskType": "write-paper",
    "params": {
      "topic": "Postmodern feminism in literature",
      "length": "1000 words",
      "style": "academic"
    },
    "scheduledFor": "Monday at 9am",
    "userId": "demo-user-123"
  }'

# Get user tasks
curl "http://localhost:5001/api/tasks?userId=demo-user-123"
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment | `development` |
| `REDIS_URL` | Redis connection URL | `redis://localhost:6379` |
| `OPENAI_API_KEY` | OpenAI API key | - |
| `SENDGRID_API_KEY` | SendGrid API key | - |
| `FROM_EMAIL` | From email address | - |

### Task Types

- **write-paper**: Generate academic papers or essays
- **research**: Research and compile information on a topic
- **summarize**: Summarize provided text or content

## 🚧 Current Status (MVP)

This is the **Minimum Viable Product** with the following features:

✅ **Completed:**
- Natural language time parsing
- Task scheduling and management
- React frontend with Tailwind CSS
- Express API with TypeScript
- In-memory task storage
- Task status tracking
- Basic error handling

🔄 **In Progress:**
- AI task execution (mock implementation)
- Email notifications
- Progress reporting

📋 **Planned:**
- Redis integration for persistence
- BullMQ job queue
- Real AI integration (OpenAI, Claude)
- SendGrid email notifications
- User authentication
- WebSocket real-time updates
- Task editing and cancellation

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/your-repo/issues) page
2. Create a new issue with detailed information
3. Include steps to reproduce the problem

---

**Built with ❤️ for students who need AI assistance** 

# Fuure Features
- Student profile that takes in student age, education level, age, ethnicity. This will be fed to AI for better context
- Also have an area where past works can be uploaded per project and in general
to catch tone
