# Alibabs

[![Built on Stellar](https://img.shields.io/badge/Built%20on-Stellar-black?style=flat&logo=stellar&logoColor=white)](https://stellar.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Code of Conduct](https://img.shields.io/badge/Contributor%20Covenant-2.1-4baaaa.svg)](CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/Security-Policy-red.svg)](SECURITY.md)

> A decentralised global marketplace for skilled workers and freelancers, built on the Stellar blockchain.

Alibabs connects clients with verified tradespeople (plumbers, electricians, carpenters, welders) and global remote freelancers (developers, designers, writers, marketers) — all in one platform. Worker listings are anchored on-chain via Stellar Soroban smart contracts. Payments are held in trustless escrow and released milestone by milestone. No middlemen. No platform fees.

---

## What makes it different

- **0% platform fee** — payments go directly from client to worker via Stellar
- **On-chain worker registry** — listings are tamper-proof on the Stellar ledger
- **Soroban smart contract escrow** — funds locked and released by contract, not by us
- **Community-curated trades** — trusted curators verify tradespeople
- **Self-registered freelancers** — remote workers onboard directly
- **Milestone payments** — Soroban contracts hold funds until work is approved
- **Multi-wallet support** — Freighter, Lobstr, xBull, Rabet
- **Multi-language** — full i18n with next-intl
- **Mobile apps coming soon** — iOS and Android in development

---

## Stellar integration

Alibabs is built natively on Stellar — not wrapped on top of it.

| Feature | Implementation |
|---|---|
| Payments | XLM and USDC sent directly to worker Stellar wallets |
| Escrow | Soroban smart contracts lock funds until milestone approval |
| Worker registry | On-chain records — portable, permanent, worker-owned |
| Settlement | ~3-5 seconds on Stellar mainnet |
| Fees | Near-zero — only Stellar network base fee applies |
| Wallets | Freighter, Lobstr, xBull, Rabet |

This project is eligible for and actively pursuing the [Stellar Community Fund (SCF)](https://communityfund.stellar.org) Build Award.

---

## Monorepo structure

```
alibabs-stellar/
├── packages/
│   ├── api/          Express + Prisma REST API
│   └── app/          Next.js 15 frontend (App Router)
└── deploy/           Kubernetes, Helm, Terraform, monitoring
```

---

## Tech stack

| Layer      | Technology                                                      |
|------------|-----------------------------------------------------------------|
| Frontend   | Next.js 15 (App Router) · TypeScript · Tailwind CSS             |
| API        | Express 4 · TypeScript · Node.js ≥ 20                          |
| Database   | PostgreSQL via Prisma 7                                         |
| Auth       | JWT · Argon2 · Google OAuth · GitHub OAuth · Email OTP          |
| Blockchain | Stellar · Soroban smart contracts                               |
| Wallets    | Freighter · Lobstr · xBull · Rabet                              |
| Email      | Resend                                                          |
| Realtime   | Web Push (VAPID)                                                |
| Logging    | Pino                                                            |
| Testing    | Vitest · Supertest                                              |
| Deploy     | Kubernetes · Helm · Terraform · ArgoCD                          |
| Monitoring | Prometheus · Grafana · OpenTelemetry · Jaeger                   |

---

## Getting started

### Prerequisites

- Node.js ≥ 20
- pnpm (`npm install -g pnpm`)
- PostgreSQL running locally

### 1. Install dependencies

```bash
cd alibabs-stellar
pnpm install
```

### 2. Configure the API

```bash
cp packages/api/.env.example packages/api/.env
```

Minimum required variables:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/alibabs"
JWT_SECRET="your-random-secret"
APP_URL="http://localhost:3001"
RESEND_API_KEY="your-resend-key"
NEXT_PUBLIC_APP_URL="http://localhost:3001"
```

### 3. Run migrations and seed

```bash
pnpm --filter api exec prisma migrate dev
pnpm --filter api run seed
```

### 4. Start the API (port 3000)

```bash
pnpm --filter api dev
```

### 5. Start the frontend (port 3001)

```bash
pnpm --filter app dev
```

Open **http://localhost:3001**

---

## Frontend pages

| Route                         | Description                              |
|-------------------------------|------------------------------------------|
| `/`                           | Landing page — search, trust bar, CTA    |
| `/workers`                    | Browse all workers with filters          |
| `/workers/:id`                | Worker profile — ratings, portfolio, tip |
| `/freelance`                  | Global freelance marketplace             |
| `/freelance/register`         | Self-register as a freelancer            |
| `/jobs`                       | Browse job postings                      |
| `/jobs/new`                   | Post a job (hourly or fixed price)       |
| `/jobs/:id`                   | Job detail — apply, message, milestones  |
| `/contracts/:id`              | Active contract with milestone tracking  |
| `/dashboard`                  | Curator dashboard — manage listings      |
| `/dashboard/freelance`        | Freelancer earnings + contracts          |
| `/dashboard/settings`         | Account settings + notifications         |
| `/dashboard/bookmarks`        | Saved workers                            |
| `/auth/register`              | Sign up                                  |
| `/auth/login`                 | Sign in                                  |
| `/auth/verify`                | Email OTP verification                   |
| `/onboarding`                 | Post-signup role selection               |
| `/about`                      | About Alibabs + mission                  |
| `/terms`                      | Terms of Service                         |
| `/privacy`                    | Privacy Policy                           |

---

## API reference

Base URL: `http://localhost:3000/api`

Authenticated endpoints require:
```
Authorization: Bearer <jwt>
```

### Auth

| Method   | Path                     | Description                    |
|----------|--------------------------|--------------------------------|
| `POST`   | `/auth/register`         | Create account, sends OTP      |
| `POST`   | `/auth/login`            | Login, returns JWT             |
| `POST`   | `/auth/verify-otp`       | Verify OTP, activate account   |
| `POST`   | `/auth/forgot-password`  | Send password reset email      |
| `PUT`    | `/auth/reset-password`   | Reset password with token      |
| `GET`    | `/auth/me`               | Current user                   |
| `GET`    | `/auth/google`           | Google OAuth flow              |
| `GET`    | `/auth/github`           | GitHub OAuth flow              |
| `DELETE` | `/auth/logout`           | Revoke refresh tokens          |

### Workers

| Method   | Path                        | Description                     |
|----------|-----------------------------|---------------------------------|
| `GET`    | `/workers`                  | List/search workers (paginated) |
| `GET`    | `/workers/:id`              | Worker profile                  |
| `POST`   | `/workers`                  | Create listing (curator)        |
| `PUT`    | `/workers/:id`              | Update listing (curator)        |
| `DELETE` | `/workers/:id`              | Delete listing (curator)        |
| `PATCH`  | `/workers/:id/toggle`       | Toggle active status            |
| `POST`   | `/workers/register-freelancer` | Self-register (user role)    |

### Jobs & Contracts

| Method   | Path                                      | Description               |
|----------|-------------------------------------------|---------------------------|
| `GET`    | `/jobs`                                   | List job postings         |
| `POST`   | `/jobs`                                   | Create job posting        |
| `GET`    | `/jobs/:id`                               | Job detail                |
| `POST`   | `/jobs/:id/applications`                  | Apply to job              |
| `PATCH`  | `/jobs/:jobId/applications/:appId/accept` | Accept → create contract  |
| `GET`    | `/contracts/:id`                          | Contract detail           |
| `PATCH`  | `/milestones/:id/complete`               | Worker marks complete     |
| `PATCH`  | `/milestones/:id/approve`                | Client approves + release |

For the full API reference see [`packages/api/DOCUMENTATION.json`](./packages/api/DOCUMENTATION.json).

---

## User roles

| Role      | Permissions                                                        |
|-----------|--------------------------------------------------------------------|
| `user`    | Browse, bookmark, review, contact, post jobs, hire freelancers     |
| `curator` | All user permissions + create and manage tradesperson listings     |
| `admin`   | Full access — moderation, user management, dispute resolution      |

---

## Environment variables

### API (`packages/api/.env`)

| Variable               | Required | Description                         |
|------------------------|----------|-------------------------------------|
| `DATABASE_URL`         | ✅       | PostgreSQL connection string        |
| `JWT_SECRET`           | ✅       | JWT signing secret                  |
| `APP_URL`              | ✅       | Frontend base URL                   |
| `RESEND_API_KEY`       | ✅       | Resend API key for emails           |
| `PORT`                 |          | API port (default: `3000`)          |
| `ALLOWED_ORIGINS`      |          | CORS origins                        |
| `GOOGLE_CLIENT_ID`     |          | Google OAuth client ID              |
| `GOOGLE_CLIENT_SECRET` |          | Google OAuth client secret          |
| `GITHUB_CLIENT_ID`     |          | GitHub OAuth client ID              |
| `GITHUB_CLIENT_SECRET` |          | GitHub OAuth client secret          |
| `REDIS_URL`            |          | Redis URL (default: localhost:6379) |
| `VAPID_PUBLIC_KEY`     |          | Web push VAPID public key           |
| `VAPID_PRIVATE_KEY`    |          | Web push VAPID private key          |
| `DEV_EMAIL_OVERRIDE`   |          | Redirect all emails in dev          |

### Frontend (`packages/app/.env.local`)

| Variable                      | Description                        |
|-------------------------------|------------------------------------|
| `NEXT_PUBLIC_API_URL`         | API base URL (default: port 3000)  |
| `NEXT_PUBLIC_APP_URL`         | Frontend base URL (for OG/sitemap) |
| `NEXT_PUBLIC_STELLAR_NETWORK` | `testnet` or `PUBLIC`              |

---

## Wallet support

Click "Connect Wallet" in the navbar to choose:

| Wallet    | Install                              |
|-----------|--------------------------------------|
| Freighter | https://www.freighter.app            |
| Lobstr    | https://lobstr.co                    |
| xBull     | https://xbull.app                    |
| Rabet     | https://rabet.io                     |

---

## Mobile apps

iOS and Android apps are currently in development. Web app is live and fully functional. Follow the repo for updates.

---

## Deployment

Infrastructure configs live in [`deploy/`](./deploy/):

| Directory              | Contents                                     |
|------------------------|----------------------------------------------|
| `deploy/k8s/`          | Kubernetes manifests, blue-green, HPA        |
| `deploy/helm/`         | Helm chart for the full stack                |
| `deploy/terraform/`    | CDN, autoscaling, cost alerts                |
| `deploy/argocd/`       | GitOps application definitions               |
| `deploy/prometheus/`   | Alerting rules, business metrics             |
| `deploy/grafana/`      | Dashboard JSONs                              |
| `deploy/scripts/`      | Deploy, rollback, backup, secret rotation    |

---

## Contributing

Pull requests welcome. For major changes open an issue first. This project is open source and community-driven.

---

## Code of Conduct

This project follows the [Contributor Covenant](https://www.contributor-covenant.org) Code of Conduct. By participating you agree to uphold a welcoming and respectful environment.

In short:
- Be respectful and inclusive
- No harassment, discrimination, or personal attacks
- Constructive feedback only
- Report violations to the maintainers

See [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) for the full text.

---

## Security

We take security seriously. If you discover a vulnerability:

- **Do not** open a public GitHub issue
- Email the maintainers directly or use GitHub's private vulnerability reporting
- Include steps to reproduce, impact, and any suggested fixes
- We aim to respond within 48 hours and patch critical issues within 7 days

See [SECURITY.md](./SECURITY.md) for the full disclosure policy.

---

## License

MIT — see [LICENSE](./LICENSE) for full text.
