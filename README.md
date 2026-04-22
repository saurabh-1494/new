# Personal Expense Management System

A deploy-ready MERN stack application where users can register, log in, add expenses, and view their own expense history securely.

## Features

- User registration and login with hashed passwords
- JWT-based authentication
- Protected expense creation and listing APIs
- Personal dashboard with expense list
- Category filtering
- Total expense summary

## Project Structure

- `backend` - Express, MongoDB, JWT APIs
- `frontend` - React app built with Vite

## Environment Variables

Create `backend/.env` using `backend/.env.example`.

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/expense-manager
JWT_SECRET=replace_with_a_secure_secret
CLIENT_URL=http://localhost:5173
```

Optional frontend env:

```env
VITE_API_URL=http://localhost:5000/api
```

## Run Locally

```bash
npm install
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

## Build For Production

```bash
npm install
npm run build
npm start
```

In production, the Express server serves the built frontend from `frontend/dist`.

## Deployment Notes

- Set the root deploy command to:
  - Install: `npm install`
  - Build: `npm run build`
  - Start: `npm start`
- Add backend environment variables on your hosting platform.
- Use MongoDB Atlas for cloud deployment.
