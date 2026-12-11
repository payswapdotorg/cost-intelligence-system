# Master Requirements

Status: Wave 0 — locked. Source: the master implementation mandate
(2026-12-11). These requirements are normative; every wave must trace its
work back to them.

## 1. Functional requirements

### FR-1 Historical data migration
Import the four initial workbooks (`CIVIL UMBRELLA 2025.xlsx`,
`VIVO 2025 - 2026 - QUOTES.xlsx`, `MANTRAC GHANA.xlsx`,
`TotalEnergies (3).xlsx` — delivered as `data historical.zip`) preserving
source document, worksheet, cell references, formulas, dates, customer and
project context, units, tax treatment and confidence. Unknowns are preserved
as unknown and routed to review. Original files are never modified.
Acceptance: Test A.

### FR-2 Component library
Atomic, composite and task components with stable IDs, categories,
specifications, aliases, units and conversions, historical price
observations, source references, status and version history. Composite
components assemble from underlying components; composites never merge
automatically on name similarity — specification, grade, dimensions and
application decide, via human review.

### FR-3 Recipe engine
Hierarchical, parameterized, versioned recipes with material/labour/
equipment/service inputs, productivity and waste coefficients, unit
conversions, technical parameters, applicable conditions and cost rules.
Nested recipes (e.g. a retaining wall recipe calling excavation, blinding,
reinforced concrete, formwork, backfill). Every change is a new immutable
version with reason, evidence, approver and effective date.

### FR-4 Alternative execution methods
Every task may carry multiple alternative recipes (manual, mechanical,
hybrid; different materials or equipment where technically permissible).

### FR-5 Method optimization
Given quantity, site conditions, productivities, equipment availability and
costs, the engine filters infeasible methods and selects the lowest-cost
acceptable one, showing all alternatives, eliminations, costs, durations,
risks and savings. Break-even quantities are computed from fixed/variable
costs, never hardcoded thresholds. Users may override with a recorded
reason. Acceptance: Tests D and E.

### FR-6 Research intelligence
Natural-language research tasks producing structured, sourced findings
(source, date, publisher, evidence quality), with a research-to-recipe
pipeline that creates reviewable proposals rather than overwriting approved
recipes. Acceptance: Test F.

### FR-7 Price intelligence
Append-only price observations (component, supplier, customer, project,
date, location, quantity, unit, currency, unit price, tax inclusion, source
type, verification, confidence) across categories (historical, latest
observed, current estimated, standard, customer-specific, contractual,
forecast, actual cost). Evolution analytics: weighted averages, medians,
min/max, change rates, volatility, outlier detection, trends, forecasting,
staleness. Contextual pricing by location, supplier, customer, quantity,
date and specification; multi-currency with explicit FX observations.

### FR-8 Automatic propagation
When an approved atomic price changes, affected composites and recipes are
recalculated for current estimates only; historical snapshots and approved
BOQs remain unchanged; notifications and audit records are created.
Acceptance: Test C and Test J.

### FR-9 Profitability and minimum bid
Per BOQ: direct costs, logistics, indirects, attributable overhead,
financing, risk and contingency, expected delivery cost, break-even price,
minimum acceptable selling price, target price, expected profit and margin.
`MSP = TotalCost / (1 - requiredGrossMargin)`. Markup vs margin vs
contribution distinctions; taxes separate from profit; configurable tax
profiles with effective dates (VAT/NHIL/GETFUND are data, not code).
Below-floor prices trigger warning and authorization workflow.
Acceptance: Tests G and K.

### FR-10 Negotiation simulator
Change price, quantity, material prices, method, productivity or commercial
conditions and instantly see profit, margin, contribution, distance to
target and minimum price, maximum allowable discount and loss risk.

### FR-11 AI BOQ generation
BOQs from natural language, Excel, PDF, drawings, specifications, scope
documents and templates. The workflow clarifies missing information with
targeted questions, matches components and recipes, compares methods,
computes quantities deterministically, retrieves contextual prices and
produces an editable, explainable BOQ with assumptions marked. Fabricated
quantities are forbidden. Acceptance: Test H.

### FR-12 BOQ editing and exports
Spreadsheet-like editor (formulas, overrides, subtotals, preliminaries,
taxes, discounts, profitability) and professional Excel/PDF exports with
preserved formulas and formatting.

### FR-13 Actual performance and learning
Capture actual consumption, hours, fuel, expenditure, productivity,
duration, wastage, rework, quality issues, delays and revenue; compare
against estimate; propose evidence-backed coefficient, method and cost
updates via the change-control pipeline. One anomalous project never
automatically redefines standards. Acceptance: Test I.

### FR-14 Governance and change management
Unified approval queue for new components, merges, recipes, coefficient
changes, price updates, research discoveries and commercial rule changes,
with full auditability.

## 2. Non-functional requirements

- **Auditability**: every mutation carries actor, timestamp, before/after.
- **Reproducibility**: any historical BOQ recalculates exactly as issued.
- **Explainability**: every computed number exposes its breakdown.
- **Security**: authentication, role-based permissions (7 roles), financial
  approval rights, source-document access control, validated uploads.
- **Performance**: composite recalculation of a full BOQ within seconds
  (target < 5 s for 500-line BOQs).
- **Reliability**: background jobs retry; database migrations are reviewed;
  backups are scheduled and restore-tested.
- **Deployability**: deployed product usable with persistent data; no
  critical capability may depend on a local-only script.

## 3. Constraints

- Primary operating context: Ghana (GHS; VAT/NHIL/GETFUND handling) with
  multi-currency support.
- Excel formulas from historical workbooks are first-class evidence for
  composite relationships and consumption coefficients.
- Historical selling prices are never treated as ground truth for actual
  delivery cost; where actuals are unknown, estimates are labelled as
  estimates.

## 4. Acceptance tests

The system is complete only when Tests A–L pass using persistent data and
real application interfaces:

| Test | Scenario | Verifies |
| --- | --- | --- |
| A | Import all four workbooks | FR-1 |
| B | New quotation with cement, sand, steel, excavation | FR-2, FR-7 |
| C | Cement price change recalculates affected composites | FR-8 |
| D | Manual/mechanical/hybrid excavation evaluation | FR-4, FR-5 |
| E | Break-even quantity vs independent math | FR-5 |
| F | Excavation research produces sourced proposals | FR-6 |
| G | Minimum acceptable bid vs independent verification | FR-9 |
| H | Retaining wall BOQ from natural language | FR-11, FR-12 |
| I | Actuals entered, evidence-backed improvements proposed | FR-13 |
| J | Old approved BOQ reproducible after price/recipe changes | FR-3, FR-8 |
| K | Below-floor quotation flagged and gated | FR-9 |
| L | End-to-end journey across the whole system | All |

Evidence is recorded in `docs/WORK_REGISTRY.md`.
