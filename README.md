# Cost & Commercial Intelligence System (CCIS)

AI-powered **cost estimating, BOQ generation, construction method optimization and commercial intelligence** for construction and engineering operations.

The system transforms historical quotations, BOQs, pricing schedules, invoices and project records into a structured, continuously improving knowledge base — the company's institutional engineering and commercial memory.

## The North Star

> Given the scope, specifications, quantity, location, deadline, available resources, historical performance and current market prices — what is the best way to execute this job, what will it actually cost us, and what is the lowest price we can confidently offer without violating our profitability and quality requirements?

## Core Capabilities

1. Intelligent library of atomic and composite components
2. Automatic assembly of composite components from atomic components
3. Reusable, parameterized recipes for construction and engineering activities
4. Multiple alternative execution methods for the same task
5. Selection of the most economical technically acceptable execution method
6. Continuous research into better practices, methods and materials
7. Historical price observations and price evolution analysis
8. Automatic update proposals when new pricing information arrives
9. Professional BOQs from natural language, drawings and documents
10. Actual execution cost calculation
11. Break-even price and minimum acceptable selling price
12. Negotiation and pricing scenario simulation
13. Learning from actual project expenditure and performance
14. Continuous improvement of estimating accuracy and profitability

## Implementation Status

| Wave | Scope | Status |
| --- | --- | --- |
| 0 | Repository, architecture lock, scaffold, CI | Done (this commit) |
| 1 | Historical data foundation (4 workbooks) | Blocked — awaiting `data historical.zip` |
| 2 | Component and recipe intelligence | Not started |
| 3 | Calculation and pricing intelligence | Not started |
| 4 | Method optimization and profitability | Not started |
| 5 | Research intelligence | Not started |
| 6 | AI BOQ Studio | Not started |
| 7 | Project performance and continuous learning | Not started |
| 8 | Integration, hardening and deployment | Not started |

The authoritative progress tracker is [`docs/WORK_REGISTRY.md`](docs/WORK_REGISTRY.md). No capability may be marked complete until its acceptance criteria pass.

## Repository Layout

```
.
├── app/                    Next.js App Router UI (module pages land wave by wave)
├── prisma/                 Database schema (draft) and migrations (Wave 1+)
├── docs/                   Requirements, architecture and engine specifications
├── .github/workflows/      CI pipeline
├── scripts/                Ingestion and migration utilities (Wave 1+)
└── .env.example            Required environment variable names (no values)
```

## Technology Stack

| Layer | Choice | Notes |
| --- | --- | --- |
| Application + API | Next.js 14 + TypeScript (App Router) | UI, route handlers, server-side domain services |
| Database | PostgreSQL 16 on Neon + Prisma | Relational source of truth; pgvector planned for semantic matching |
| Calculation | Deterministic engine (decimal arithmetic) | LLMs never perform authoritative money math |
| Optimization | Python (FastAPI) microservice | Method search, break-even, hybrid splitting (Wave 4) |
| AI layer | LLM abstraction with structured tool interfaces | Extraction, matching, research, clarification |
| Documents | Cloudflare R2 | Source documents, exports, backups |
| Jobs / rate limiting | Background workers + Upstash Redis | Ingestion, propagation, research runs |
| Hosting / CI | Vercel + GitHub Actions | Preview and production environments |

See [`docs/SYSTEM_ARCHITECTURE.md`](docs/SYSTEM_ARCHITECTURE.md) and [`docs/ARCHITECTURE_DECISIONS.md`](docs/ARCHITECTURE_DECISIONS.md).

## Getting Started

```bash
npm install
cp .env.example .env    # fill values from your secret store
npx prisma generate
npm run dev
```

CI runs `npm install` and `npm run build` on every push to `main`.

## Security

- Secrets are never committed. `.env.example` lists required variable **names only**; real values live in Vercel/GitHub secrets and local untracked `.env` files.
- The repository is public by deliberate decision; no client data, source documents or credentials may ever be committed.
- Proprietary — internal company use. All rights reserved.

## Documentation Index

| Document | Purpose |
| --- | --- |
| [PRODUCT_VISION](docs/PRODUCT_VISION.md) | Problem, vision, users, principles |
| [MASTER_REQUIREMENTS](docs/MASTER_REQUIREMENTS.md) | Functional and non-functional requirements |
| [SYSTEM_ARCHITECTURE](docs/SYSTEM_ARCHITECTURE.md) | Locked architecture and key flows |
| [DATABASE_SCHEMA](docs/DATABASE_SCHEMA.md) | Entity catalog and conventions |
| [COMPONENT_TAXONOMY](docs/COMPONENT_TAXONOMY.md) | Component levels, categories, matching rules |
| [RECIPE_ENGINE_SPEC](docs/RECIPE_ENGINE_SPEC.md) | Recipe anatomy, versioning, expansion |
| [METHOD_OPTIMIZATION_SPEC](docs/METHOD_OPTIMIZATION_SPEC.md) | Method comparison and break-even math |
| [RESEARCH_ENGINE_SPEC](docs/RESEARCH_ENGINE_SPEC.md) | Research tasks, findings, proposals |
| [PRICE_INTELLIGENCE_SPEC](docs/PRICE_INTELLIGENCE_SPEC.md) | Observations, evolution, propagation |
| [PROFITABILITY_ENGINE_SPEC](docs/PROFITABILITY_ENGINE_SPEC.md) | Cost build-up, minimum bid, negotiation |
| [AI_BOQ_GENERATION_SPEC](docs/AI_BOQ_GENERATION_SPEC.md) | BOQ pipeline, clarification, exports |
| [HISTORICAL_DATA_MIGRATION](docs/HISTORICAL_DATA_MIGRATION.md) | Workbook ingestion and provenance |
| [API_CONTRACTS](docs/API_CONTRACTS.md) | API surface draft |
| [SECURITY_AND_PERMISSIONS](docs/SECURITY_AND_PERMISSIONS.md) | Roles, approvals, audit |
| [TEST_STRATEGY](docs/TEST_STRATEGY.md) | Test layers and acceptance tests A–L |
| [DEPLOYMENT](docs/DEPLOYMENT.md) | Environments, env vars, backups |
| [ARCHITECTURE_DECISIONS](docs/ARCHITECTURE_DECISIONS.md) | ADR log |
| [WORK_REGISTRY](docs/WORK_REGISTRY.md) | Task-level progress and blockers |
| [IMPLEMENTATION_ROADMAP](docs/IMPLEMENTATION_ROADMAP.md) | Wave plan and exit criteria |
