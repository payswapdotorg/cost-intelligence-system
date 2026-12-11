# Historical Data Migration

Status: Wave 0 — pipeline specified; **execution blocked** because the
`data historical.zip` archive has not yet been provided in the build
environment (see `docs/WORK_REGISTRY.md`, task W1-01).

## 1. Source inventory (expected)

| # | Workbook | Role |
| --- | --- | --- |
| 1 | `CIVIL UMBRELLA 2025.xlsx` | Civil works pricing knowledge base |
| 2 | `VIVO 2025 - 2026 - QUOTES.xlsx` | Quotation archive 2025-2026 |
| 3 | `MANTRAC GHANA.xlsx` | Equipment/machinery pricing context |
| 4 | `TotalEnergies (3).xlsx` | Energy/retail works pricing context |

These workbooks are the initial historical pricing knowledge base and are
treated as read-only originals, preserved unchanged.

## 2. Inspection requirements (mandate 3.1)

Every workbook, worksheet, populated cell, merged cell, formula (with
cached results where available), hidden row/column, unit, quantity, rate,
amount, date, customer information, project description, tax calculation,
preliminary calculation, material/labour/equipment breakdown and embedded
technical specification is inspected — extraction is not limited to visible
BOQ descriptions. Formulas are first-class evidence of technical
relationships and consumption coefficients for composite activities.

## 3. Ingestion pipeline

```
upload → checksum + R2 storage → workbook parser
      → per-sheet extraction (values, formulas, merges, hidden data)
      → extraction_records (cell-level, confidence, verification status)
      → normalization (units, synonyms, structure recognition)
      → component matching (propose, never auto-merge)
      → review queue → approved components + price observations
      → migration + formula + discovery + price reports
```

Channels: Excel, PDF, CSV, scanned-document OCR, structured manual entry,
AI-assisted interpretation. AI extraction output is always validated and
reviewable; confidence below threshold routes to review.

## 4. Preservation fields (mandatory per record)

Original source document; worksheet; row/cell references; original
description; quantity; unit; rate; amount; formulas; identifiable date;
customer and project context; extraction confidence; verification status.
Missing dates, currencies, tax treatments, supplier identities and
specifications are preserved as unknown — never invented — and produce
review items.

## 5. Normalization engine

Recognizes synonymous descriptions, duplicates, similar activities;
standardizes units and detects inconsistent ones; identifies recurring rates
and formula structures; separates direct costs from selling prices;
separates material/labour/equipment/service components; identifies
customer-specific pricing and differing preliminary/tax treatments.
**Never auto-merges** components on name similarity — specification, grade,
dimensions and application are reviewed by humans.

## 6. Migration acceptance outputs

1. Complete source inventory
2. Migration report
3. Normalized historical database
4. Unresolved ambiguities list
5. Duplicate-resolution report
6. Formula extraction report
7. Component discovery report
8. Historical price observation report

Every migrated record must trace back to its original source
(`source_documents` + `extraction_records`). Acceptance: Test A.
