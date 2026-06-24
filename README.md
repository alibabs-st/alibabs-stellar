# Alibabs

A decentralised skilled-worker marketplace built on the Stellar network. Workers are listed on-chain by community curators — no middlemen, no gatekeepers. Payments flow directly between clients and tradespeople via Stellar smart contracts.

> Plumbers, electricians, carpenters, welders, and more — verified by the community, powered by Stellar.

---

## What it is

Alibabs connects people who need skilled tradespeople with vetted workers in their area. Instead of a centralised agency taking a cut, listings live on the Stellar blockchain. Community curators vouch for workers, users browse and hire directly, and payments settle on-chain.

**Key ideas:**
- Workers are registered on-chain via Stellar Soroban contracts
- Curators (trusted community members) manage worker listings
- Users pay workers directly — no platform fee skimming payments
- Email OTP verification keeps accounts secure
- Full-text search, categories, ratings, reviews, and bookmarks

---

## Monorepo structure

```
/
├── packages/
│   └── api/          — Express + Prisma REST API (Node.js)
├── alibabs/          — Next.js 15 frontend (App Router)
└── deploy/           — Kubernetes, Helm, Terraform, monitoring configs
```

---

## Tech stack

| Layer       | Technology                                      |
|-------------|-------------------------------------------------|
| Frontend    | Next.js 15 (App Router) · TypeScript · Tailwind |
| API         | Express 4 · TypeScript · Node.js ≥ 20           |
| Database    | PostgreSQL via Prisma 7                         |
| Auth        | JWT · Argon2 · Google OAuth 2.0 · Email OTP     |
| Blockchain  | Stellar · Soroban smart contracts               |
| Email       | Resend                                          |
| Logging     | Pino                                            |
| Testing     | Vitest · Supertest                              |
| Deploy      | Kubernetes · Helm · Terraform · ArgoCD          |
| Monitoring  | Prometheus · Grafana · OpenTelemetry · Jaeger   |

---

## Getting started

### Prerequisites

- Node.js ≥ 20
- pnpm
- PostgreSQL running locally

### 1. Install dependencies

```bash
pnpm install
```

### 2. Configure the API

```bash
cp packages/api/.env.example packages/api/.env
```

Fill in at minimum:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/alibabs"
JWT_SECRET="your-random-secret"
APP_URL="http://localhost:3001"
RESEND_API_KEY="your-resend-key"
```

### 3. Run migrations and seed

```bash
cd packages/api
npx prisma migrate dev
npm run seed
```

### 4. Start the API (port 3000)

```bash
cd packages/api
npm run dev
```

### 5. Start the frontend (port 3001)

```bash
cd alibabs
npm run dev
```

Open [http://localhost:3001](http://localhost:3001).

---

## Frontend pages

| Route                  | Description                        |
|------------------------|------------------------------------|
| `/`                    | Landing page with worker search    |
| `/workers`             | Browse all workers with filters    |
| `/workers/:id`         | Worker profile                     |
| `/auth/register`       | Create account                     |
| `/auth/login`          | Sign in                            |
| `/auth/verify`         | Email OTP verification             |
| `/onboarding`          | Post-signup onboarding flow        |
| `/dashboard/explorer`  | User dashboard                     |
| `/dashboard/worker`    | Curator dashboard                  |

---

## API

Base URL: `http://localhost:3000/api`

Authenticated endpoints require:
```
Authorization: Bearer <jwt>
```

### Auth endpoints

| Method   | Path                        | Description                        |
|----------|-----------------------------|------------------------------------|
| `POST`   | `/auth/register`            | Create account, sends OTP          |
| `POST`   | `/auth/login`               | Login, returns JWT + refresh token |
| `POST`   | `/auth/send-otp`            | Send 6-digit OTP to email          |
| `POST`   | `/auth/verify-otp`          | Verify OTP, activate account       |
| `POST`   | `/auth/refresh`             | Rotate refresh token               |
| `DELETE` | `/auth/logout`              | Revoke all refresh tokens          |
| `GET`    | `/auth/me`                  | Get current user                   |
| `POST`   | `/auth/forgot-password`     | Request password reset email       |
| `PUT`    | `/auth/reset-password`      | Reset password with token          |
| `GET`    | `/auth/google`              | Start Google OAuth flow            |

### Worker endpoints

| Method   | Path                        | Description                        |
|----------|-----------------------------|------------------------------------|
| `GET`    | `/workers`                  | List workers (paginated, filtered) |
| `GET`    | `/workers/:id`              | Get worker profile                 |
| `POST`   | `/workers`                  | Create listing (curator only)      |
| `PUT`    | `/workers/:id`              | Update listing (curator only)      |
| `DELETE` | `/workers/:id`              | Delete listing (curator only)      |
| `PATCH`  | `/workers/:id/toggle`       | Toggle active status               |

See [`packages/api/DOCUMENTATION.json`](./packages/api/DOCUMENTATION.json) for the full API reference.

---

## User roles

| Role      | Can do                                                  |
|-----------|---------------------------------------------------------|
| `user`    | Browse workers, bookmark, review, contact, post jobs    |
| `curator` | All of the above + create and manage worker listings    |
| `admin`   | Full access including moderation and user management    |

---

## Deployment

Infrastructure configs live in [`deploy/`](./deploy/):

- **Kubernetes** — `deploy/k8s/` (blue-green deployments, HPA, cert-manager)
- **Helm** — `deploy/helm/bluecollar/`
- **Terraform** — `deploy/terraform/` (CDN, autoscaling, cost alerts)
- **ArgoCD** — `deploy/argocd/` (GitOps)
- **Monitoring** — Prometheus, Grafana dashboards, alerting, Jaeger tracing

---

## Environment variables (API)

| Variable               | Required | Description                          |
|------------------------|----------|--------------------------------------|
| `DATABASE_URL`         | ✅       | PostgreSQL connection string         |
| `JWT_SECRET`           | ✅       | JWT signing secret                   |
| `APP_URL`              | ✅       | Frontend base URL                    |
| `RESEND_API_KEY`       | ✅       | Resend API key for emails            |
| `PORT`                 |          | API port (default: `3000`)           |
| `ALLOWED_ORIGINS`      |          | CORS origins (default: `APP_URL`)    |
| `GOOGLE_CLIENT_ID`     |          | Google OAuth client ID               |
| `GOOGLE_CLIENT_SECRET` |          | Google OAuth client secret           |
| `REDIS_URL`            |          | Redis URL (default: localhost:6379)  |
| `DEV_EMAIL_OVERRIDE`   |          | Redirect all emails here in dev      |
| `VAPID_PUBLIC_KEY`     |          | Web push VAPID public key            |
| `VAPID_PRIVATE_KEY`    |          | Web push VAPID private key           |

---

## License

MIT
