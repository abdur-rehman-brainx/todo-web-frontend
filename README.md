# Todo-X — Production Todo Web App

A modern, premium SaaS-style todo application built with React, TypeScript, and Tailwind CSS.

## Tech Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4
- React Router DOM
- React Hook Form + Zod
- Redux Toolkit + Redux Persist
- Axios (API-ready)
- Lucide React Icons
- React Hot Toast

## Features

### Authentication
- Login, Signup, Email Verification
- Forgot Password, Reset Password, Reset Success
- Form validation with inline errors
- Password visibility toggle
- Social login UI (Google, Facebook, Apple)
- Protected routes with session persistence

### Dashboard
- Sidebar navigation with mobile drawer
- Todo statistics cards
- Create, edit, delete todos
- Mark complete, search, filter by status/priority
- Priority badges and due date labels
- Empty state UI

## Getting Started

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `VITE_API_BASE_URL` | Backend API base URL (default: `http://localhost:3000/api`) |
| `VITE_APP_NAME` | Application name (default: `Todo-X`) |

## Project Structure

```
src/
├── api/           # Axios instance with interceptors
├── assets/        # Images and static files
├── components/    # Reusable UI components
├── constants/     # Routes, priorities, filters
├── hooks/         # Custom React hooks
├── layouts/       # Auth and Dashboard layouts
├── pages/         # Route pages
├── routes/        # Router configuration
├── schemas/       # Zod validation schemas
├── services/      # API service layer (mock + API-ready)
├── store/         # Redux Toolkit slices
├── types/         # TypeScript interfaces
└── utils/         # Helper functions
```

## Demo Credentials

Any valid email and password (6+ characters) will work with the mock auth service.
