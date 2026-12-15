# Finance Dashboard — income, expenses & trends (Next.js + Clerk + Drizzle)

Track accounts, categories and transactions with summaries, charts and CSV import — dark/light mode, responsive, deployed on Vercel by default.

> Live demo (upstream deployment): https://finance-dashboard-tau-self.vercel.app — self-hosting below.

## Quick start
```bash
cp .env.example .env.local
npm ci && npm run db:migrate && npm run db:seed
npm run dev                    # http://localhost:3000
docker build -t finance-dashboard .   # standalone image (non-root)
```

## Tests & build
```bash
npm test                       # vitest: 8 tests (money math + BDD scenarios)
npm run lint && npx tsc --noEmit
npm run build                  # needs env (dummy-format values suffice for compile checks — see CI)
```

## Benchmark results (measured — [BENCHMARKS.md](BENCHMARKS.md))
| Route | First Load JS |
|---|---|
| `/` dashboard | 258 kB |
| `/transactions` | 229 kB |
| `/accounts` · `/categories` | 174 kB · 172 kB |

Tests: **8 passing**; lint + types enforced (previously skipped at build).

## What improved — X improved Y by doing Z
| X (before) | Improved Y (after) | By doing Z |
|---|---|---|
| Unauthenticated `/api/debug-env` disclosed env configuration | Removed | Deleted the route (no env introspection endpoint) |
| Unauthenticated `/api/proxy/*` open relay to BACKEND_URL | Single authenticated API surface | Deleted proxy; Hono API at `/api/[[...route]]` is the only entry |
| `ignoreBuildErrors` + `ignoreDuringBuilds` hid a real type error | Honest green build | Removed both flags; fixed implicit-any in `use-select-account`; lint+tsc in CI |
| App nested in `finance-dashboard/` subfolder, no tests | Root layout, 8 vitest tests | Flattened; milliunit conversion/percentage/fill-days suites + BDD |
| Scratch probe scripts in app root | Clean tree | Removed `test-api.js`/`test-db.js` |

## Architecture
```mermaid
flowchart LR
  UI["Next.js dashboard<br/>accounts · categories · transactions"] --> API["Hono API /api/[[...route]]<br/>Clerk auth + zod validation"]
  API --> DB[(Neon Postgres via Drizzle<br/>milliunit amounts)]
```

## Deployment (best fit: Vercel, as upstream already uses)
Vercel + Neon + Clerk (env from `.env.example`), or the included standalone Dockerfile on any container host. Live data needs real Clerk/Neon projects (free tiers) — CI verifies types/lint/build with dummy-format env.

## Docs & license
[AUDIT.md](AUDIT.md) · [BENCHMARKS.md](BENCHMARKS.md) · [SECURITY.md](SECURITY.md) (OWASP) · [CONTRIBUTING.md](CONTRIBUTING.md) · [CHANGELOG.md](CHANGELOG.md)
License: **GPL-3.0-or-later** (see [LICENSE](LICENSE)).
