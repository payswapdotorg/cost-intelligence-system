# Architecture Decision Records

Format: context → decision → consequences. Status: Accepted (Wave 0).

## ADR-0001 — Next.js + TypeScript monolith-first

**Context.** The mandate recommends Next.js/TypeScript with a Python
calculation service. There is no existing repository, so the stack is chosen
deliberately.
**Decision.** Single Next.js application (App Router) containing UI, API
route handlers and in-process domain services; extract services only when
scaling demands it.
**Consequences.** Fastest path to an integrated product; one deploy unit;
the Python optimization service is the deliberate exception (ADR-0003).

## ADR-0002 — PostgreSQL 16 on Neon with Prisma; pgvector for semantic matching

**Context.** The system is relational at its core (components, recipes,
prices, BOQs, approvals) and needs full-text + semantic search.
**Decision.** Neon PostgreSQL as the authoritative store; Prisma for
migrations and typed access; generated `tsvector` columns for full-text;
pgvector embeddings for component matching from Wave 2.
**Consequences.** One database technology; pooled + direct URLs
(`DATABASE_URL`, `DIRECT_URL`); migrations are reviewed code.

## ADR-0003 — Deterministic calculation engine + Python optimization microservice

**Context.** The mandate forbids LLM arithmetic and requires explainable,
reproducible money math plus optimization heuristics.
**Decision.** TypeScript engine (decimal arithmetic, golden tests) is the
single authority for money; a stateless FastAPI service handles method
optimization (feasibility, break-even, hybrid splits) from Wave 4.
**Consequences.** Two runtimes; the boundary is explicit — the optimizer
receives costed inputs and returns ranked explanations; it never computes
authoritative prices alone.

## ADR-0004 — LLM abstraction layer with validated tool interfaces

**Context.** AI is needed for extraction, matching, research and
clarification; providers change frequently.
**Decision.** One abstraction with pluggable providers (OpenRouter /
OpenAI-compatible, DeepSeek) selected by `LLM_PROVIDER`; all AI output is
schema-validated; AI calls backend tools — it never owns data.
**Consequences.** Provider swaps are config changes; hallucination risk is
contained by validation + review queues.

## ADR-0005 — Cloudflare R2 for documents and exports

**Context.** Source workbooks, scans, generated BOQ exports and backups
need durable, access-controlled storage.
**Decision.** R2 with checksummed, immutable originals and role-checked
signed URLs; per-environment buckets.
**Consequences.** S3-compatible API; egress-cost friendly; database stores
only references (`source_documents.storage_key`).

## ADR-0006 — Immutable versions + effective dating as the versioning pattern

**Context.** Recipes, prices, BOQs and commercial rules change over time;
old documents must stay reproducible.
**Decision.** Append-only observations and `*_versions` tables; masters
point at current versions; BOQ items pin recipe versions; commercial/tax
profiles are effective-dated rows.
**Consequences.** Test J is satisfiable by design; slightly more storage;
all consumers must resolve "as-of" semantics through the domain layer.

## ADR-0007 — Taxes and commercial rules are data, not code

**Context.** VAT/NHIL/GETFUND and margin policies vary by customer, contract
and effective date (mandate 9.1).
**Decision.** `tax_profiles` and `commercial_profiles` tables hold all
rates, thresholds and effective windows; formulas reference profiles only.
**Consequences.** New regimes require configuration, not deploys; the
calculation engine validates profile coverage at calculation time.

## ADR-0008 — Background processing on workers + Upstash Redis

**Context.** Ingestion, propagation, research and exports are long-running
and must not block request threads; some operations need distributed rate
limiting.
**Decision.** Job records in Postgres; workers execute with retries;
Upstash Redis coordinates distributed limits and locks.
**Consequences.** Resumable, idempotent jobs; no critical capability
depends on a developer running local scripts (mandate 21).

## ADR-0009 — Desktop builds deferred to Wave 8 decision

**Context.** Installable desktop builds are a final deliverable "if
supported by the existing application architecture".
**Decision.** Evaluate a Tauri wrapper at Wave 8; the web app remains the
primary surface.
**Consequences.** No premature desktop work; the ADR will be updated with
the outcome.
