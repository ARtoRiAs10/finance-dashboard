# AUDIT — finance-dashboard (SKILL.md Phase 0; Modules A+B)

Detected: **Full-stack personal-finance dashboard** (Next.js 14 + Clerk auth + Drizzle/Neon Postgres + Hono API, Recharts), previously nested under `finance-dashboard/`.

## Findings closed
- **P0 Unauthenticated env-disclosure endpoint**: `app/api/debug-env/route.ts` returned which secrets are configured (+ app URL) to anyone. **Deleted.**
- **P0 Unauthenticated open proxy**: `app/api/proxy/accounts/route.ts` forwarded POST bodies to `BACKEND_URL` with no auth — an SSRF/relay surface duplicating the real Hono API. **Deleted** (the app's own `/api/[[...route]]` Hono API is the single entry point).
- **P1 Builds lied**: `next.config.mjs` had `eslint.ignoreDuringBuilds: true` and `typescript.ignoreBuildErrors: true`. Removing them surfaced a real implicit-any in `use-select-account.tsx` (fixed with a derived element type). Lint also hung on the interactive prompt (flat ESLint-9 config vs pinned ESLint 8 — same trap as miro-clone) → legacy `.eslintrc.json`, lint clean in CI.
- **P1 Scratch scripts in root**: `test-api.js`/`test-db.js` ad-hoc probing scripts removed from the app root.
- **P2 Nested repo root** → flattened. No security headers → added (nosniff/DENY/HSTS/referrer/permissions-policy) + standalone output for the Dockerfile.

## Honest limits
Live behaviour needs real Clerk + Neon credentials (.env.example documents names only); CI verifies types/lint/build/tests with dummy-format env. Amounts are stored as milliunits via drizzle + `convertAmount*` helpers — covered by round-trip tests.

Gates: vitest 8 ✓ | lint ✓ | tsc ✓ | next build ✓ (258 kB dashboard First Load)
