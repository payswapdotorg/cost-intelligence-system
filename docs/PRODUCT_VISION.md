# Product Vision

Status: Wave 0 — locked.

## The problem

Estimating knowledge in the company lives in spreadsheets and in people's
heads. Prices in old quotations are stale the day they are issued; nobody can
say reliably how cement price movements change the cost of a reinforced
concrete rate. Execution methods are chosen by habit rather than by analysis.
Margins are protected informally, and the company cannot state, with
evidence, the lowest price it can safely offer for a job.

Every quotation, BOQ and invoice the company has ever produced contains
pricing and productivity knowledge. Today that knowledge is inert.

## The vision

A single system that:

1. Preserves every historical price observation with full provenance.
2. Understands how resources combine into components, recipes and complete
   tasks.
3. Knows the alternative ways to execute work and what each one costs under
   given conditions.
4. Discovers better methods, materials and practices from external research.
5. Learns from what projects actually cost and how they actually performed.
6. Protects profitability by computing break-even and minimum acceptable
   prices before any bid goes out.

The system becomes the company's institutional engineering and commercial
memory — progressively better at estimating and executing work, not merely a
repository of old prices.

## Users and jobs to be done

| Role | Jobs the system must serve |
| --- | --- |
| Estimator | Produce defensible BOQs fast; retrieve current contextual rates; explain every number. |
| Engineer / Technical reviewer | Approve recipes, coefficients and methods; verify technical acceptability. |
| Finance reviewer | Configure commercial profiles and tax rules; enforce margin floors. |
| Project manager | Record actuals; compare plan vs actual; feed lessons back. |
| Research analyst | Run structured research; convert findings into reviewable proposals. |
| Administrator | Manage users, roles, tax and commercial configuration, audit. |

## Product principles

1. **The repository is the source of truth.** No critical knowledge lives only
   in chat conversations or local files.
2. **Deterministic money math.** LLMs interpret, match and explain; the
   calculation engine — with decimal arithmetic — is the only authority for
   quantities, rates, taxes, margins and optimization.
3. **History is never overwritten.** Price observations, recipe versions and
   BOQ snapshots are append-only; previously approved documents stay
   reproducible.
4. **Nothing is fabricated.** Unknown values are preserved as unknown and
   routed to a review queue.
5. **Explainability first.** Every recommendation carries its alternatives,
   eliminations, costs and confidence; users can override with a recorded
   reason.
6. **Human approval gates.** Technical and commercial changes pass through
   review before they affect current estimates.
7. **Anomaly-resistant learning.** One bad project never silently redefines
   company-wide standards.

## Success measures

- Variance between system estimates and actual project cost trends downward.
- Time to produce a complete, defensible quotation drops measurably.
- Percentage of jobs estimated and executed through the system rises.
- Margin-floor interventions (blocked or flagged underpriced bids) are
  logged, reviewed and effective.
- Approved recipe and productivity updates are backed by actual project
  evidence.
