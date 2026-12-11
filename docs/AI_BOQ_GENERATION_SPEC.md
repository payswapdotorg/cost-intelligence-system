# AI BOQ Generation Specification

Status: Wave 0 — locked; implementation Wave 6.

## 1. Input modes

Natural-language description; existing Excel BOQs; PDF documents; drawings;
technical specifications; scope-of-work documents; existing recipes and
templates.

## 2. Generation pipeline

1. Interpret project scope.
2. Extract technical requirements.
3. Identify dimensions and quantities.
4. Identify missing information.
5. Ask targeted clarification questions (bounded loop; each question maps to
   a needed field; no invention).
6. Identify suitable components.
7. Identify applicable recipes.
8. Compare alternative execution methods (method optimizer).
9. Calculate quantities **deterministically** (takeoff formulas in the calc
   engine, never by LLM).
10. Retrieve current contextual prices.
11. Calculate composite rates from pinned recipe versions.
12. Apply commercial rules (tax profile, commercial profile).
13. Calculate profitability (break-even, MSP, target, margins).
14. Generate an editable BOQ with calculation snapshots.
15. Explain assumptions and calculations; uncertain or assumed values are
    marked explicitly and never presented as fact.

Fabricated quantities or technical specifications are forbidden: anything
not derivable from user input or company data becomes a clarification
question or a marked assumption.

## 3. BOQ editing

Spreadsheet-like editor supporting rows, columns, formulas, quantity
editing, unit selection, description editing, rate editing, composite
breakdowns (drill-down to recipe and inputs), recipe/method overrides,
automatic recalculation, subtotals, preliminaries, taxes, discounts and
profitability information. Overrides record reason and actor.

## 4. Exports

- Excel BOQ with preserved formulas (subtotal/tax chains), professional
  formatting, cover and commercial terms.
- PDF BOQ for issue.
- Cost breakdown report, method comparison report, profitability report.

## 5. Interfaces

- `POST /api/boqs/generate` (NL or document upload; returns draft BOQ +
  clarification questions)
- `PATCH /api/boqs/{id}/items` (edits; triggers recalculation)
- `POST /api/boqs/{id}/recalculate`
- `POST /api/boqs/{id}/export?format=xlsx|pdf`
- `POST /api/boqs/{id}/approve` (floor enforcement)

## 6. Verification

Test H (retaining wall in natural language end-to-end): missing
specifications identified, questions asked, recipes selected, quantities
calculated, methods evaluated, contextual rates retrieved, editable BOQ
produced, traceable breakdown available, Excel and PDF exports generated.
