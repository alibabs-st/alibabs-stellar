# Design Document: Global Freelance Platform

## Overview

This document describes the technical design for evolving Alibabs from a local skilled-trades marketplace into a global freelance platform. The core approach is **additive**: new models and enums are introduced, existing ones are extended with backward-compatible fields, and all new flows are layered over the existing Express/Prisma/Next.js stack without altering stable APIs.

The platform will support two distinct worker modes:
- **Tradesperson** — physical/in-person services, curator-managed (unchanged)
- **Freelancer** — remote/online services, self-registered, globally discoverable

Payments for all contract work flow through Stellar/Soroban escrow, matching the existing tip/escrow model but extended to Milestone-level granularity.

---

## Architecture

```mermaid
graph TD
    subgraph Frontend [Next.js 15 App Router]
        A[Worker Browse + Search] --> B[Worker Profile]
        C[Freelancer Self-Register] --> D[Profile Form]
        E[Job Post] --> F[Job Detail + Proposals]
        G[Contract View] --> H[Milestone Panel]
        I[Earnings Dashboard]
        J[Service Package Page]
    end

    subgraph API [Express 4 API]
        K[/api/workers] --> L[WorkerService]
        M[/api/contracts] --> N[ContractService]
        O[/api/milestones] --> P[MilestoneService]
        Q[/api/service-packages] --> R[ServicePackageService]
        S[/api/skills] --> T[SkillService]
        U[/api/prices] --> V[XlmPriceFeed]
        W[/api/jobs] --> X[JobService extended]
    end

    subgraph Data [PostgreSQL via Prisma]
        L --> DB1[(Worker + Skills)]
        N --> DB2[(Contract + Milestone)]
        R --> DB3[(ServicePackage)]
        V --> CACHE[(Redis cache 5 min TTL)]
    end

    subgraph Chain [Stellar / Soroban]
        P --> SC[Soroban Escrow Contract]
        SC --> WalletClient | WalletWorker
    end

    Frontend --> API
    API --> Data
    API --> Chain
```

The architecture keeps the existing repository/service/controller/route layering. New domain areas (contracts, milestones, service packages, skills) each get their own service and route file, following the pattern of `dispute.service.ts`, `insurance.service.ts`, etc.

---

## Components and Interfaces

### New API Services

| Service | Responsibility |
|---|---|
| `ContractService` | Create contracts on application acceptance, track status |
| `MilestoneService` | Create/update milestones, trigger escrow release |
| `ServicePackageService` | CRUD for freelancer gig packages |
| `SkillService` | Skill lookup/create (case-insensitive), attach to worker |
| `XlmPriceFeedService` | Fetch + cache XLM/USD rate (Redis, 5-min TTL) |
| `EarningsService` | Aggregate milestone payouts for the earnings dashboard |

### Extended Existing Services

| Service | Extension |
|---|---|
| `WorkerService` | New `workMode`, `timezone`, `spokenLanguages`, `hourlyRate` filters; self-registration path |
| `JobService` | New `pricingType`, `budgetMin`, `budgetMax`, `workMode` fields; optional location for remote |
| `DisputeService` | Link disputes to `Milestone` instead of (or in addition to) `Worker` |
| `NotificationService / push.service` | New event types for contract lifecycle |

### New API Routes

```
POST   /api/workers/register-freelancer        # self-registration (req 3)
GET    /api/skills                             # search/list skills
POST   /api/skills                             # create skill (admin/curator)

GET    /api/workers/:id/service-packages       # public listing
POST   /api/service-packages                   # freelancer creates package
PATCH  /api/service-packages/:id               # update
DELETE /api/service-packages/:id               # deactivate
POST   /api/service-packages/:id/purchase      # client purchases

GET    /api/jobs/:jobId/contracts              # job's contract
POST   /api/jobs/:jobId/applications/:appId/accept  # accept → create contract

GET    /api/contracts/:id                      # contract detail
PATCH  /api/contracts/:id                      # update (admin)

POST   /api/contracts/:id/milestones           # add milestone
PATCH  /api/milestones/:id/complete            # worker marks complete
PATCH  /api/milestones/:id/approve             # client approves → escrow release
PATCH  /api/milestones/:id/dispute             # open dispute on milestone

GET    /api/workers/me/earnings                # earnings dashboard (req