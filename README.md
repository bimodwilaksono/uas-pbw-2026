# UAS Pemrograman Berbasis Web 2026 📝

A full-stack TypeScript To-Do List Application built with Bun, Hono, Vite, Vanilla TypeScript, Franken UI (Tailwind CSS v4 + UIkit), and PostgreSQL with Drizzle ORM.

---

## Technical Stack

- **Runtime & Package Manager**: [Bun](https://bun.sh)
- **Monorepo Build Tool**: [Turbo](https://turbo.build)
- **Backend API**: [Hono](https://hono.dev)
- **Database ORM**: [Drizzle ORM](https://orm.drizzle.team) with PostgreSQL
- **Frontend Build Tool**: [Vite](https://vite.dev)
- **Frontend UI Framework**: Vanilla TypeScript + [Franken UI](https://franken-ui.dev) (Tailwind v4 & UIkit icons)
- **Shared Package**: Shared TS interfaces (like `ApiResponse`) synchronized between frontend and backend

---

## Project Structure

```text
.
├── client/               # Vanilla TS Frontend (Router, Pages: Login, Signup, Todo list)
├── server/               # Hono API Backend (Auth, Todo routes, Drizzle schema & migrations)
├── shared/               # Shared TypeScript types & definitions
├── Dockerfile            # Production single-origin Docker config
├── package.json          # Root workspace configuration
└── turbo.json            # Turborepo task runner
```

---

## Local Development

### 1. Installation
Install dependencies across all workspaces:
```bash
bun install
```

### 2. Environment Setup
Create a `.env` file in the root workspace (see `.env.example`):
```ini
DATABASE_URL="postgresql://user:password@localhost:5432/db"
JWT_SECRET="your_jwt_secret"
```

### 3. Database Push
Push your schema to the PostgreSQL database:
```bash
bun run --cwd server db:push
```

### 4. Running Development Servers
Start both client and server development mode concurrently:
```bash
bun run dev
```
* The Vite dev server runs on `http://localhost:5173`.
* The Hono API server runs on `http://localhost:3000`.
* Vite config is set up to automatically proxy `/auth` and `/todos` requests to the Hono port to prevent CORS issues.

---

## Deployment (Single-Origin / Dokploy VPS)

This project is configured for **Single-Origin Deployment**, meaning the Vite frontend is built and served directly by the Hono Bun process from the same port.

### Build & Run
To compile and bundle everything into a single process:
```bash
# Build the client, copy static assets to the server directory, and build the server
bun run build:single

# Start the unified Hono server
bun run start:single
```

### Docker / VPS Deploy
A root-level `Dockerfile` is prepared for deployment on systems like **Dokploy**, **Coolify**, or standard Docker hosts:
1. Provision a **PostgreSQL** database.
2. Create a new application pointing to your repository.
3. Select **Dockerfile** as the build mechanism.
4. Set variables: `DATABASE_URL`, `JWT_SECRET`, `PORT=3000`, and `NODE_ENV=production`.
5. Run migrations in the container terminal: `bun run --cwd server db:push`.
