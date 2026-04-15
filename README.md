# Full-Stack Auth Notes Website

This project is a complete website with:

- Real user authentication (`signup`, `login`, `logout`, `current user`)
- Proper backend system using Express.js APIs
- Database integration with SQLite (users + notes stored persistently)
- Deployment-ready configuration (Docker + Render blueprint)

## Tech Stack

- Frontend: HTML, CSS, Vanilla JavaScript
- Backend: Node.js, Express
- Auth: JWT (stored in secure `httpOnly` cookie) + `bcryptjs`
- Database: SQLite with Sequelize ORM

## Features

- Register new users with hashed passwords
- Login with credential validation
- Auth session handling via JWT cookie
- Protected dashboard page
- Create and list user-specific notes from database
- Logout and session cleanup

## Local Setup

1. Clone repository
2. Install dependencies:

```bash
npm install
```

3. Create environment file:

```bash
copy .env.example .env
```

4. Update `JWT_SECRET` in `.env` with a strong random value
5. Run app:

```bash
npm run dev
```

App will run on `http://localhost:5000` by default.

## API Endpoints

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `GET /api/notes`
- `POST /api/notes`

## Deployment (Render)

This repo includes:

- `Dockerfile` for container deployment
- `render.yaml` for one-click Render service creation with persistent disk at `/app/data`

### Steps

1. Push this repo to GitHub
2. In Render: **New +** -> **Blueprint**
3. Connect GitHub repo and deploy
4. Render auto-generates `JWT_SECRET` from `render.yaml`
5. After deploy, copy the generated public URL (this is your deployed website link)

Deploy shortcut:

`https://render.com/deploy?repo=https://github.com/anshmishra07/assignment-auth-notes`

## Submission Checklist

- GitHub Repository Link
- Live Deployed Website Link
