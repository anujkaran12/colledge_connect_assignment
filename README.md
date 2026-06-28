# Task Tracker MERN App

A simple task tracker built for the MERN assignment. It supports creating,
viewing, updating, deleting, filtering, and sorting tasks.

## Tech Stack

- Frontend: React, Vite, TypeScript, Tailwind CSS
- Backend: Node.js, Express, TypeScript
- Database: MongoDB with Mongoose

## Features

- Create, view, update, and delete tasks
- Task status and priority fields
- Due date support
- Form validation on frontend and backend
- REST API endpoints
- MongoDB persistence
- Responsive UI
- Dynamic updates without page refresh
- Search, filters, sorting, pagination, and toast notifications
- Environment-based backend/frontend URLs

## Backend Setup

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
PORT=5000
MONGO_URL=your_mongo_connection_string
FRONTEND_URL=http://localhost:5173
```

Run the backend:

```bash
npm run dev
```

## Frontend Setup

```bash
cd frontend
npm install
```

Create `frontend/.env`:

```env
VITE_BACKEND_URL=http://localhost:5000
```

Run the frontend:

```bash
npm run dev
```

## API Routes

```txt
GET    /api/tasks
POST   /api/tasks
GET    /api/tasks/:id
PUT    /api/tasks/:id
DELETE /api/tasks/:id
```

`GET /api/tasks` supports optional query parameters:

```txt
search=task title
status=all | pending | in_progress | completed
priority=all | low | medium | high
sort=new | old
page=1
limit=10
```

## Production Build

```bash
cd backend
npm run build
npm start

cd ../frontend
npm run build
```
