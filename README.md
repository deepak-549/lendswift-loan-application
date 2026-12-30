# LendSwift — Multi-step Loan Application

A React 18 + TypeScript implementation of the 50-page **Front-End Developer — Multi-Step Loan Application Form** brief. It is a front-end assessment/demo, not a connected lending product. PAN/Aadhaar verification, document upload, draft persistence and final submission are simulated locally.

## Features implemented

- Eight-step wizard with a registry-driven progress indicator and conditional co-applicant step.
- Personal, Home and Business loan products with type-specific amounts, tenure, purposes and employment/document rules.
- React Hook Form state management, field-level errors, cross-step validation and retained values when navigating backward.
- PAN format/entity validation and Aadhaar Verhoeff checksum validation with a 1.5-second simulated verification response.
- Indian address/PIN lookup demo dataset, residence-dependent rent field and current/permanent address copy behaviour.
- Salaried, Self-employed and Business Owner employment forms; GSTIN shape validation; affordability calculation.
- Drag/drop document upload, file type/size/count checks, image resizing/compression, image/PDF previews, removal and per-file size reporting.
- Mouse/touch signature capture with clear/export/review.
- AES-256-GCM encrypted local draft, 30-second debounce, schema version metadata, 72-hour expiry and resume/start-fresh prompt.
- Review page with loan estimate, EMI, processing fee, repayment, edit links and four separate consents.
- Responsive layout from 320px upward, keyboard focus styles, labelled controls, live errors and reduced-motion support.
- Vitest unit tests and a Cypress journey suite scaffold with 16 distinct journeys.

## Technology

React 18, Vite, TypeScript, Tailwind CSS, React Hook Form, Zod (domain schemas/validation), modular wizard architecture, React Dropzone, react-signature-canvas, Vitest and Cypress.

## Run locally

```bash
npm install
npm start
```

Open the URL printed by Vite (normally `http://localhost:5173`).

## Quality checks

```bash
npm run build
npm test
npm run lint
npm run dev
# In another terminal
npm run test:e2e
```

Cypress requires the Vite server to be running. `npm run test:e2e:open` opens the interactive runner.

## Demo data and verification

- PIN lookup includes a 100-entry demo lookup dataset covering all 28 states and 8 Union Territories (see `src/data/pin-codes.ts`). It is an assessment fixture, not an authoritative India Post directory; verify each mapping against an approved source before production use.
- PAN verification validates the format and entity character. For Personal/Home, only `P` is accepted; Business accepts `P`, `C`, or `F`.
- Aadhaar validation uses the Verhoeff checksum, not a live UIDAI lookup.
- Use synthetic test values only. Never enter real PAN, Aadhaar, bank, or financial data into a public demo.

## Security and production-readiness notes

This project demonstrates client-side engineering. A hard-coded passphrase-derived AES key cannot protect secrets against a user who controls the browser; LocalStorage is device-local and cannot support true mobile-to-desktop resume. Production must use authenticated server-side draft storage, user/session-scoped encryption key management, server-side validation, malware scanning, signed upload URLs, rate limiting, audit trails, consent versioning, idempotent submission and a legally approved e-sign provider. The PDF's suggestion to store base64 documents in LocalStorage is intentionally not used because it risks quota exhaustion and unnecessary PII retention. The current demo keeps file data in in-memory form state only.

The final submit action generates a client-side reference only; it does not send an application to a lender. The indicative EMI/rate/fee is a simulation, not a credit decision or Key Fact Statement. Cooling-off, grievance and KFS copy must be reviewed by legal/compliance before real use.

## Project structure

```text
src/
  app/                         Application shell and wizard orchestration
  components/common/           Reusable accessible controls, upload and signature
  components/layout/           Layout extension point
  data/                        Local PIN lookup sample data
  features/application/
    schemas/                   Cross-step/domain validation
    steps/                     Eight step components
  hooks/                       Auto-save and verification hooks
  lib/                         Web Crypto helpers
  types/                       Shared domain types/default state
  utils/                       Validators and EMI/formatting utilities
cypress/e2e/                   End-to-end user journeys
```

## Architecture decisions

See [ARCHITECTURE.md](docs/ARCHITECTURE.md) for the wizard/state design, validation dependency map, persistence lifecycle, file pipeline and production boundary.
