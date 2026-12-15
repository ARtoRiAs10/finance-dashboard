# Benchmarks — finance-dashboard

Method: production `next build` route table (dummy-format env, see AUDIT.md) + vitest money-math suite.

| Route | Size | First Load JS |
|---|---|---|
| `/` (dashboard) | 124 kB | 258 kB |
| `/transactions` | 20.8 kB | 229 kB |
| `/accounts` | 3.42 kB | 174 kB |
| `/categories` | 1.92 kB | 172 kB |
| Shared chunks | — | 87.4 kB |

Before this pass: `next.config` set `eslint.ignoreDuringBuilds` **and**
`typescript.ignoreBuildErrors` — the build "passed" by skipping checks, hiding a real
implicit-any type error. After: both checks enforced (lint clean, tsc clean), build
passes honestly, and `/api/debug-env` + unauthenticated `/api/proxy/*` routes are removed.
Tests: **8 vitest** (milliunit conversions, percentage-change edges, fillMissingDays, BDD money scenarios).
Live DB/Clerk behaviour needs real credentials (CI uses dummy-format values) — stated, not faked.
