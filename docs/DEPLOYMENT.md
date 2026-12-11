# Deployment

Status: Wave 0 — targets locked; production deployment completes in Wave 8.

## 1. Environments

| Environment | Host | Database | Purpose |
| --- | --- | --- | --- |
| Preview | Vercel preview deployments | Neon branch per PR | Isolated review environments |
| Production | Vercel | Neon production branch | Live system |

Storage: Cloudflare R2 bucket per environment. Queues/rate limiting:
Upstash Redis.

## 2. Environment variables

Values are configured in Vercel project settings and GitHub Actions
secrets — never committed. Names are documented in `.env.example`:
`DATABASE_URL`, `DIRECT_URL`, `NEXTAUTH_URL`, `NEXTAUTH_SECRET`,
`LLM_PROVIDER`, `OPENROUTER_API_KEY`, `DEEPSEEK_API_KEY`, `R2_ACCOUNT_ID`,
`R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET`, `R2_S3_ENDPOINT`,
`UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `RESEND_API_KEY`,
`CALC_SERVICE_URL`, `SENTRY_DSN`.

## 3. Deploy flow

1. CI green (build, tests, secret scan).
2. Vercel preview deployed per PR; migrations applied to the Neon branch.
3. Production deploy after review; `prisma migrate deploy` runs as a gated
   release step (never automatic destructive migration).

## 4. Database migration policy

- Migrations are reviewed code — no `db push` in production.
- No destructive migration without an ADR and a backup checkpoint.
- Neon point-in-time recovery enabled; weekly logical dumps to R2.

## 5. Backup, recovery and monitoring

- Backup schedule: continuous PITR + weekly dumps; restore drill before
  Wave 8 sign-off.
- Error monitoring: Sentry (optional) + Vercel observability; background
  job failures alert and create review items.
- Rate limiting: Upstash Redis on public endpoints.

## 6. Desktop builds

Installable Windows/Linux builds are a final deliverable if supported by
the architecture; the Wave 8 decision (e.g. Tauri wrapper around the web
app) is recorded in `docs/ARCHITECTURE_DECISIONS.md` before implementation.
