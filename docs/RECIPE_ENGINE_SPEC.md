# Recipe Engine Specification

Status: Wave 0 — locked; implementation Wave 2.

## 1. What a recipe is

A recipe is the technical and economic specification for executing an
activity. It declares inputs, outputs, coefficients, conditions and
formulas such that the calculation engine can compute cost, duration and
resource requirements for any quantity — deterministically and
explainably.

## 2. Recipe anatomy

| Field group | Contents |
| --- | --- |
| Identity | Name, output component, description, category |
| Inputs | Material / labour / equipment / service inputs, each with quantity coefficient, unit, waste coefficient |
| Parameters | Declared variables (e.g. depth, mix ratio, haul distance) with types, defaults and bounds |
| Formulas | Deterministic expressions converting parameters + quantity into input consumption and duration |
| Conditions | Applicable site conditions, specification ranges, quality and safety requirements |
| Outputs | Unit of output per recipe execution; expected duration; quality class |

Nested recipes: a recipe may call other recipes (e.g. retaining wall →
excavation → blinding concrete → reinforced concrete → formwork →
reinforcement → drainage → backfill → finishing). Expansion is a DFS over
`recipe_dependencies` with cycle detection; shared inputs are de-duplicated
per node so costs are never double-counted between levels (mandate 6.2).

## 3. Alternative execution methods

A recipe may declare alternatives (`alternative_methods`): MANUAL,
MECHANICAL, HYBRID, or alternative materials/equipment where technically
permissible. Every alternative is a full recipe version with its own
productivity, fixed and variable costs — enabling the method optimizer
(`docs/METHOD_OPTIMIZATION_SPEC.md`) to compare complete costs.

## 4. Versioning contract

- Every recipe version is immutable; the master points at the current
  approved version.
- A new version records: previous coefficients, new coefficients, reason
  for change, evidence (e.g. project actuals, research finding), approver,
  approval date, effective date.
- BOQ items pin the exact `recipe_version_id` used at generation time, so
  previously approved BOQs remain reproducible forever (Test J).
- Deprecation never deletes; superseded versions stay queryable with their
  performance comparison.

## 5. Approval workflow

DRAFT → UNDER_REVIEW → APPROVED. Transitions are recorded via
`change_proposals` + `approval_records`. Engineers approve technical
validity; finance approves cost-bearing changes above configured
thresholds. Research findings and learning updates enter as proposals —
never as silent overwrites.

## 6. Cost calculation rules

Given quantity Q, parameters P and version v:

1. Resolve parameters and validate against declared bounds.
2. For each input: consumption = f(Q, P) × (1 + waste_coefficient), units
   converted via `unit_conversions` (validation failure blocks calculation).
3. Price each consumption with the current contextual unit price of the
   input component (see Price Intelligence), at the observation's tax
   treatment.
4. Aggregate direct cost; add version-declared duration-related and
   mobilisation terms where applicable.
5. Emit a full calculation breakdown (per-input quantities, unit prices,
   subtotals) — stored with the BOQ item for explainability.
