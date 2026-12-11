# Profitability Engine Specification

Status: Wave 0 — locked; implementation Wave 4.

## 1. Cost build-up (per BOQ / project)

1. Direct material costs
2. Direct labour costs
3. Equipment costs (rental or ownership, fuel)
4. Logistics and transportation
5. Project-specific indirect costs
6. Attributable company overhead (commercial profile)
7. Financing costs (configurable)
8. Risk and contingency (commercial profile)
9. Expected delivery cost (total of 1-8)

Derived: break-even selling price (= delivery cost), minimum acceptable
selling price, target selling price, expected gross profit, expected gross
margin, expected net contribution where sufficient data exists.

## 2. Commercial pricing formulas

```
MSP    = TotalCost / (1 - RequiredGrossMargin)
Margin = (P - C) / P
Markup = (P - C) / C
```

Markup, gross margin, contribution margin, net profit and break-even are
computed and displayed distinctly. Taxes are calculated separately from
profit and never mixed into margins: tax profiles are effective-dated data
rows (VAT, NHIL, GETFUND as configured line items) — no rates are hardcoded
in formulas. Customer and contract commercial conditions may override
defaults per BOQ.

## 3. Pricing scenarios

STANDARD · COMPETITIVE · STRATEGIC · MINIMUM_VIABLE · BREAK_EVEN ·
user-defined. The company configures minimum acceptable margins and approval
thresholds per commercial profile with effective dating.

## 4. Floor enforcement (commercial safety)

Any proposed price below the configured floor triggers an explicit warning
and an authorization workflow: the quotation cannot be issued until an
authorized approver accepts the recorded commercial risk (Test K). All
events are audited.

## 5. Negotiation simulator

Given a BOQ, the user can vary selling price, quantities, material prices,
method, productivity and commercial conditions and instantly see: expected
profit; gross margin; contribution; difference from target price; difference
from minimum acceptable price; maximum allowable discount; risk of loss.
Simulations are saved as scenarios and can become the BOQ's issued terms
(subject to approval).

## 6. Interfaces

- `POST /api/boqs/{id}/profitability` (compute all metrics for a price or
  scenario)
- `POST /api/boqs/{id}/simulate` (negotiation scenario)
- `POST /api/boqs/{id}/approve` (enforces floor + authorization)

## 7. Verification

- Golden tests with hand-computed fixtures: margin/markup conversions, MSP,
  break-even, tax application order, floor logic (Test G).
- Independent arithmetic verification is part of the acceptance evidence.
