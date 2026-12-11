# System Architecture

Status: Wave 0 — locked. Reference ADRs: `docs/ARCHITECTURE_DECISIONS.md`.

## 1. Overview

```
+--------------------------------------------------------------------------+
|                    Next.js application (Vercel)                          |
|  App Router UI (12 modules)  |  API route handlers  |  NextAuth          |
|  Change management + audit surfaces                                      |
+--------------------------------------------------------------------------+
|  Domain services (TypeScript, in-process, transactional with Prisma)     |
|  component matching | recipe resolution | price intelligence             |
|  BOQ assembly       | profitability      | propagation engine            |
+--------------------------------------------------------------------------+
|  Deterministic calculation engine     |  Python optimization service     |
|  (decimal math, unit checks, tax,     |  (FastAPI: method search,        |
|   margins, snapshots, golden tests)   |   break-even, hybrid splitting)  |
+--------------------------------------------------------------------------+
|  LLM abstraction layer (structured outputs + validated tool interfaces)  |
|  document extraction | component matching | research | clarification     |
+--------------------------------------------------------------------------+
|  PostgreSQL 16 / Neon (Prisma)  |  Cloudflare R2  |  Upstash Redis      |
|  authoritative relational store |  documents      |  queues/rate limits |
+--------------------------------------------------------------------------+
```

## 2. Layer responsibilities

### 2.1 Application (Next.js + TypeScript)
- App Router UI with one module per navigation entry (Dashboard, Component
  Library, Recipe Library, Method Intelligence, Research Centre, Price
  Intelligence, BOQ Studio, Data Centre, Project Performance, Profitability
  and Negotiation, Change Management, Administration).
- API route handlers expose the contracts in `docs/API_CONTRACTS.md`; all
  mutating endpoints validate input with zod schemas.
- Authentication and role-based authorization (see
  `docs/SECURITY_AND_PERMISSIONS.md`).

### 2.2 Domain services (TypeScript)
- Component matching: alias + normalization + full-text + (from Wave 2)
  pgvector semantic similarity; proposals only, never auto-merge.
- Recipe resolution: expand recipe DAGs with cycle detection, coefficient
  and waste application, unit conversions.
- Price intelligence: observation ingestion, contextual selection, staleness
  and outlier detection, propagation closure.
- Profitability: cost build-up, margin math, floor enforcement, scenarios.

### 2.3 Deterministic calculation engine
- Decimal arithmetic only (no floats for money). Unit validation and
  dimensional consistency. Formula evaluation with declared variables.
  Circular dependency detection. Reproducible calculation snapshots stored
  with each BOQ version.
- Golden tests pin expected outputs; every money function is unit-tested
  against hand-computed values (Test E, Test G).

### 2.4 Python optimization service (Wave 4)
- FastAPI microservice for method evaluation: feasibility filtering, total
  cost comparison, break-even quantity, hybrid split optimization, duration
  constraints. Receives costed recipe inputs; returns ranked methods with
  explanations. Stateless; called by the domain layer.

### 2.5 AI layer
- LLM abstraction with pluggable providers (OpenRouter/OpenAI-compatible,
  DeepSeek) behind a single interface; structured outputs validated against
  schemas.
- AI responsibilities: document extraction, description normalization,
  component matching suggestions, recipe discovery, research, technical
  interpretation, BOQ decomposition, clarification questions, explanations.
- AI never performs authoritative financial arithmetic (mandate 13.3); it
  interacts with the backend only through structured, validated tool
  interfaces.

### 2.6 Storage and infrastructure
- PostgreSQL 16 on Neon: relational source of truth (+ pgvector when
  semantic matching ships in Wave 2). AI retrieval always reads current
  approved data; the AI holds no independent pricing copy.
- Cloudflare R2: source documents, generated exports, backups; signed URL
  access controlled by role.
- Upstash Redis: distributed rate limiting and queue/coordination for
  background workers (ingestion, propagation, research, exports).
- Background workers: Vercel-scheduled jobs plus long-running tasks on a
  worker host; retries with backoff; all results land in the database.

## 3. Key flows

### 3.1 Historical ingestion (Wave 1)
Upload → checksum + R2 storage → sheet/cell extraction (values, merged
cells, hidden rows, formulas with cached results) → extraction records with
confidence → normalization (units, synonyms) → component matching proposals
→ review queue → approved components, price observations and recipe
evidence. Original workbooks preserved untouched.

### 3.2 Price propagation (Wave 3)
Approved atomic price change → dependency graph closure
(components ← recipe_inputs ← recipe_versions ← recipes ← composites) →
recompute current estimated rates only → write audit + notifications;
historical observations and BOQ snapshots untouched.

### 3.3 BOQ generation (Wave 6)
Scope interpretation → clarification loop → component/recipe selection →
method evaluation (2.4) → deterministic quantity takeoff → contextual price
retrieval → composite rate calculation → commercial rules (tax profile,
commercial profile) → profitability (break-even, MSP, target) → editable
BOQ + explanation → export (Excel with formulas, PDF).

### 3.4 Learning loop (Wave 7)
Actuals entry → estimate-vs-actual variance analysis → change proposals for
coefficients/productivity/methods → approval → applied as new recipe
versions with effective dating.

## 4. Cross-cutting concerns

- **Versioning**: immutable `*_versions` tables; masters hold
  `current_version`; BOQ items pin the recipe version used at generation
  time (Test J).
- **Audit**: every mutation writes an audit log entry (actor, action,
  entity, before/after).
- **Change control**: technical and commercial changes flow through
  `change_proposals` + `approval_records`.
- **Idempotency**: ingestion and propagation jobs are idempotent and
  resumable.
- **Multi-tenancy**: single-company deployment initially; schema keeps
  ownership columns so multi-company support can be added without a rewrite.
