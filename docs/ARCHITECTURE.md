# Architecture notes

## 1. Wizard orchestration

`src/app/App.tsx` owns the React Hook Form instance and the active step. Each step is a focused component loaded with `React.lazy`. The visible step list is derived from the loan type and amount; Step 6 is inserted for all Home Loans, Personal Loans above ₹5,00,000, and Business Loans above ₹20,00,000. Navigation validates the current step before advancing. Previous navigation retains the shared form state.

## 2. Validation boundaries

`validateStep` is the step-level domain gate. It uses shared validators and current form state so dependencies can cross step boundaries. It covers loan limits/tenure, applicant age, KYC, address/PIN, employment conditional fields, co-applicant rules, mandatory documents, signature and separate final consents. Errors are mapped to React Hook Form field paths. Production should split the current function into composable Zod objects per step and use `z.discriminatedUnion` for employment/loan branches, as required in the assessment rubric.

## 3. Cross-step dependency map

| Source | Dependent behaviour |
|---|---|
| Loan type | Amount/tenure/purpose limits; Business employment restriction; Step 6; document requirements; indicative rate |
| Loan amount | Step 6 visibility; EMI and fee calculation |
| DOB + tenure | Age plus tenure cannot exceed 65 |
| Marital status | Spouse relationship suggestion for co-applicant |
| PAN verification | PAN copy upload becomes optional |
| Residence type | Rent field and affordability context |
| Employment type | Conditional income fields and salary-slip vs ITR requirement |
| Applicant/co-applicant income | EMI-to-income ratio |

## 4. Draft persistence lifecycle

`useAutoSave` waits 30 seconds after the latest state update, serializes the current form snapshot with `{ version, timestamp, step, loanType }`, encrypts it with AES-GCM through Web Crypto, then writes it to LocalStorage. On startup, the app decrypts and checks version/72-hour TTL before offering Resume or Start Fresh. Corrupt or expired drafts are deleted. A production implementation must replace the static demo passphrase with a user-specific key strategy and server-side storage for cross-device resume.

## 5. Document and signature pipeline

`DocumentUpload` uses React Dropzone. It enforces accepted formats, per-document size and count; image files are resized to at most 1200px wide and encoded as JPEG at quality 0.7, reducing quality to 0.3 if needed to reach 2MB. PDFs are not compressed. Images are previewed as thumbnails and PDFs as file cards. SignaturePad supports pointer/touch input through `react-signature-canvas`, clear, PNG export and review display. The demo deliberately does not persist document base64 data in LocalStorage.

## 6. EMI and indicative estimate

The calculation uses the reducing-balance EMI formula. Demo annual rates are Personal 10.5%, Home 8.5%, Business 14%; processing fee is 1%, capped at ₹25,000 and floored at ₹2,000. Values are indicative only and must never be presented as an offer or KFS.

## 7. Accessibility and performance

Inputs have labels and text errors; progress exposes ARIA progress semantics; step headings receive focus on transition; keyboard focus rings, touch-friendly controls, responsive breakpoints and reduced-motion support are included. Step chunks are lazy-loaded. Run Cypress/axe and manual screen-reader testing before claiming WCAG 2.1 AA conformance.

## 8. Production gaps to close

- Server APIs for customer identity, KYC, address, documents, eligibility, loan offers and idempotent final submission.
- A full India PIN code dataset / approved address autocomplete provider.
- Full Zod schemas and 80%+ measured line/branch coverage.
- Complete Cypress flows for all three loan types, every step error, upload edge cases, browser restart, offline/network recovery, keyboard and stress attacks.
- Secure server-side encrypted draft persistence, retention/deletion policy and cross-tab conflict handling.
- Malware scanning, MIME sniffing, signed URLs, content-security policy, audit logging and legal review of consent/e-sign disclosures.
