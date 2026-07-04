# Changelog

## [Unreleased]
- iOS and Android mobile apps in development
- Push notifications for job applications
- Worker tipping via XLM

## [0.4.0] - 2026-06-28
### Added
- App Store and Google Play "coming soon" badges on landing page
- Built on Stellar badge in hero and splash screen entrance
- Dedicated Stellar infrastructure section on landing page (Soroban, XLM, on-chain registry)
- Auth-aware "Use Web App" button — routes to dashboard or register depending on login state

### Fixed
- Dark mode flash on first load — removed ThemeProvider hydration issue
- useSearchParams Suspense boundary missing on auth pages (build was failing)
- Dashboard admin ternary syntax error blocking production build

## [0.3.0] - 2026-06-20
### Added
- Freelance marketplace — self-register as remote worker
- Job postings — post hourly or fixed-price jobs
- Milestone-based contracts with Soroban escrow
- Worker tipping via XLM
- Bookmark workers
- Compare workers side-by-side
- Push notifications (VAPID)
- Storybook design system

### Changed
- Moved from single package to pnpm monorepo (api + app + contracts + monitoring)
- Migrated auth to Argon2 from bcrypt

## [0.2.0] - 2026-05-15
### Added
- Google OAuth and GitHub OAuth
- Email OTP verification on signup
- Worker ratings and reviews
- Multi-language support (en, fr, es, pt) via next-intl
- Grafana + Prometheus monitoring stack
- Kubernetes blue-green deployment setup

### Fixed
- Wallet connect race condition with Freighter extension
- Worker search not filtering by category correctly

## [0.1.0] - 2026-04-10
### Added
- Initial release
- Worker listings with categories and location
- Stellar wallet connect (Freighter, Lobstr, xBull, Rabet)
- On-chain worker registry via Soroban
- JWT auth with email/password
- Curator role for managing tradesperson listings
- Basic search and filter
