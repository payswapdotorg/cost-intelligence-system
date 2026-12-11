# Security and Permissions

Status: Wave 0 — model locked; authentication ships with the first
data-mutating wave (Wave 1-2).

## 1. Authentication

NextAuth (credentials + invite-based onboarding; MFA considered post-Wave 8).
Sessions are HTTP-only cookies; service-to-service calls use scoped tokens.
Passwords hashed with bcrypt/argon2; no secrets in logs.

## 2. Roles

Administrator; Estimator; Engineer/Technical Reviewer; Finance Reviewer;
Research Analyst; Project Manager; Read-only Reviewer.

| Capability | Admin | Estimator | Engineer | Finance | Research | PM | Read |
| --- | --- | --- | --- | --- | --- | --- | --- |
| View all modules | Y | Y | Y | Y | Y | Y | Y |
| Create/edit draft components | Y | Y | Y | - | Y | - | - |
| Approve components/recipes | Y | - | Y | - | - | - | - |
| Record price observations | Y | Y | Y | - | Y | Y | - |
| Approve standard rates | Y | - | Y | Y | - | - | - |
| Edit commercial/tax profiles | Y | - | - | Y | - | - | - |
| Approve BOQ below floor | Y | - | - | Y | - | - | - |
| Run research tasks | Y | Y | Y | - | Y | - | - |
| Approve research proposals | Y | - | Y | - | - | - | - |
| Enter project actuals | Y | - | Y | - | - | Y | - |
| Manage users/roles | Y | - | - | - | - | - | - |

Financial and technical approval responsibilities are configurable per
company policy (mandate 14).

## 3. Financial governance

- Minimum acceptable margin and approval thresholds are data (commercial
  profiles), never code.
- Below-floor quotations require an authorized approver; every attempt,
  warning and override is audited (Test K).
- Margin math and tax math live in the deterministic engine — no user can
  "edit" a computed total without a recalculating event and audit record.

## 4. Source-document access

Documents stored in Cloudflare R2 with role-checked signed URLs. Uploads
validated for type, size and content; checksums recorded; originals are
immutable. Client data never leaves controlled storage.

## 5. Audit and change control

Every mutation writes `audit_logs` (actor, action, entity, before, after,
timestamp). Governed mutations additionally pass `change_proposals` +
`approval_records`. Audit is append-only and queryable.

## 6. Data protection and reliability

- Secrets only in environment configuration (Vercel/GitHub secrets, local
  untracked `.env`); `.env.example` documents names only.
- Automated backups (Neon point-in-time + scheduled logical dumps) with
  restore drills (Wave 8).
- Background jobs retry with backoff; failures alert and land in review
  queues, never silently dropped.
- Rate limiting via Upstash Redis on all public endpoints.

## 7. Secrets policy for this repository

The repository is public. No credentials, tokens or client data may ever be
committed. CI includes a secret scan that fails the build on detected
token patterns.
