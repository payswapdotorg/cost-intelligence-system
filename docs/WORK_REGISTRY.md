# Work Registry

Authoritative progress tracker. Legend: `[ ]` not started · `[~]` in
progress · `[x]` completed and verified · `[!]` blocked.

Overall completion (Wave 0): 4 / 22 tasks.

## Wave 0 — Repository reconnaissance and architecture lock

| ID | Task | Owner | Deliverables | Status | Evidence / notes |
| --- | --- | --- | --- | --- | --- |
| W0-01 | Establish public GitHub repository | TL | `payswapdotorg/cost-intelligence-system` | [x] | Repo created 2026-12-11; initial commit pushed to `main` |
| W0-02 | Architecture lock and documentation set | TL | 20 docs under `docs/` | [x] | Wave-0 docs committed; ADRs 0001-0009 accepted |
| W0-03 | Stack scaffold (Next.js + Prisma draft + CI) | TL | `app/`, `prisma/`, workflow | [x] | Local `npm install && npm run build` verified before push; CI runs same steps |
| W0-04 | Secret-scan gate in CI | TL | ci.yml | [x] | Token-pattern scan fails build; verified |

## Wave 1 — Historical data foundation

| ID | Task | Owner | Deliverables | Status | Evidence / notes |
| --- | --- | --- | --- | --- | --- |
| W1-01 | Obtain `data historical.zip` (4 workbooks) | User/TL | Upload to build environment | [!] | **Blocked**: archive not yet provided; do not fabricate contents |
| W1-02 | Excel ingestion pipeline + extraction records | Agent 1 | Parser, extraction_records, review queue | [ ] | Depends on W1-01 |
| W1-03 | Import all four workbooks with provenance | Agent 1 | Migration + formula + discovery reports | [ ] | Test A |
| W1-04 | Normalization engine v1 | Agent 1 | Units, synonyms, dedupe proposals | [ ] | No auto-merge |

## Wave 2 — Component and recipe intelligence

| ID | Task | Owner | Deliverables | Status | Evidence / notes |
| --- | --- | --- | --- | --- | --- |
| W2-01 | Component library + matching proposals | Agent 1 | Components, aliases, units, search | [ ] | Test B |
| W2-02 | Recipe engine with versioning | Agent 2 | Recipes, versions, inputs, expansion | [ ] | Golden tests |
| W2-03 | Alternative methods model | Agent 2 | Manual/mechanical/hybrid records | [ ] | Prepares Wave 4 |
| W2-04 | Change Management UI v1 | TL/Agent 3 | Approval queue | [ ] | |

## Wave 3 — Calculation and pricing intelligence

| ID | Task | Owner | Deliverables | Status | Evidence / notes |
| --- | --- | --- | --- | --- | --- |
| W3-01 | Deterministic calculation engine + golden tests | TL | Decimal math, snapshots | [ ] | |
| W3-02 | Price intelligence + propagation | Agent 1 | Observations, evolution, closure recalc | [ ] | Tests C, J |
| W3-03 | Dashboard v1 | Agent 3 | KPIs | [ ] | |

## Wave 4 — Method optimization and profitability

| ID | Task | Owner | Deliverables | Status | Evidence / notes |
| --- | --- | --- | --- | --- | --- |
| W4-01 | Optimization service (feasibility, break-even, hybrid) | Agent 2 | FastAPI service + tests | [ ] | Tests D, E |
| W4-02 | Minimum-bid engine + negotiation simulator | Agent 3 | Profitability + floor enforcement | [ ] | Tests G, K |

## Wave 5 — Research intelligence

| ID | Task | Owner | Deliverables | Status | Evidence / notes |
| --- | --- | --- | --- | --- | --- |
| W5-01 | Research tasks + sourced findings | Agent 2 | Research engine | [ ] | Test F |
| W5-02 | Research-to-recipe proposals + trials | Agent 2 | Proposal pipeline | [ ] | |

## Wave 6 — AI BOQ Studio

| ID | Task | Owner | Deliverables | Status | Evidence / notes |
| --- | --- | --- | --- | --- | --- |
| W6-01 | NL/document generation + clarification loop | Agent 3 | BOQ Studio | [ ] | Test H |
| W6-02 | Spreadsheet-like editor + exports | Agent 3 | Editor, Excel/PDF | [ ] | Formulas preserved |

## Wave 7 — Project performance and continuous learning

| ID | Task | Owner | Deliverables | Status | Evidence / notes |
| --- | --- | --- | --- | --- | --- |
| W7-01 | Actuals capture + variance analysis | Agent 3/1 | Performance module | [ ] | Test I |

## Wave 8 — Integration, hardening and deployment

| ID | Task | Owner | Deliverables | Status | Evidence / notes |
| --- | --- | --- | --- | --- | --- |
| W8-01 | Full E2E acceptance suite (A-L) | TL | Playwright suites | [ ] | Test L |
| W8-02 | Security review + production deployment + backup drill | TL | Deployment, monitoring | [ ] | |
| W8-03 | Desktop build decision (Tauri) | TL | ADR update | [ ] | ADR-0009 |

## Blockers

- **W1-01**: `data historical.zip` (containing `CIVIL UMBRELLA 2025.xlsx`,
  `VIVO 2025 - 2026 - QUOTES.xlsx`, `MANTRAC GHANA.xlsx`,
  `TotalEnergies (3).xlsx`) has not been provided in the build environment.
  Wave 1 cannot start until it is uploaded. No substitute data may be
  fabricated.

## Wave reporting

Each completed wave appends a report here: deliverables, commits, database
changes, UI changes, tests executed and results, demonstrated capabilities,
outstanding issues, next-wave dependencies.
