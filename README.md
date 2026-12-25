# Chatty: Realtime Chat App (MERN + Socket.io)

A full-stack one-to-one chat application with realtime messaging, online status, image sharing and 35 UI themes.

## Features

- Sign up / log in with **JWT stored in an httpOnly cookie** (passwords hashed with bcrypt)
- **Realtime messages** and **online/offline status** with Socket.io
- Send text and images (images stored on Cloudinary)
- Profile photo upload
- Protected routes on both backend (middleware) and frontend (React Router)
- 35 themes (DaisyUI), saved in localStorage
- Loading skeletons and toast notifications

## Tech Stack

| Layer | Tools |
|---|---|
| Frontend | React 19, Vite, React Router, Zustand, Axios, Tailwind CSS v4, DaisyUI v5, Socket.io-client |
| Backend | Node.js, Express 5, MongoDB, Mongoose, Socket.io, JWT, bcryptjs, Cloudinary |

## Project Structure

```
backend/
  src/
    controllers/   auth + message logic
    middleware/    protectRoute (JWT check)
    models/        User, Message
    routes/        /api/auth, /api/messages
    lib/           db, socket, cloudinary, utils
frontend/
  src/
    pages/         Home, Login, SignUp, Profile, Settings
    components/    Sidebar, ChatContainer, ChatHeader, MessageInput, ...
    store/         Zustand stores (auth, chat, theme)
    lib/           axios instance, helpers
```

## API

| Method | Route | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/signup` | | Create account |
| POST | `/api/auth/login` | | Log in |
| POST | `/api/auth/logout` | | Log out |
| GET | `/api/auth/check` | ✅ | Current user |
| PUT | `/api/auth/update-profile` | ✅ | Update profile photo |
| GET | `/api/messages/users` | ✅ | Users for sidebar |
| GET | `/api/messages/:id` | ✅ | Conversation with a user |
| POST | `/api/messages/send/:id` | ✅ | Send a message (text and/or image) |

## Run Locally

**Requirements:** Node.js 20+, MongoDB (local or Atlas), a free Cloudinary account.

```bash
# 1. Backend
cd backend
npm install
cp .env.example .env      # then fill in your values
npm run dev               # http://localhost:5001

# 2. Frontend (new terminal)
cd frontend
npm install
npm run dev               # http://localhost:5173
```

## Author

Shresth Tyagi
