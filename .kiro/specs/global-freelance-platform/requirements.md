# Requirements Document

## Introduction

This feature evolves Alibabs from a local skilled-trades marketplace into a global freelance platform — think Upwork built on Stellar. The platform will support both physical/in-person tradespeople (existing) and remote/online freelancers (new), enabling clients anywhere in the world to find, hire, and pay workers in any category. Payments continue to flow through Stellar/Soroban smart contract escrow. The existing community curator model, worker profiles, ratings, job posting, messaging, and multi-language support are all preserved and extended.

---

## Glossary

- **Platform**: The Alibabs application (Next.js frontend + Express API).
- **Client**: A registered user who posts jobs and hires freelancers or tradespeople.
- **Freelancer**: A worker offering remote/online services (e.g. developer, designer, writer, marketer).
- **Tradesperson**: A worker offering physical/in-person skilled-trade services (e.g. plumber, electrician, carpenter). Existing model.
- **Worker**: Collective term for both Freelancer and Tradesperson profiles on the Platform.
- **WorkMode**: An enum indicating whether a Worker's services are `remote`, `in_person`, or `both`.
- **Contract**: A formal engagement between a Client and a Worker, created when a JobApplication is accepted, governing deliverables, rate, timeline, and escrow.
- **Milestone**: A discrete, payable unit of work within a Contract with its own deliverable description, due date, and escrow amount.
- **Escrow**: XLM held in a Stellar/Soroban smart contract that releases to the Worker upon milestone approval or returns to the Client upon dispute resolution.
- **Proposal**: A JobApplication enriched with a cover letter, rate, estimated timeline, and optional milestone breakdown — used for remote freelance jobs.
- **Hourly_Rate**: A per-hour fee (in USD or XLM) declared on a Worker profile or in a Proposal.
- **Fixed_Price**: A lump-sum fee agreed upon for the entirety of a Contract or a single Milestone.
- **Service_Package**: A pre-defined, purchasable offering created by a Freelancer with a fixed scope, price, and delivery time (analogous to a Fiverr gig).
- **Skill**: A tagged competency attached to a Worker profile (e.g. "React", "Copywriting", "Plumbing").
- **Remote_Category**: A top-level Category with `workMode = remote` (e.g. Software Development, Design, Writing, Marketing, Data, Video, Translation).
- **Trades_Category**: A top-level Category with `workMode = in_person` (e.g. Plumbing, Electrical, Carpentry). Existing model.
- **Curator**: A trusted community member who manages Worker listings. Role unchanged.
- **Dispute**: An unresolved disagreement between Client and Worker over deliverables or payment.
- **Arbitration**: The process by which an Admin (or future DAO vote) resolves a Dispute.
- **Portfolio**: A collection of past work samples (images, links, descriptions) on a Worker profile.
- **SearchVector**: PostgreSQL tsvector used for full-text search. Existing model.
- **XLM**: Stellar Lumens — the native currency used for on-chain escrow payments.
- **Stellar_Contract**: A Soroban smart contract deployed on Stellar that holds Escrow funds.

---

## Requirements

### Requirement 1: Remote Work Categories

**User Story:** As a Client, I want to browse and post jobs in remote/online categories (e.g. Software Development, Design, Writing, Marketing), so that I can hire talent from anywhere in the world without being limited to local tradespeople.

#### Acceptance Criteria

1. THE Platform SHALL support a `workMode` attribute on Category records with values `remote`, `in_person`, and `both`.
2. THE Platform SHALL seed at least the following Remote_Categories: Software Development, Design & Creative, Writing & Content, Digital Marketing, Data & Analytics, Video & Animation, Translation & Localization.
3. WHEN a Client browses categories, THE Platform SHALL display Remote_Categories and Trades_Categories in clearly labelled sections.
4. WHEN a Client filters workers by `workMode = remote`, THE Platform SHALL return only Workers whose category has `workMode = remote` or `both`.
5. WHEN a Client filters workers by `workMode = in_person`, THE Platform SHALL return only Workers whose category has `workMode = in_person` or `both`.

