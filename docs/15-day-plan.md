# 15-day engineering plan

| Day | Focus | Deliverable / verification |
|---|---|---|
| 1 | Vite, React, TypeScript, Tailwind, lint and wizard foundation | Running shell, step registry, progress bar |
| 2 | Reusable common components | Field/Select compound APIs, ref forwarding, checkbox/radio patterns, unit tests |
| 3 | Loan type and personal details | Type-specific limits, DOB/age and contact validation |
| 4 | KYC | PAN entity checks, Aadhaar Verhoeff, simulated verification |
| 5 | Address | PIN lookup, post-office fill, current/permanent address and mismatch warning |
| 6 | Employment and income | Salaried/Self-employed/Business Owner branches, GST and affordability inputs |
| 7 | Co-applicant and persistence | Threshold-based step, co-applicant KYC, encrypted auto-save and resume |
| 8 | Documents and signature | Conditional checklist, upload/compression/preview, e-signature |
| 9 | Review and pre-approval | EMI/fees, summary/edit links, consent and success state |
| 10 | Cross-step hardening | Six loan/employment combinations, stale branch data, browser back/rapid navigation |
| 11 | Happy-path E2E | Full Personal, Home and Business user journeys |
| 12 | Validation E2E | One validation/recovery test per step, upload and signature edge cases |
| 13 | Stress and keyboard | Rapid navigation, double submit, browser reload, keyboard-only journeys |
| 14 | Accessibility and responsive audit | axe/Lighthouse, screen-reader checks, 320–1920px viewport matrix |
| 15 | Documentation and release | README, architecture, screenshots, deployment, clean lint/test/build evidence |

Use feature branches named `feature/step-N-description`, small conventional commits (`feat(step3): simulate PAN verification`) and review each step before merging. The assessment asks for at least 40 commits; create genuine incremental commits rather than manufacturing history.
