# Database Schema

Status: Wave 0 — target model locked; working draft subset implemented in
`prisma/schema.prisma`. Migrations begin in Wave 1 and are reviewed
one-by-one (no destructive migrations without an ADR).

## 1. Conventions

- PostgreSQL 16 (Neon), Prisma ORM, UUID primary keys.
- Every table carries `created_at`, `updated_at` (where mutable) and audit
  linkage; actor fields fill in once authentication ships.
- **Money**: `NUMERIC(18,4)` plus `currency CHAR(3)` (ISO 4217). Never
  floats. **Quantities**: `NUMERIC(18,6)` plus unit string, normalized via
  `unit_conversions`.
- **Versioning**: immutable version tables (`recipe_versions`,
  `boq_versions`); masters point at the current version. Historical facts
  (`price_observations`, `productivity_observations`, snapshots) are
  append-only.
- Lifecycle via status enums; deletion only through deprecation.
- Full-text: generated `tsvector` columns on description fields; pgvector
  embedding columns on components (Wave 2+).

## 2. Entity catalog

### 2.1 Identity and commercial

| Entity | Purpose | Key fields |
| --- | --- | --- |
| suppliers | Vendor master | name, location, tax_id |
| customers | Client master | name, industry, notes |
| projects | Project registry | code, name, customer_id, location, status, start/end dates |
| commercial_profiles | Configurable margin/overhead policy sets | min_gross_margin, target_gross_margin, overhead_rate, risk_allowance_rate, approval_threshold, effective_from/to |
| tax_profiles | Tax rules as data (VAT/NHIL/GETFUND), effective-dated | country, line_items JSONB, effective_from/to |

### 2.2 Components

| Entity | Purpose | Key fields |
| --- | --- | --- |
| components | Atomic / composite / task components | level, category, subcategory, standard_unit, specs JSONB, status, version fields |
| component_aliases | Names the market actually uses | alias, component_id |
| component_categories | Taxonomy tree | parent_id, path |
| component_units | Standard + alternative units per component | unit, is_standard |
| unit_conversions | Conversion rules | from_unit, to_unit, factor, component_id |

### 2.3 Pricing

| Entity | Purpose | Key fields |
| --- | --- | --- |
| price_observations | Append-only observations (mandate 8) | component_id, supplier/customer/project ids, observed_at, location, quantity, unit, currency, unit_price, tax_inclusive, category, source_document_id, verification_status, confidence |
| price_scenarios | What-if price sets for simulation | name, component overrides JSONB, basis |

### 2.4 Recipes and methods

| Entity | Purpose | Key fields |
| --- | --- | --- |
| recipes | Recipe master | component_id (output), name, status, current_version |
| recipe_versions | Immutable versions | version, coefficients, formulas, technical_params, conditions, change_reason, evidence, approver, approved_at, effective_from |
| recipe_inputs | Typed inputs per version | input_component_id, kind (material/labour/equipment/service), quantity_coefficient, unit, waste_coefficient |
| recipe_parameters | Parameter declarations per recipe | name, data_type, default, min/max, unit |
| recipe_dependencies | Nesting edges between recipes | parent_version_id, child_version_id, output_quantity |
| alternative_methods | Manual/mechanical/hybrid alternatives | recipe_id, method_type, feasibility JSONB |
| productivity_observations | Observed execution rates | recipe_version_id/component_id/project_id, observed_rate, unit, source_type |
| equipment | Equipment master + rates | name, ownership_type, hourly_rate, fuel_consumption, mobilisation_cost |

### 2.5 Research

| Entity | Purpose | Key fields |
| --- | --- | --- |
| research_tasks | Research assignments | question, scope, status, created_by |
| research_sources | Sources consulted | url, publisher, published_at, license, access_date |
| research_findings | Structured findings | task_id, claim, evidence, quality_grade, applicability JSONB, estimated_cost_impact |
| research_proposals | Research-to-recipe proposals | finding_id, payload JSONB, status, trial fields |

### 2.6 BOQ

| Entity | Purpose | Key fields |
| --- | --- | --- |
| boq_templates | Reusable BOQ skeletons | name, sections JSONB |
| boqs | BOQ master | project_id, code, title, status, current_version |
| boq_versions | Immutable calculation snapshots | version, snapshot JSONB, approved_at/by |
| boq_items | Line items per version | item_no, description, unit, quantity, rate, amount, component_id, recipe_version_id (pinned), breakdown JSONB, assumptions |
| boq_calculations | Line-level calculation traces | boq_item_id, formula, inputs, output |

### 2.7 Ingestion and provenance

| Entity | Purpose | Key fields |
| --- | --- | --- |
| source_documents | Original files (R2-backed) | filename, storage_key, mime_type, size_bytes, sha256 |
| extraction_records | Cell/row-level extractions | sheet, cell_ref, raw_text, extracted JSONB, formula, confidence, verification_status, reviewed_by |

### 2.8 Governance

| Entity | Purpose | Key fields |
| --- | --- | --- |
| change_proposals | All governed changes | kind, target_type, target_id, payload JSONB, reason, status |
| approval_records | Decisions | proposal_id, approver, decision, comment |
| audit_logs | Full change history | actor, action, entity_type, entity_id, before, after, at |

### 2.9 Performance learning

| Entity | Purpose | Key fields |
| --- | --- | --- |
| project_actuals | Actual spend/consumption | project_id, component_id, kind, quantity, unit, amount, currency, spent_at, source |
| performance_observations | Estimate-vs-actual metrics | project_id, recipe_version_id, metric, planned_value, actual_value, variance JSONB |

## 3. Relationships and propagation

- `price_observations → components` (many per component, append-only).
- `recipe_inputs` links input components to `recipe_versions`; each
  `recipe_versions` row belongs to a `recipes` master which points at its
  output component — this forms the dependency graph used by the propagation
  engine to compute the recalculation closure.
- `boq_items.recipe_version_id` pins the exact recipe version used when the
  BOQ was generated, guaranteeing reproducibility (Test J).
- Governed mutations always pass through `change_proposals` +
  `approval_records`, and everything lands in `audit_logs`.

## 4. Indexing and search

- B-tree: `(component_id, observed_at)` on price observations; status
  filters; `(recipe_id, version)` unique pairs.
- Full-text: GIN on normalized descriptions for component matching.
- Vector (Wave 2): pgvector HNSW index on component embeddings.

## 5. Implementation status

`prisma/schema.prisma` (Wave 0) implements the draft subset: suppliers,
customers, projects, commercial/tax profiles, components, aliases, unit
conversions, price observations, recipes, recipe versions, recipe inputs,
alternative methods, productivity observations, BOQ masters/versions/items,
source documents, extraction records, change proposals, approvals, audit
log, project actuals, performance observations. Remaining entities
(research suite, equipment, templates, parameters, dependencies, price
scenarios, component categories/units) arrive with their waves.
