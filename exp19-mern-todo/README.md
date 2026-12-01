# Experiment 19: MERN Stack To-Do App with CRUD Operations and User Authentication

## Aim
To develop a full-stack task management application using MongoDB, Express.js, React, and Node.js, with user registration, login, JWT-protected routes, and CRUD operations scoped to each user.

## Project structure
```
exp19-mern-todo/
├── server/
│   ├── config/db.js            # mongoose.connect(MONGO_URI)
│   ├── middleware/auth.js      # verifies "Authorization: Bearer <token>"
│   ├── models/User.js
│   ├── models/Task.js
│   ├── routes/authRoutes.js    # /register, /login (bcrypt + JWT)
│   ├── routes/taskRoutes.js    # user-scoped CRUD
│   ├── server.js
│   ├── .env.example            # copy to .env (not committed)
│   └── .gitignore
└── client/
    └── src/
        ├── App.jsx             # auth screens + task manager
        ├── App.css
        └── main.jsx
```

## Setup and run

**1. Start MongoDB.** Use a local MongoDB service, or put your Atlas connection string in `.env`.

**2. Start the API server** (terminal 1):
```bash
cd server
cp .env.example .env      # then edit .env and set a long random JWT_SECRET
npm install
npm run dev               # prints "MongoDB connected" and "Server running on 5000"
```

**3. Start the React client** (terminal 2):
```bash
cd client
npm install
npm run dev               # http://localhost:5173 (CORS on the server allows this origin)
```

## API endpoint reference

| Method | Endpoint | Access | Purpose |
|--------|----------|--------|---------|
| POST | `/api/auth/register` | Public | Create a user account and return a JWT |
| POST | `/api/auth/login` | Public | Verify credentials and return a JWT |
| GET | `/api/tasks` | JWT required | List the current user's tasks |
| POST | `/api/tasks` | JWT required | Create a task for the current user |
| PUT | `/api/tasks/:id` | JWT required | Update a task the user owns |
| DELETE | `/api/tasks/:id` | JWT required | Delete a task the user owns |
| GET | `/api/health` | Public | Health check |

## API testing (Postman / Thunder Client)
1. `POST /api/auth/register` with `name`, `email`, `password` (8+ characters) returns **201** with a token.
2. `POST /api/auth/login` with correct credentials returns **200** with a token. Wrong credentials return **401**.
3. `GET /api/tasks` without an `Authorization` header returns **401**.
4. `POST /api/tasks` with `Authorization: Bearer <token>` returns **201** with the task document.
5. `GET /api/tasks` lists only the logged-in user's tasks.
6. `PUT /api/tasks/:id` updates `title` or `completed`.
7. `DELETE /api/tasks/:id` returns `{ "message": "Task deleted" }`.
8. Register a second user. That user gets **404** when trying to read, update or delete the first user's task, even with its ID.

## Security notes
- `.env` (with `MONGO_URI` and `JWT_SECRET`) is git-ignored. Only `.env.example` is committed.
- Passwords are hashed with bcryptjs (cost 12) and are never returned in responses.
- Every task query filters by both the task `_id` and `req.userId`, so users cannot access each other's tasks.
- The `localStorage` token is used for teaching purposes. A production app should use HttpOnly cookies with CSRF protection, plus rate limiting, Helmet and HTTPS.

## Notes
- In the manual, `models/User.js` and `models/Task.js` are shown together, and `require("mongoose")` appears only once. Because they are separate files here, `Task.js` has its own `const mongoose = require("mongoose");`.
- `server/.env` is provided as `server/.env.example` so that no secret is pushed to GitHub.
- On a task update, current Mongoose (v9) logs a deprecation warning for `{ new: true }`. The code still works. The newer equivalent is `{ returnDocument: "after" }`.
