# Component Taxonomy

Status: Wave 0 — locked model; population starts in Waves 1-2 from the
historical workbooks.

## 1. Component levels

1. **Atomic components** — independently priced resources and activities.
2. **Composite components** — assembled from atomic and/or composite
   components via recipes (e.g. concrete C25, blockwork, plastering).
3. **Task components** — complete construction/engineering activities made
   of composites and atomics with hierarchical dependencies (e.g. retaining
   wall, interceptor, manhole, electrical room).

Composite and task rates are always **calculated** from their constituents
via recipes — never hand-typed — with breakdowns, waste allowances,
productivity assumptions and location adjustments.

## 2. Component metadata

Every component carries: stable ID, human code, name, description, level,
category, subcategory, standard unit, alternative units, conversion rules,
technical specifications, aliases, applicable locations, status lifecycle,
version history, source references and linked price observations.

Status lifecycle: `DRAFT → IN_REVIEW → APPROVED → DEPRECATED`. Only approved
components feed current estimates; drafts appear only in review queues.

## 3. Category tree (initial)

### Materials
Cement; sand; chippings/aggregates; reinforcement steel; blocks; pipes;
paint; electrical materials; plumbing materials; waterproofing; other
construction materials.

### Labour
Masons; carpenters; steel fixers; electricians; plumbers; painters; general
labourers; machine operators; supervisors.

### Equipment
Excavators (by size class); backhoe loaders; compactors; concrete mixers;
vibrators; generators; trucks; pumps; scaffolding; other machinery and
tools.

### Services
Transportation; accommodation; mobilisation; demobilisation; waste disposal;
testing; specialist subcontracting.

Subcategories are refined during Wave 1-2 component discovery from the
historical workbooks, and every new category change is recorded.

## 4. Matching and deduplication rules

- New entries are normalized (case, punctuation, abbreviations, units) and
  matched against aliases, then full-text, then (Wave 2) semantic similarity
  with pgvector embeddings.
- Matches are **proposals only**. Two components are never merged
  automatically because descriptions look similar; technical specification,
  grade, dimensions and intended application must be reviewed by a human.
- Duplicate candidates, synonym candidates and new-component proposals all
  land in the Change Management queue with evidence and confidence.
- Price observations attach to exactly one component; a merge migrates
  observations and records the merge in audit history.

## 5. Units

Each component declares a standard unit (e.g. cement in 50 kg bags, concrete
in m³) plus alternative units with explicit conversion rules
(`unit_conversions`). Quantities entering the calculation engine are
validated for dimensional consistency; unknown units block conversion
instead of guessing.
