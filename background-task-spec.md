# 📄 Technical Specification: Background Task Scheduler & Executor (v1)

**Author:** [Your Name]  
**Date:** 2025-07-19  
**Version:** 1.0  
**Target Platform:** Node.js (TypeScript)

---

## 🧭 Purpose

Implement a system that allows students to schedule and run AI-driven background tasks (e.g., “write a paper about postmodern feminism”) at natural-language-specified times, and manage these tasks within a queue with progress reporting, retries, and result delivery.

---

## 🚀 Scope (MVP)

- Parse natural language input like `"Monday at 9am"` into a precise schedule
- Schedule AI tasks (e.g., essay generation, citation formatting)
- Use a Redis-backed job queue (BullMQ) to manage tasks
- Allow chaining subtasks (e.g., generate → email → shutdown)
- Notify user on completion
- Persist and expose task metadata (status, logs, results)

---

## 🧱 Architecture Overview

```
[Frontend] → [Express API] → [Task Scheduler (BullMQ + chrono-node)] → [Worker] → [LLM / Email / System Tools]
                                                           ↑
                                                     [Redis + DB]
```

---

## ⚙️ Modules

### 1. Task Scheduler

- **Inputs**: Natural language time + task intent  
- **Libs**: `chrono-node`, `BullMQ`  
- **Responsibilities**:
  - Parse natural time → `Date`
  - Calculate delay from `Date.now()`
  - Add job to BullMQ with `delay`

```ts
const parsed = chrono.parseDate("Monday at 9am");
const delay = parsed.getTime() - Date.now();
queue.add('write-paper', { topic: "Feminism" }, { delay });
```

---

### 2. Job Queue (BullMQ)

- **Queue**: `task-queue`
- **Connection**: Redis
- **Job Types**:
  - `write-paper`
  - `email-result`
  - `shutdown`

Each job should include:

```ts
{
  id: string,
  userId: string,
  taskType: 'write-paper' | 'email' | 'shutdown',
  params: any,
  status: 'queued' | 'running' | 'done' | 'failed',
  result?: string
}
```

---

### 3. Worker Processor

- Runs jobs from BullMQ
- Executes AI logic (via OpenAI, Claude, etc.)
- Sends progress events to Redis or DB
- Handles retries and logs failures

```ts
const worker = new Worker('task-queue', async (job) => {
  switch (job.name) {
    case 'write-paper':
      const paper = await callLLM(job.data.topic);
      await queue.add('email-result', { ... }, { delay: 0 });
      return paper;
  }
});
```

---

### 4. Notification System

- Use **SendGrid** or **Resend** for email
- Use a common `email-result` job
- Send user final results or failure notices

---

### 5. Express API

Endpoints:
- `POST /tasks`: schedule a task
- `GET /tasks/:id`: get status
- `GET /tasks`: list user tasks
- `POST /webhooks/email-status`: (optional) handle bounces/errors

---

### 6. Persistence

- Redis (for BullMQ)
- PostgreSQL or MongoDB for task history
  - Track: `task_id`, `user_id`, `status`, `created_at`, `run_at`, `result`

---

## 🧪 Testing Plan

- Unit test `timeParser()` with a variety of inputs
- Test job queueing logic with mocked Redis
- Use test LLM endpoints or mock generation calls
- Run end-to-end with `write → email → log`

---

## 🧯 Error Handling

- Fallback if time parsing fails → prompt for clarification
- LLM failures → retry with exponential backoff (max 3)
- Email failures → retry once, then notify devs
- Log all steps in task metadata

---

## 🌱 Future Enhancements

- Agent planner (multi-step reasoning)
- User-controlled task editing/cancellation
- Web UI for task management
- Real-time updates via WebSocket or Server-Sent Events
- Plugin architecture for tools (search, citation, code, etc.)

---

## 📌 Dependencies

```json
{
  "bullmq": "^4.0.0",
  "chrono-node": "^2.3.2",
  "express": "^4.18.2",
  "openai": "^4.0.0",
  "redis": "^4.6.7",
  "sendgrid": "^7.7.0"
}
```

---

## ⏳ Timeline

| Week | Milestone                          |
|------|------------------------------------|
| 1    | Setup Redis, BullMQ, Express API   |
| 2    | Task scheduling w/ chrono-node     |
| 3    | LLM worker + email system          |
| 4    | Task status & error handling       |
| 5    | Polish & test MVP                  |
