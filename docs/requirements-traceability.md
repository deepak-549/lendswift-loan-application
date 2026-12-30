# PDF requirement traceability

This map follows the supplied 50-page brief. Page numbers refer to the printed PDF page numbers.

| PDF pages | Requirement | Implementation |
|---|---|---|
| 1–2 | 8+ step loan application, three products, persistence, uploads, signature, summary | Eight-step React wizard; Personal/Home/Business rules |
| 3–8 | RHF, Zod, wizard registry, progressive disclosure, responsive UI, Cypress | RHF single form + step registry; Zod step schema factory and cross-step domain rules; lazy-loaded steps; Cypress suite |
| 5, 29–30 | 30-second AES-256-GCM draft save, resume, 72-hour TTL | `useAutoSave`, Web Crypto AES-GCM, version metadata and resume prompt |
| 6, 31 | PDF/JPG/PNG upload, limits, compression, preview, drag/drop | `DocumentUpload` with React Dropzone, image canvas compression, previews and remove action |
| 6 | E-signature canvas, clear, PNG export, review | `SignaturePad` using `react-signature-canvas` |
| 9 | PAN/Aadhaar simulated verification, PAN entity rules, Verhoeff | `useVerification`, `validators.ts`, 1.5-second simulated response |
| 10 | PIN code auto-fill, current/permanent address, state mismatch warning | 100-entry sample dataset, auto-filled city/state/post office, copy checkbox and warning |
| 14–21 | Eight step field requirements and conditional co-applicant/documents | Step components and `validateStep` rules; conditional Step 6 and document checklist |
| 22–23 | Cross-step dependency map | Centralized rules for loan type, age/tenure, employment, documents, co-applicant and affordability |
| 24–25 | Performance, WCAG, browser support and PII/security requirements | Responsive layout, labels, ARIA status, focus movement, touch sizing, PII masking for PAN/Aadhaar; further audit required |
| 26–28 | Airbnb lint, compound input, forwarded refs, render-prop upload, TypeScript, Git workflow | Airbnb ESLint config, compound Field API, forward refs, upload render prop and typed components; commit history must be created by the developer |
| 29 | PAN/GST/EMI rules | PAN entity checks, GSTIN shape, fixed demo rates, reducing-balance EMI and processing fee |
| 32–42 | 15-day methodology and deliverables | Day-by-day plan in `15-day-plan.md`; architecture and README included |
| 43–49 | 15+ E2E journeys, accessibility and stress test protocol | 16 Cypress journey cases scaffolded; full three-loan happy-path, browser/network stress and axe audit still need execution and expansion |
| 50 | Submission protocol | Final repository, documentation and test evidence must be prepared by the candidate |

## Explicit limitations (not represented as completed)

- All verification and final submission are local simulations; no NSDL, UIDAI, CIBIL, Equifax, lender, email/SMS or upload API is connected.
- The PIN dataset is an assessment fixture and is not an authoritative postal directory.
- The e-signature is a PNG drawing, not a legally authenticated Aadhaar eSign/DSC transaction.
- Cross-device resume, true server-side encryption/key management, multi-tab conflict resolution, upload malware scanning, server-side validation and audit logging require a backend.
- Accessibility, Lighthouse, 80%+ test coverage, browser matrix and performance targets require running the audits; they are not claimed as measured.
- The PDF's 40-commit and feature-branch requirements cannot be fabricated. Build the Git history incrementally using the 15-day plan.

## Verification run

- `npm run build`: passed after the address validation update.
- `npm test`: passed, 8 unit tests. Added coverage for rejecting a state that conflicts with a supported PIN code and accepting the matching state.
- `npx cypress run --config baseUrl=http://127.0.0.1:5174`: passed, 16/16 existing journeys. The Cypress config was changed to ESM `.mjs` so Cypress loads correctly in this ESM project. Several current cases are smoke checks rather than the required complete three-product loan journeys, so passing this suite does not satisfy all PDF E2E coverage requirements.
- `npm run lint`: not clean. ESLint reports existing source and test violations; the generated `dist/` bundle is now excluded from linting so generated minified files do not inflate the report.
- WCAG/axe, Lighthouse, browser matrix, network interruption, multi-tab, 200% zoom and upload stress protocols remain unmeasured.
- This workspace has no `.git` repository metadata, so branch and commit-history requirements cannot be verified here.
