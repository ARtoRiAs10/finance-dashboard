# Changelog

## 1.1.0 — security & build-integrity pass
- Removed unauthenticated `/api/debug-env` (env disclosure) and `/api/proxy/*` (open proxy) routes.
- Stopped ignoring lint/type errors at build; fixed the hidden implicit-any type error; lint fixed non-interactively (`.eslintrc.json`) and enforced in CI.
- Flattened nested repo to root; standalone Next config with security headers; Dockerfile (non-root).
- Tests: 8 vitest (money conversions, percentage edges, fillMissingDays, BDD). Build: dashboard First Load 258 kB.

## 1.0.0
- Finance dashboard: accounts/categories/transactions + CSV import, summaries & charts (Recharts), Clerk auth, Drizzle/Neon persistence, dark/light mode.
