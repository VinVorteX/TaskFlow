# TodoRocket

A full-stack todo app I built to learn modern web development. Uses React on the frontend and Node.js + MongoDB on the backend.

## What's inside

**Backend:**
- Express API with TypeScript
- MongoDB for data storage
- JWT auth (signup, login, password reset via email)
- Zod for validating requests
- All errors get logged to the database

**Frontend:**
- React 18 + Vite
- TailwindCSS + Radix UI components
- Zustand for state management
- React Query for API calls
- React Hook Form for forms
- Dark mode support

## Getting started

You'll need Node.js 18+ and a MongoDB Atlas account.

### Backend setup

```bash
cd src
npm install
cp .env.example .env
```

Edit `.env` and add your MongoDB connection string. For email features, you'll need a Gmail app password (see `EMAIL_SETUP.md`).

### Frontend setup

```bash
npm install
```

### Running locally

Open two terminals:

```bash
# Terminal 1 - Backend
cd src
npm run dev

# Terminal 2 - Frontend
npm run dev
```

Backend runs on port 5000, frontend on 5173.
```

## API endpoints

**Auth:**
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/auth/forgot-password`
- `POST /api/auth/reset-password`
- `DELETE /api/auth/account` (requires auth)

**Todos:**
- `GET /api/todos`
- `POST /api/todos`
- `PATCH /api/todos/:id`
- `DELETE /api/todos/:id`
- `PATCH /api/todos/:id/toggle`

All todo routes require authentication.

## Features

- Create, edit, delete todos
- Mark todos as complete
- User authentication with JWT
- Password reset via email (Gmail SMTP)
- Profile page with account deletion
- Responsive design
- Dark/light theme
- Interactive background animations on auth pages

## Notes

- Passwords are hashed with bcrypt (12 rounds)
- JWT tokens expire after 7 days
- Password reset tokens expire after 1 hour
- Email setup requires Gmail app password (not your regular password)

## Building for production

```bash
# Backend
cd src
npm run build
npm start

# Frontend
npm run build
npm run preview
```

The frontend build outputs to `dist/` which you can deploy to any static host.