---

### Requirement 2: Worker Work-Mode and Global Location

**User Story:** As a Freelancer, I want to set my profile as remote-capable and specify my timezone and spoken languages, so that Clients anywhere can find me and know when I am available.

#### Acceptance Criteria

1. THE Platform SHALL add a `workMode` field (`remote`, `in_person`, `both`) to Worker profiles.
2. THE Platform SHALL add an optional `timezone` field (IANA timezone string, e.g. `"America/Sao_Paulo"`) to Worker profiles.
3. THE Platform SHALL add an optional `spokenLanguages` field (array of BCP-47 language tags, e.g. `["en","fr","pt"]`) to Worker profiles.
4. WHEN a Worker sets `workMode = remote` or `both`, THE Platform SHALL make the Worker's Location optional rather than required.
5. WHEN a Client searches for Workers, THE Platform SHALL allow filtering by `timezone` offset range (e.g. UTC-5 to UTC+5).
6. WHEN a Client searches for Workers, THE Platform SHALL allow filtering by `spokenLanguages`.

---

### Requirement 3: Freelancer Self-Registration

**User Story:** As a Freelancer, I want to create and manage my own profile directly (without requiring a curator), so that I can list my remote services and start receiving proposals immediately.

#### Acceptance Criteria

1. WHEN a User with role `user` submits a valid Freelancer profile form, THE Platform SHALL create a Worker record linked to that User without requiring Curator approval.
2. THE Platform SHALL set self-registered Freelancer profiles to `isVerified = false` and `workMode = remote` by default until verification is completed.
3. WHEN a Curator or Admin approves a Freelancer's VerificationRequest, THE Platform SHALL set the Worker's `isVerified = true`.
4. THE Platform SHALL continue to require Curator creation for Tradesperson profiles (`workMode = in_person`), preserving the existing community model.
5. IF a User attempts to create more than one active Worker profile, THEN THE Platform SHALL reject the request with a descriptive error.

---

### Requirement 4: Skills Tagging

**User Story:** As a Freelancer, I want to tag my profile with specific skills, so that Clients can find me through precise skill-based searches.

#### Acceptance Criteria

1. THE Platform SHALL maintain a normalised Skill entity with a unique name and optional category association.
2. THE Platform SHALL support a many-to-many relationship between Workers and Skills.
3. WHEN a Freelancer adds a Skill to their profile, THE Platform SHALL accept either an existing Skill name or create a new Skill if the name does not already exist (case-insensitive).
4. WHEN a Client searches workers by skill, THE Platform SHALL return Workers that have an exact or partial match on the Skill name, ordered by match relevance.
5. THE Platform SHALL include Skill names in the Worker's SearchVector so full-text search covers skills.
6. THE Platform SHALL enforce a maximum of 20 Skills per Worker profile.

---

### Requirement 5: Service Packages (Gig-Style Offerings)

**User Story:** As a Freelancer, I want to publish fixed-scope Service Packages with a defined price and delivery time, so that Clients can purchase my services directly without going through a full job-posting flow.

#### Acceptance Criteria

1. THE Platform SHALL allow a Freelancer to create up to 3 Service_Packages per Worker profile.
2. EACH Service_Package SHALL include: title (max 80 chars), description (max 1 000 chars), price (Fixed_Price in XLM), delivery time in days (1–90), and a list of up to 5 deliverables.
3. WHEN a Client purchases a Service_Package, THE Platform SHALL create a Contract with a single Milestone equal to the package scope and escrow the package price in XLM.
4. WHEN a Freelancer deactivates a Service_Package, THE Platform SHALL hide the package from search results while preserving existing active Contracts tied to it.
5. IF a Client attempts to purchase a Service_Package from a Worker with `isVerified = false`, THEN THE Platform SHALL warn the Client but SHALL still allow the purchase to proceed.

---

### Requirement 6: Milestone-Based Contracts

**User Story:** As a Client, I want to structure work into milestones with individual escrow amounts, so that I can release payment incrementally as deliverables are completed and reduce financial risk.

