# Research Engine Specification

Status: Wave 0 — locked; implementation Wave 5.

## 1. Purpose

Continuously discover better construction and engineering practices —
methods, techniques, materials, equipment, sequencing, waste and cost
reductions, standards, safety improvements — and convert validated findings
into reviewable proposals for the component, recipe and optimization
engines.

## 2. Research task lifecycle

```
DRAFT → RUNNING → FINDINGS_READY → PROPOSALS_CREATED
      → UNDER_REVIEW → TRIAL_PLANNED → TRIALED → ADOPTED / REJECTED
```

Users initiate tasks in natural language, e.g. "Investigate the most
economical methods of excavating trenches for small, medium and large
projects in Ghana; compare manual excavation, mini excavators, backhoe
loaders and larger excavators; estimate productivity, break-even
quantities, quality requirements and constraints."

## 3. Sources and evidence rules

- Permitted sources: engineering publications, technical manuals, standards,
  academic research, manufacturer documentation, supplier catalogues,
  industry case studies, credible online resources; web research where
  available.
- Every finding records: source URL, publisher/author, publication date,
  relevant extract, research date, evidence quality grade (A strong /
  B moderate / C weak / D anecdotal), applicability (location, project
  scale, specification), licensing/access notes.
- Access restrictions and licensing are respected; paywalled content is not
  ingested wholesale.
- Research findings are structured (per-method productivity, cost drivers,
  constraints), never an unstructured essay.

## 4. Research-to-recipe pipeline

A finding may generate proposals for: new components; new recipes;
alternative execution methods; updated productivity assumptions; alternative
materials; new technical parameters; estimated cost improvements; trial
recommendations. Proposals are created with `research_proposals` records and
enter the standard Change Management queue. **Research never automatically
overwrites approved technical recipes.**

## 5. Evaluation rubric

Proposals are compared against incumbent methods on: expected cost;
productivity; technical suitability; quality; safety; availability in the
company's operating locations; implementation requirements; evidence
reliability. Real project trials record outcomes back into
`research_proposals` before adoption.

## 6. Interfaces

- `POST /api/research/tasks` (natural language question + scope)
- `GET /api/research/tasks/{id}` (status, findings, sources, proposals)
- `POST /api/research/findings/{id}/proposals`
- Change Management consumes proposals identically to internal changes.

## 7. Guardrails

- No fabrication: unsourced claims are dropped or graded D and marked as
  needing verification.
- External evidence must be reconciled with internal actuals before
  coefficients change.
- All research artifacts are persisted and auditable — nothing lives only
  in a chat conversation.
