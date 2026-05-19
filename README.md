# Syncup Coaching Feed

Monorepo assessment app: Express API + MongoDB + Redis + Socket.IO, Next.js frontend.

## Stack

- **apps/api** — Node.js, Express, TypeScript, Mongoose, Redis, Socket.IO
- **apps/web** — Next.js, TypeScript, Socket.IO client
- **packages/shared** — Shared types and socket event names

## Prerequisites

- Node.js 20+
- Docker (for MongoDB + Redis) or local installs

## Quick start

```bash
# 1. Start databases
docker compose up -d

# 2. Install dependencies
npm install

# 3. Env files
copy apps\api\.env.example apps\api\.env
copy apps\web\.env.example apps\web\.env.local

# 4. Build shared package
npm run build -w @syncup/shared

# 5. Run API + web
npm run dev
```

- **Home:** http://localhost:3000
- **Admin:** http://localhost:3000/admin
- **API:** http://localhost:3001

## API

| Method | Path    | Description                          |
|--------|---------|--------------------------------------|
| GET    | /feed   | List feed (Redis-cached)             |
| POST   | /feed   | Create post + Socket.IO broadcast    |
| GET    | /health | Health check                         |

### POST /feed body

```json
{ "message": "Stay consistent!", "author": "Coach Sam" }
```

## Assessment checklist

- [x] Express GET/POST `/feed`
- [x] MongoDB persistence
- [x] Redis cache on GET + invalidate on POST
- [x] Socket.IO realtime on Home
- [x] Next.js Home + Admin pages
- [x] Reconnect resync + duplicate event prevention
- [x] Loading and error states
