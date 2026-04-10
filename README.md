# Task Manager

A simple full-stack Task Manager built with **React** (frontend) and **Node.js + Express** (backend).

---

## Quick Start

### Prerequisites

- Node.js 18+ and npm

### 1 — Backend

```bash
cd backend
npm install
npm start
# API is available at http://localhost:3001
```

### 2 — Frontend

```bash
cd frontend
npm install
npm start
# App opens at http://localhost:3000
```

The frontend proxies `/tasks` requests to `http://localhost:3001`, so both must run simultaneously.

---

## Docker (optional)

```bash
docker-compose up --build
# Frontend → http://localhost:3000
# Backend  → http://localhost:3001
```

---

## API Reference

| Method | Endpoint       | Description              |
|--------|----------------|--------------------------|
| GET    | /tasks         | List all tasks           |
| GET    | /tasks?filter=completed | Filter by status |
| POST   | /tasks         | Create a task            |
| PATCH  | /tasks/:id     | Update title or status   |
| DELETE | /tasks/:id     | Delete a task            |

### Request / Response

**POST /tasks**
```json
// Body
{ "title": "Buy groceries" }

// 201 Response
{ "data": { "id": "...", "title": "Buy groceries", "completed": false, "createdAt": "..." } }
```

**PATCH /tasks/:id**
```json
// Body (one or both fields)
{ "completed": true, "title": "Updated title" }
```

---

## Features

- Create, view, complete, edit, and delete tasks
- Filter by All / Incomplete / Completed (bonus)
- Inline title editing via Edit button or double-click (bonus)
- Loading and error states on all async operations
- Clear validation error messages from the API

---

## Assumptions & Trade-offs

- **In-memory storage**: Tasks reset on server restart. The assignment explicitly allows this; adding file persistence or a SQLite database would be the next step.
- **No auth**: Single-user, no authentication layer — appropriate scope for a 1-2 hour exercise.
- **CRA for frontend**: `create-react-app` keeps the tooling familiar and avoids configuration overhead. Vite would be faster in a real project.
- **Optimistic-ish updates**: The UI applies state changes only after the API responds successfully, favouring correctness over perceived speed.
- **CSS only, no component library**: Keeps the bundle small and demonstrates hand-rolled styles without abstractions.