#### Acceptance Criteria

1. WHEN a JobApplication is accepted, THE Platform SHALL create a Contract linking the Client, the Worker, and the Job.
2. THE Platform SHALL allow a Contract to contain one or more Milestones, each with a title, description, due date, and escrow amount in XLM.
3. WHEN a Contract is created, THE Platform SHALL escrow the total XLM value of all Milestones into a Stellar_Contract.
4. WHEN a Worker marks a Milestone as complete, THE Platform SHALL notify the Client and set the Milestone status to `pending_review`.
5. WHEN a Client approves a Milestone, THE Platform SHALL release the Milestone's escrow amount to the Worker's Stellar wallet.
6. IF a Milestone due date passes without the Worker marking it complete, THEN THE Platform SHALL notify both the Client and the Worker that the Milestone is overdue.
7. WHEN all Milestones in a Contract are approved, THE Platform SHALL mark the Contract as `completed`.

---

### Requirement 7: Dispute and Arbitration Flow

**User Story:** As a Client or Worker, I want to raise a dispute on an active Milestone, so that I can recover funds or seek fair resolution when there is a disagreement over deliverables.

#### Acceptance Criteria

1. WHEN a Client or Worker raises a Dispute on a Milestone, THE Platform SHALL freeze the Milestone's escrow and set the Dispute status to `open`.
2. WHILE a Dispute is `open`, THE Platform SHALL prevent the Client from cancelling the Contract unilaterally.
3. WHEN an Admin resolves a Dispute, THE Platform SHALL release the disputed escrow amount to the party designated in the resolution and set the Dispute status to `resolved`.
4. WHEN a Dispute is `resolved`, THE Platform SHALL notify both the Client and the Worker with the resolution decision and the escrow action taken.
5. THE Platform SHALL allow both parties to submit evidence (text and file URL) when opening or responding to a Dispute.

---

### Requirement 8: Hourly and Fixed-Price Job Posting

**User Story:** As a Client, I want to post jobs with either an hourly budget or a fixed price, so that I can match the engagement type to the nature of the work.

#### Acceptance Criteria

1. THE Platform SHALL add a `pricingType` field to the Job model with values `hourly`, `fixed`, and `not_specified`.
2. WHEN `pricingType = hourly`, THE Platform SHALL require a `budgetMin` and `budgetMax` per-hour rate (in USD or XLM) on the Job.
3. WHEN `pricingType = fixed`, THE Platform SHALL require a total `budget` on the Job, consistent with the existing `budget` field.
4. THE Platform SHALL allow Workers to submit a Proposal with a `proposedRate` that matches the Job's `pricingType` (hourly rate or fixed price).
5. WHEN a Client posts a remote job, THE Platform SHALL make the Location field optional on the Job.

---

### Requirement 9: Global Search and Discovery

**User Story:** As a Client, I want to search and filter Freelancers and jobs globally by skill, category, work mode, hourly rate, timezone, and rating, so that I can quickly find the best match for my project.

#### Acceptance Criteria

1. THE Platform SHALL extend the worker search endpoint to accept filters: `workMode`, `skills` (array), `minRate`, `maxRate`, `timezone` (offset range), `spokenLanguages` (array), `minRating`, and `country`.
2. THE Platform SHALL return search results ordered by relevance score, combining full-text rank, rating, and recency.
3. WHEN a Client searches with no location provided and `workMode` is unspecified, THE Platform SHALL include both remote and in-person Workers in results.
4. THE Platform SHALL support pagination on all search endpoints with a maximum page size of 50 results.
5. THE Platform SHALL record each search query in SearchAnalytics with the active filters used.
6. WHEN a Client applies a `minRating` filter, THE Platform SHALL return only Workers whose `avgRating` (from WorkerAnalytics) is greater than or equal to the specified value.

---

### Requirement 10: Freelancer Portfolio with Links

**User Story:** As a Freelancer, I want to add portfolio items that include external URLs (GitHub, Behance, live demos), so that Clients can assess my past work without requiring image uploads.

