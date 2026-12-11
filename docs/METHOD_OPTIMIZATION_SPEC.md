# Method Optimization Specification

Status: Wave 0 — locked; implementation Wave 4 (engine) with math golden
tests; Python/FastAPI service.

## 1. Purpose

For any activity with multiple execution methods, determine the most
economical **technically acceptable** method for the given quantity and site
conditions — and explain the decision completely.

## 2. Evaluation inputs

Quantity; dimensions; technical specification; soil classification; site
accessibility; working conditions; labour and equipment productivities;
equipment availability; rental and ownership costs; fuel consumption;
mobilisation/demobilisation; transportation and disposal; deadline; weather
constraints; safety and quality requirements; risk and uncertainty.

## 3. Feasibility filtering (before any price comparison)

A method is eliminated if it fails: technical requirements; quality
requirements; safety requirements; site accessibility; equipment
availability; deadline; legal/regulatory requirements. Eliminations are
recorded with the failing criterion. The optimizer must never select a
cheaper but technically unsuitable or unsafe method.

## 4. Total cost model

For each feasible method:

```
TotalCost = Material + Labour + Equipment + Fuel + Logistics
          + Mobilisation + DurationRelated + Waste + ExpectedRework
          + RiskAllowance
```

Fixed and variable parts are separated per method:

```
C(q) = F + v·q        (F = fixed: mobilisation, setup, rental minimums)
                      (v = variable: per-unit consumption × unit cost)
```

Costs are aggregated from recipe expansion with strict no-double-counting
across nested levels.

## 5. Break-even quantity

Comparing manual (m) and mechanical (e):

```
Q* = (F_e - F_m) / (v_m - v_e)      valid when F_e > F_m and v_m > v_e
```

Below Q* the lower-fixed/ higher-variable method is cheaper; above Q* the
mechanical method wins. The engine computes Q* from configured recipe
costs — never from hardcoded quantity thresholds — and verifies results
against independent hand-computed fixtures (Test E).

## 6. Hybrid optimization

Hybrid methods split quantity s to machinery and (q − s) to manual crews:

```
C(s) = F_e + v_e·s + F_m' + v_m·(q − s) + transition costs
```

The engine evaluates boundary solutions and interior optima under
productivity and access constraints (e.g. bulk mechanical excavation plus
manual trimming in restricted areas).

## 7. Duration constraints

Each method reports expected duration from productivity models; methods
missing the deadline are infeasible. Duration-cost trade-offs are reported
so the user can see what acceleration costs.

## 8. Explainability output

Every recommendation returns: alternatives considered; alternatives
eliminated with reasons; per-alternative total cost and duration; main
risks; quality implications; selected method; expected savings vs
alternatives; confidence and uncertainty. The user may override with a
recorded reason (stored in audit history).

## 9. Verification

- Golden tests: fixed scenarios (small trench, bulk excavation, restricted
  site) with hand-computed expected outputs.
- Property tests: selected method is always feasible; reported savings equal
  cost deltas; Q* formula matches fixture arithmetic.
- Test D and Test E of the acceptance suite.
