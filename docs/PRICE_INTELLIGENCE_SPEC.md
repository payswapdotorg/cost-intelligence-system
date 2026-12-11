# Price Intelligence Specification

Status: Wave 0 — locked; implementation Wave 3.

## 1. Price observations (append-only)

New observations never overwrite old ones. Each observation stores (where
available): component; supplier; customer; project; date; location;
quantity; unit; currency; unit price; tax inclusion status; source type;
source document reference; verification status; confidence. Unknown values
stay unknown; nothing is fabricated.

## 2. Price categories

HISTORICAL · LATEST_OBSERVED · CURRENT_ESTIMATED · STANDARD · CUSTOMER ·
CONTRACTUAL · FORECAST · ACTUAL_COST. A historical quotation is not
equivalent to a verified purchase price — the category is mandatory on every
observation and feeds the estimate selector with different weights.

## 3. Price evolution analytics

Per component: historical series, weighted averages, medians, min/max,
percentage changes, volatility, outlier detection (median absolute
deviation, configurable threshold), trend analysis, forecasting, staleness
flags (per-component half-life, default 180 days) and anomaly alerts.

## 4. Contextual estimate selection

The current estimated price for a context is computed from observations
weighted by: recency; reliability/verification; geographic relevance;
supplier relevance; quantity band; technical specification match; observation
type. Weights are configurable data (commercial profile), not code. Market
location defaults to Ghana (GHS); multi-currency is supported with explicit
exchange-rate observations.

## 5. Automatic propagation

When an approved atomic price changes:

1. Compute the affected closure over the dependency graph
   (components ← recipe_inputs ← recipe_versions ← recipes ← composites).
2. Recalculate **current estimated rates** only.
3. Preserve historical snapshots — previously issued/approved quotations and
   BOQ snapshots are never altered (Test C, Test J).
4. Create notifications and audit records listing what changed and why.

## 6. Interfaces

- `POST /api/price-observations`
- `GET /api/components/{id}/price-history` (series, aggregates, anomalies)
- `GET /api/components/{id}/price-summary` (latest, current estimate,
  trend, staleness)
- `POST /api/prices/recalculate` (manual propagation trigger)
- Dashboard surfacing of new observations, anomalies, outdated prices.

## 7. Verification

- Golden tests for weighted estimate selection and outlier detection.
- Test C (propagation correctness and snapshot preservation) and Test B
  (new observations recorded for known components).