#### Acceptance Criteria

1. THE Platform SHALL extend the PortfolioItem model to include an optional `externalUrl` field (valid URL, max 2 048 chars).
2. THE Platform SHALL allow a PortfolioItem to have either an `imageUrl`, an `externalUrl`, or both — but SHALL reject a PortfolioItem that has neither.
3. WHEN a Client views a Worker profile, THE Platform SHALL display portfolio items with clickable external links where `externalUrl` is present.
4. THE Platform SHALL enforce a maximum of 20 PortfolioItems per Worker profile.

---

### Requirement 11: Earnings Dashboard for Workers

**User Story:** As a Freelancer, I want a dashboard showing my earnings, active contracts, pending milestones, and payout history, so that I can manage my business on the platform.

#### Acceptance Criteria

1. THE Platform SHALL provide a Worker earnings summary including: total XLM earned (all time), earnings in the current calendar month, count of active Contracts, and count of pending Milestones.
2. WHEN a Worker views the earnings dashboard, THE Platform SHALL display a chronological list of completed Milestone payouts with date, amount in XLM, and Contract title.
3. THE Platform SHALL aggregate earnings data from Contract Milestones with status `approved`.
4. WHEN the Worker's Stellar wallet address is not set, THE Platform SHALL prompt the Worker to connect a wallet before displaying payout history.

---

### Requirement 12: Notification System Extensions

**User Story:** As a Client or Freelancer, I want to receive real-time notifications for key contract lifecycle events, so that I can respond quickly and keep projects moving.

#### Acceptance Criteria

1. WHEN a Proposal is received on a Job, THE Platform SHALL send a push notification and email to the Client.
2. WHEN a Client accepts or rejects a Proposal, THE Platform SHALL send a push notification and email to the Worker.
3. WHEN a Milestone is marked complete by a Worker, THE Platform SHALL send a push notification and email to the Client.
4. WHEN a Client approves or disputes a Milestone, THE Platform SHALL send a push notification and email to the Worker.
5. WHEN a Dispute is resolved by an Admin, THE Platform SHALL send a push notification and email to both the Client and the Worker.
6. THE Platform SHALL respect the user's NotificationPreferences for each notification category.

---

### Requirement 13: Multi-Currency Display

**User Story:** As a Client or Freelancer, I want to see prices displayed in both XLM and a familiar fiat currency (USD, EUR, BRL, etc.), so that I can understand the value of payments without manually converting.

#### Acceptance Criteria

1. THE Platform SHALL fetch the current XLM/USD exchange rate from a public price feed at most once every 5 minutes and cache the result.
2. WHEN displaying any XLM amount in the UI, THE Platform SHALL show the approximate fiat equivalent in the user's preferred currency alongside it.
3. THE Platform SHALL support at least the following fiat currencies for display: USD, EUR, GBP, BRL, CAD, AUD.
4. IF the exchange rate fetch fails, THEN THE Platform SHALL display the XLM amount only and indicate that the fiat equivalent is unavailable.
5. THE Platform SHALL store all financial values internally in XLM and treat fiat display as presentation-only.

---

### Requirement 14: Platform Integrity — Round-Trip Serialization

**User Story:** As a platform engineer, I want all API serialization/deserialization of Contract, Milestone, and Proposal data to be lossless, so that no financial or contractual data is corrupted in transit.

#### Acceptance Criteria

1. THE API SHALL serialize Contract, Milestone, and Proposal records to JSON without data loss.
2. THE API SHALL deserialize incoming JSON for Contract, Milestone, and Proposal creation into valid domain objects with full field validation.
3. FOR ALL valid Contract objects, serializing then deserializing SHALL produce an object equal to the original (round-trip property).
4. IF a required field is missing from a Contract, Milestone, or Proposal request body, THEN THE API SHALL return HTTP 422 with a field-level error description.
5. IF an XLM amount field contains a non-numeric or negative value, THEN THE API SHALL return HTTP 422 with a descriptive error.
