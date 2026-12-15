# Task Manager

[![CI](https://github.com/daviffc/TaskManager/actions/workflows/ci.yml/badge.svg)](https://github.com/daviffc/TaskManager/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

A Kanban-style task manager built as a learning project with Next.js (App Router), Prisma and PostgreSQL.

## Features

- Kanban board with drag-and-drop between columns (@dnd-kit)
- Email/password sign-up and login, plus Google sign-in (NextAuth.js v5)
- Upcoming Google Calendar events next to the board; OAuth tokens are stored encrypted (AES-256-GCM)
- Per-task colors, light and dark theme
- Input validation with Zod and simple in-memory rate limiting on registration and calendar routes

## Stack

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Prisma 7 · PostgreSQL · NextAuth.js v5

## Running locally

Requires Node.js 22 and a PostgreSQL database.

```bash
npm install
# create .env with the variables below
npx prisma migrate dev
npm run dev            # http://localhost:3000
```

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string |
| `AUTH_SECRET` | NextAuth session secret (`npx auth secret`) |
| `ENCRYPTION_KEY` | 64 hex chars (32 bytes) used to encrypt OAuth tokens: `openssl rand -hex 32` |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google OAuth app, needed for Google sign-in and Calendar |

## Quality checks

CI runs `npm run lint` and `npm run build` on every push. There are no automated tests yet.

## Known limitations

- Rate limiting is in memory, so it resets on restart and is not shared across instances.
- Calendar integration is read-only.

## License

[MIT](LICENSE)
