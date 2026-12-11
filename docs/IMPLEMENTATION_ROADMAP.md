# Implementation Roadmap

Status: Wave 0 complete. Waves 1-8 pending; sequencing may be adjusted for
technical dependencies, but no capability may be silently dropped.

| Wave | Goal | Key deliverables | Exit criteria (acceptance) |
| --- | --- | --- | --- |
| 0 | Repository and architecture lock | Repo, docs, scaffold, CI | This commit; CI green |
| 1 | Historical data foundation | Ingestion pipeline (Excel/PDF/CSV/OCR/manual/AI), 4 workbooks imported, provenance and reports | Test A; migration + discovery reports |
| 2 | Component and recipe intelligence | Component library, matching, recipe engine with versioning, alternative methods, Change Management v1 | Test B; recipe expansion golden tests |
| 3 | Calculation and pricing intelligence | Deterministic calc engine, price observations/evolution/contextual pricing, propagation, Dashboard v1 | Tests C, J; engine golden tests |
| 4 | Method optimization and profitability | Optimization service, break-even, minimum-bid engine, negotiation simulator | Tests D, E, G, K |
| 5 | Research intelligence | Research tasks, sourced findings, research-to-recipe pipeline, trials | Test F |
| 6 | AI BOQ Studio | NL/document BOQ generation, clarification loop, editor, Excel/PDF exports | Test H |
| 7 | Project performance and learning | Actuals capture, variance analysis, evidence-backed improvement proposals | Test I |
| 8 | Integration, hardening, deployment | E2E suite, performance/security review, production deployment, backups, restore drill, desktop-build decision | Test L; deployment + backup validation |

## Workstream structure (TL + 3)

- **TL** — architecture, integration, security, deployment, acceptance.
- **Agent 1** — historical data, components, price observations (Waves 1-3).
- **Agent 2** — recipes, methods, optimization, research (Waves 2, 4, 5).
- **Agent 3** — pricing, profitability, AI BOQ, frontend, exports
  (Waves 3, 4, 6, 7).

Contracts (database schema, API contracts, shared component contracts) are
locked in Wave 0; parallel implementation works against them.

## Rules of engagement

- Every wave ends with a report: deliverables, commits, database changes,
  UI changes, tests executed and results, demonstrated capabilities,
  outstanding issues, next-wave dependencies.
- `docs/WORK_REGISTRY.md` is the authoritative tracker; a task cannot be
  marked complete until its acceptance criteria pass.
- No blocker is hidden; no unimplemented functionality is marked complete.
