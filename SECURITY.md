# Security & OWASP checklist

Report via GitHub Security Advisories. Never commit Clerk/DB secrets — see rotation note in AUDIT.md history if any were ever committed (none found in tracked files this pass; `.env.example` is placeholders only).

| OWASP 2021 | Control |
|---|---|
| A01 Broken access control | Clerk middleware protects dashboard routes; Hono API uses clerk-auth middleware per-route (existing pattern). Removed unauthenticated debug-env/proxy routes this pass. |
| A02 Secrets | `CLERK_SECRET_KEY`/`DATABASE_URL` server-env only; Docker build takes only public args (publishable key, app URL). |
| A03 Injection | Drizzle parameterised queries; zod validators (@hono/zod-validator) on API inputs (existing). |
| A05 Misconfiguration | Security headers in `next.config.mjs`; build no longer ignores lint/type errors (fail-closed gates in CI). |
| A04 Insecure design | Money stored as milliunit integers (no float drift in DB); percentage-change zero-baseline semantics are explicit + tested. |
| A06 Components | Lockfile committed; Dependabot npm weekly. |
