# API Contracts

Status: Wave 0 — draft v0 surface. Contracts are locked incrementally per
wave; breaking changes require an ADR and a version bump.

## 1. Conventions

- Base path `/api`; JSON bodies; UTF-8.
- Auth: session cookie (NextAuth) for interactive clients; service tokens
  for workers later.
- Errors: `{ "error": { "code": string, "message": string, "details"?: any } }`.
- IDs are UUID strings; money values are strings (decimal-safe); quantities
  are strings with explicit units.
- All mutating endpoints validate input with zod schemas and write audit
  records.

## 2. Components

| Method + path | Purpose |
| --- | --- |
| `GET /api/components?query=&category=&status=&level=` | Search/filter |
| `POST /api/components` | Create draft component |
| `GET /api/components/{id}` | Details, units, specs, aliases |
| `GET /api/components/{id}/price-history` | Observation series + aggregates |
| `GET /api/components/{id}/price-summary` | Latest, current estimate, trend, staleness |
| `GET /api/components/{id}/dependencies` | Recipes using/producing this component |
| `POST /api/components/{id}/merge-proposals` | Propose merge (review only) |

## 3. Prices

| Method + path | Purpose |
| --- | --- |
| `POST /api/price-observations` | Record observation (append-only) |
| `POST /api/prices/recalculate` | Trigger propagation for changed approved rates |

## 4. Recipes and methods

| Method + path | Purpose |
| --- | --- |
| `GET /api/recipes?query=&componentId=` | List/search |
| `POST /api/recipes` | Create recipe (draft) |
| `GET /api/recipes/{id}/versions` | Version list + diffs |
| `POST /api/recipes/{id}/versions` | Draft new version (reason + evidence) |
| `POST /api/recipes/{id}/versions/{v}/approve` | Approve (effective dating) |
| `POST /api/recipes/expand` | Expand tree + cost breakdown for qty/location |
| `POST /api/methods/evaluate` | Feasibility + cost comparison + recommendation |
| `GET /api/methods/break-even?recipeA=&recipeB=` | Break-even quantity + derivation |

## 5. BOQ

| Method + path | Purpose |
| --- | --- |
| `POST /api/boqs/generate` | NL/document input → draft + clarifications |
| `GET /api/boqs/{id}` | Header, items, calculations |
| `PATCH /api/boqs/{id}/items` | Edit items (auto-recalculate) |
| `POST /api/boqs/{id}/recalculate` | Full recalculation |
| `POST /api/boqs/{id}/profitability` | Cost build-up, break-even, MSP, target |
| `POST /api/boqs/{id}/simulate` | Negotiation scenarios |
| `POST /api/boqs/{id}/export?format=xlsx|pdf` | Professional exports |
| `POST /api/boqs/{id}/approve` | Snapshot + floor enforcement |

## 6. Research

| Method + path | Purpose |
| --- | --- |
| `POST /api/research/tasks` | Natural-language research task |
| `GET /api/research/tasks/{id}` | Status, findings, sources, proposals |
| `POST /api/research/findings/{id}/proposals` | Research-to-recipe proposal |

## 7. Performance

| Method + path | Purpose |
| --- | --- |
| `POST /api/projects/{id}/actuals` | Record actuals |
| `GET /api/projects/{id}/performance-report` | Estimate vs actual + proposals |

## 8. Governance

| Method + path | Purpose |
| --- | --- |
| `GET /api/change-proposals?status=&kind=` | Approval queue |
| `POST /api/change-proposals/{id}/approve` / `reject` | Decisions (role-gated) |
| `GET /api/audit?entityType=&entityId=` | Audit trail |

## 9. Ingestion

| Method + path | Purpose |
| --- | --- |
| `POST /api/ingestion/documents` | Upload source document |
| `GET /api/ingestion/documents/{id}/extractions` | Extraction records |
| `POST /api/ingestion/extractions/{id}/review` | Verify/reject extraction |
