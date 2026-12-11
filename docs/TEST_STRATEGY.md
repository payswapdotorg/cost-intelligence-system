# Test Strategy

Status: Wave 0 — locked. Evidence is recorded in `docs/WORK_REGISTRY.md`;
fixtures and suites grow wave by wave.

## 1. Test layers

| Layer | Tooling | Scope |
| --- | --- | --- |
| Unit (calculation engine) | Vitest | Decimal math, unit conversions, margin/markup, taxes, break-even, propagation closure — golden fixtures with hand-computed expected values |
| Unit (domain services) | Vitest | Component matching, recipe expansion (cycle detection, no double-counting), price selection, staleness/outliers |
| Integration | Vitest + test Postgres | API endpoints against real database; migration reproducibility; propagation preserves snapshots |
| E2E | Playwright | Acceptance scenarios A-L through the real UI with persistent data |
| Data migration validation | Python/TS scripts | Extracted workbook records vs database; provenance checks; unknowns-not-invented checks |

## 2. Independent verification policy

Money math is verified against **independent hand calculations**, not
against the implementation: Test E (break-even quantity) and Test G
(minimum acceptable bid) must include fixture arithmetic derivable from
first principles. LLM outputs are never used as expected values.

## 3. Acceptance test registry

| Test | Scenario | Layer | Wave | Status |
| --- | --- | --- | --- | --- |
| A | Historical ingestion of 4 workbooks | E2E + data validation | 1 | Blocked (data not yet provided) |
| B | Component matching on new quotation | Integration | 2 | Pending |
| C | Composite recalculation on price change | Integration | 3 | Pending |
| D | Multi-method evaluation | E2E | 4 | Pending |
| E | Break-even quantity vs independent math | Unit + Integration | 4 | Pending |
| F | Research discovery to proposals | E2E | 5 | Pending |
| G | Minimum acceptable bid verification | Unit + Integration | 4 | Pending |
| H | AI BOQ from natural language | E2E | 6 | Pending |
| I | Actual project learning | E2E | 7 | Pending |
| J | Historical BOQ reproducibility | Integration | 3 | Pending |
| K | Commercial floor enforcement | Integration | 4 | Pending |
| L | End-to-end integration journey | E2E | 8 | Pending |

## 4. Simulation/product acceptance discipline

A capability is not "done" because a button exists, a screen renders, a
mocked API returns data or a test uses hardcoded outputs. Acceptance
requires working application behavior against persistent data through real
interfaces, with representative historical projects (at least: one civil
engineering project, one concrete activity, one excavation activity, one
electrical/mechanical activity where supported by source data). Historical
selling prices are never treated as ground truth for delivery cost;
unavailable actuals are labelled as estimates.

## 5. CI gates

- `npm install && npm run build` on every push (Wave 0).
- Unit + integration suites gate `main` from Wave 2 onward.
- Secret scan on every commit (active from Wave 0).
