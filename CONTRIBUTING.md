# Contributing

```bash
cp .env.example .env.local   # Clerk keys + Neon DATABASE_URL (fresh values only)
npm ci && npm run db:migrate && npm run dev
npx vitest run && npm run lint && npx tsc --noEmit
# build check without real credentials (dummy-format env, see CI):
PK="pk_test_$(printf 'dummy.clerk.accounts.dev$' | base64 -w0)"
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=$PK CLERK_SECRET_KEY=sk_test_dummy DATABASE_URL=postgresql://u:p@localhost:5432/db NEXT_PUBLIC_APP_URL=http://localhost:3000 npm run build
```

Money rules: milliunits in storage, conversions only via `lib/utils.ts` helpers (tested). GPL-3.0-or-later.
