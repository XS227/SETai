# IP–IP | Banking Research
**Owner:** SETAEI / Agent 227 · **Kickoff:** 2026-11-30 · **Proposed first review:** 2026-12-07

## Scope and guardrails
Research-only, bank-independent local prototype. Phase 1 models a domestic IRR payment between two fictional banks. No actual bank credentials, endpoints, real accounts, money, or network integrations. Never represent a synthetic result as real settlement. Do not contact or connect to restricted institutions before written legal clearance and authorized bank participation; a domestic test is not an exemption. Do not implement alternative routing to evade restrictions. Norwegian and international live services require separate regulatory and security review. No production deployment in this change.

## Roadmap
| Phase | Deliverable | Exit gate |
|---|---|---|
| 01 — Iran domestic research | Two local fictional ledgers in IRR; deterministic fixtures; local evidence | Unit tests for balance conservation, duplicate prevention, failure and audit; independent review |
| 02 — Norway domestic research | Same fictional test suite in NOK | Currency handling and regression tests |
| 03 — Authorization | Document security, legal review and applicable permissions | Written approvals, approved scope and named owners |
| 04 — International research | Separate approved research scope | Written permission before any external interaction; no live connection assumed |

Phase 1 external institution participation, even in a test environment, requires a separate prior legal and authorization gate. Do not progress by simply checking off a UI task.

## Phase 1 work breakdown
1. Define synthetic bank A/B and a fictional account ledger. Document integer amounts, unique reference and immutable event record.
2. Local-only deterministic transfer fixtures. No adapters to actual banks.
3. Verify that balances conserve value; repeat reference is rejected; insufficient funds are rejected; failed operation leaves balances unchanged.
4. Record test evidence (fixture ID, timestamp, expected/observed outcome, run ID, software revision). Mark missing evidence as not run.
5. Review locally and approve the next research phase. Proposed review date 2026-12-07, subject to owner confirmation.

## Admin UI
Use the isolated preview in `index.html` as the design reference: light canvas, deep navy navigation, high contrast, compact metrics, stepper, fictional bank nodes, evidence checklist, and authorization gates. Responsive at mobile and desktop widths. No external assets or API calls. Local checklist progress is not evidence of successful financial tests. Persisted backend state, admin auth/roles and deployment are separate future review tasks. For any admin integration, use existing authentication, owner-only access, server-side permission checks, and audit logs. Do not expose an unauthenticated project page or add sensitive material to this public repository.

## Handoff
- Admin task #25 tracks startup (not a deployed admin module).
- Static preview only; no tests executed against financial institutions.
- Next developer: review UI, connect to authorized admin task metadata, create offline fixtures and automated tests, and provide evidence for review. No production bank integration is authorized by this document.
