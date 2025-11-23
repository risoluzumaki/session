# SimpleCase — Session ID Implementation

![Bun](https://img.shields.io/badge/Bun-000000?style=for-the-badge) ![Hono](https://img.shields.io/badge/Hono-0b5fff?style=for-the-badge&logo=javascript&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?style=for-the-badge&logo=typescript&logoColor=white) ![MySQL](https://img.shields.io/badge/MySQL-00758f?style=for-the-badge&logo=mysql&logoColor=white) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-336791?style=for-the-badge&logo=postgresql&logoColor=white) ![Docker](https://img.shields.io/badge/Docker-2496ed?style=for-the-badge&logo=docker&logoColor=white) ![Go](https://img.shields.io/badge/Go-00ADD8?style=for-the-badge&logo=go&logoColor=white) ![Fiber](https://img.shields.io/badge/Fiber-0b9f6b?style=for-the-badge&logo=go&logoColor=white) ![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black) ![Vue](https://img.shields.io/badge/Vue-4FC08D?style=for-the-badge&logo=vue.js&logoColor=white)

This repository is dedicated to exploring and implementing session ID patterns across different tech stacks.
The primary implementation is in `server/bun-hono`. An implementation for `server/go-fiber` is planned — **coming soon**.

Purpose and scope:
- Demonstrate creating, storing, and validating a `session_id` (HTTP-only cookie).
- Explain trade-offs between an in-memory session store and a distributed store (e.g. Redis).
- Provide instructions to run the project in three modes: local (no containers), Docker (single container), and Docker Compose (multi-service).

Primary implementation files
- `server/bun-hono/src/lib/session.store.ts` — simple in-memory session store (create/get/delete).
- `server/bun-hono/src/middleware/auth.middleware.ts` — middleware that checks the `session_id` cookie.

Session implementation summary

- Short flow:
  - Register: `POST /api/v1/auth/register`
  - Login: `POST /api/v1/auth/login` — on success, server creates a `session_id` and sends it back as an HTTP-only cookie.
  - Protected endpoints (e.g. `GET /api/v1/users/profile`) read and validate the `session_id` cookie.
- Important note: the current store is in-memory — sessions are lost when the server restarts. For production, use Redis or another distributed store.

How to run

All commands assume you run them from the repository root (`session`) using a Bash shell on Windows (e.g. Git Bash or WSL).

1) Local (no containers)

- Bun + Hono (existing implementation)

```bash
cd server/bun-hono
bun install
bun run dev
```

The server runs by default on `http://localhost:3000` (see `server/bun-hono/src/index.ts`).

- Go + Fiber (coming soon)

```bash
# Once implemented, an example to run from `server/go-fiber`:
cd server/go-fiber
go run .
```

2) Docker (single container, non-compose)

- Bun + Hono — build an image and run a container:

```bash
# from repository root
docker build -f server/bun-hono/docker/Dockerfile -t simplecase-bun-hono server/bun-hono

# run the container (exposes port 3000 by default)
docker run --rm -p 3000:3000 --name simplecase-bun-hono simplecase-bun-hono
```

If the app requires environment variables (DB credentials, etc.), pass them via `-e KEY=VALUE` or `--env-file ./path/to/.env`.

3) Docker Compose

- Use Compose to run the app with supporting services (e.g. MySQL) or to simplify multi-service setups. A Compose file exists at `server/bun-hono/docker/docker-compose.yml`.

```bash
cd server/bun-hono/docker
docker compose up --build
# or, if your system uses the standalone `docker-compose` command:
docker-compose up --build
```

Compose will build images and run services as configured. Inspect `server/bun-hono/docker/docker-compose.yml` for service names, port mappings, and environment variables.

Notes & recommendations

- Default Bun/Hono port: `3000`.
- In-memory sessions are fine for experimentation and local development only.
- For production: use `secure` cookies (HTTPS), set `SameSite` appropriately, and use a distributed session store (Redis) to keep sessions consistent across instances.
- If you want, I can add an example `.env.example` and environment variable guidance for Docker.

OpenAPI

The English OpenAPI spec is available at `docs/open-api.en.yml`.

License

MIT