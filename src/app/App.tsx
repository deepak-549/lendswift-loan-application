import {
  lazy, Suspense, useEffect, useMemo, useRef, useState,
} from 'react';
import {
  useForm, type Path, type FieldErrors, type UseFormRegister,
} from 'react-hook-form';
import {
  ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck, WalletCards,
} from 'lucide-react';
import type { ApplicationData } from '../types/application';
import { INITIAL_DATA } from '../types/application';
import { validateStep } from '../features/application/schemas/applicationSchema';
import { shouldShowCoApplicant } from '../utils/validators';
import ProgressBar from '../components/common/ProgressBar';
import { useAutoSave, DRAFT_KEYS, getStorageKey } from '../hooks/useAutoSave';
import { decryptDraft } from '../lib/crypto';

const Step1 = lazy(() => import('../features/application/steps/Step1Loan'));
const Step2 = lazy(() => import('../features/application/steps/Step2Personal'));
const Step3 = lazy(() => import('../features/application/steps/Step3Kyc'));
const Step4 = lazy(() => import('../features/application/steps/Step4Address'));
const Step5 = lazy(() => import('../features/application/steps/Step5Employment'));
const Step6 = lazy(() => import('../features/application/steps/Step6CoApplicant'));
const Step7 = lazy(() => import('../features/application/steps/Step7Documents'));
const Step8 = lazy(() => import('../features/application/steps/Step8Review'));
const STEP_DEFS = [{ id: 1, title: 'Loan type' }, { id: 2, title: 'Personal' }, { id: 3, title: 'KYC' }, { id: 4, title: 'Address' }, { id: 5, title: 'Income' }, { id: 6, title: 'Co-applicant' }, { id: 7, title: 'Documents' }, { id: 8, title: 'Review' }];
interface Draft {version:string;timestamp:number;step:number;loanType:string;data:ApplicationData;}
export default function App() {
  const form = useForm<ApplicationData>({ defaultValues: INITIAL_DATA, mode: 'onBlur', shouldUnregister: false }); const {
    register, watch, getValues, setValue, setError, clearErrors, handleSubmit, formState: { errors },
  } = form; const data = watch() as ApplicationData; const [step, setStep] = useState(1); const [draft, setDraft] = useState<Draft|null>(null); const [showResume, setShowResume] = useState(false); const [submitted, setSubmitted] = useState(false); const [reference, setReference] = useState(''); const [submitBusy, setSubmitBusy] = useState(false); const [toast, setToast] = useState(''); const previousEmployment = useRef(data.employmentType);
  const visibleSteps = useMemo(() => STEP_DEFS.filter((s) => s.id !== 6 || shouldShowCoApplicant(data.loanType, data.loanAmount)), [data.loanType, data.loanAmount]);
  const { savedAt } = useAutoSave(data, step, !submitted, 30000);
  useEffect(() => { if (savedAt) { setToast(`Draft saved at ${savedAt.toLocaleTimeString()}`); const id = window.setTimeout(() => setToast(''), 2200); return () => window.clearTimeout(id); } return undefined; }, [savedAt]);
  useEffect(() => { let active = true; async function checkDraft() { const candidates:Draft[] = []; for (const key of DRAFT_KEYS) { const raw = localStorage.getItem(key); if (!raw) continue; try { const saved = await decryptDraft<Draft>(raw); if (Date.now() - saved.timestamp > 72 * 60 * 60 * 1000 || saved.version !== '1.0' || !saved.data) { localStorage.removeItem(key); continue; }candidates.push(saved); } catch { localStorage.removeItem(key); } } if (active && candidates.length) { candidates.sort((a, b) => b.timestamp - a.timestamp); setDraft(candidates[0]); setShowResume(true); } } void checkDraft(); return () => { active = false; }; }, []);
  useEffect(() => { const timer = window.setTimeout(() => { const first = document.querySelector<HTMLElement>('.step-content input:not([type=hidden]):not([type=file]):not(:disabled), .step-content select:not(:disabled), .step-content textarea:not(:disabled), .step-content button:not(:disabled)'); first?.focus(); }, 80); return () => window.clearTimeout(timer); }, [step]);
  useEffect(() => { if (data.maritalStatus === 'Married' && !data.coApplicantRelationship)setValue('coApplicantRelationship', 'Spouse'); }, [data.maritalStatus, data.coApplicantRelationship, setValue]);
  useEffect(() => { if (!shouldShowCoApplicant(data.loanType, data.loanAmount)) { setValue('coApplicantName', ''); setValue('coApplicantRelationship', ''); setValue('coApplicantPan', ''); setValue('coApplicantPanVerified', false); setValue('coApplicantIncome', 0); setValue('coApplicantConsent', false); } }, [data.loanType, data.loanAmount, setValue]);
  useEffect(() => { const previous = previousEmployment.current; if (previous !== data.employmentType) { if (previous === 'salaried') { setValue('companyName', ''); setValue('designation', ''); setValue('monthlySalary', 0); setValue('documents', { ...getValues('documents'), salarySlips: [] }); } else { setValue('businessName', ''); setValue('businessType', ''); setValue('annualTurnover', 0); setValue('yearsInBusiness', 0); setValue('monthlyIncome', 0); setValue('gstNumber', ''); setValue('officeAddress', ''); setValue('documents', { ...getValues('documents'), itr: [] }); }previousEmployment.current = data.employmentType; } }, [data.employmentType, setValue, getValues]);
  function resumeDraft() { if (!draft) return; form.reset(draft.data); const resumeSteps = STEP_DEFS.filter((s) => s.id !== 6 || shouldShowCoApplicant(draft.data.loanType, draft.data.loanAmount)); setStep(resumeSteps.some((s) => s.id === draft.step) ? draft.step : 1); setShowResume(false); setDraft(null); }
  function startFresh() { DRAFT_KEYS.forEach((key) => localStorage.removeItem(key)); form.reset(INITIAL_DATA); setStep(1); setShowResume(false); setDraft(null); }
  function goToStep(id:number) { const index = visibleSteps.findIndex((s) => s.id === id); if (index >= 0) { setStep(id); clearErrors(); } }
  function next() { const issues = validateStep(step, getValues()); clearErrors(); if (issues.length) { issues.forEach((issue) => setError(issue.path as Path<ApplicationData>, { type: 'manual', message: issue.message })); const first = issues[0].path; window.setTimeout(() => document.getElementById(first)?.focus(), 0); return; } const currentIndex = visibleSteps.findIndex((s) => s.id === step); if (currentIndex < visibleSteps.length - 1)setStep(visibleSteps[currentIndex + 1].id); }
  function previous() { const currentIndex = visibleSteps.findIndex((s) => s.id === step); if (currentIndex > 0)setStep(visibleSteps[currentIndex - 1].id); }
  async function submit() { const issues = validateStep(8, getValues()); if (issues.length) { issues.forEach((issue) => setError(issue.path as Path<ApplicationData>, { type: 'manual', message: issue.message })); return; }setSubmitBusy(true); await new Promise((resolve) => window.setTimeout(resolve, 650)); setReference(`LS-${crypto.randomUUID().slice(0, 8).toUpperCase()}`); setSubmitBusy(false); setSubmitted(true); localStorage.removeItem(getStorageKey(data.loanType)); }
  const stepErrors = Object.keys(errors).map((k) => k); const canSubmit = Object.values(data.consents).every(Boolean) && validateStep(7, data).length === 0 && validateStep(8, data).length === 0;
  const stepContent = () => { switch (step) { case 1: return <Step1 register={register} errors={errors as FieldErrors<ApplicationData>} loanType={data.loanType} />; case 2: return <Step2 register={register} errors={errors as FieldErrors<ApplicationData>} />; case 3: return <Step3 register={register} errors={errors as FieldErrors<ApplicationData>} setValue={setValue} loanType={data.loanType} pan={data.pan} aadhaar={data.aadhaar} panVerified={data.panVerified} aadhaarVerified={data.aadhaarVerified} />; case 4: return <Step4 register={register} errors={errors as FieldErrors<ApplicationData>} setValue={setValue} watch={watch} />; case 5: return <Step5 register={register} errors={errors as FieldErrors<ApplicationData>} employmentType={data.employmentType} loanType={data.loanType} />; case 6: return <Step6 register={register} errors={errors as FieldErrors<ApplicationData>} maritalStatus={data.maritalStatus} pan={data.coApplicantPan} panVerified={data.coApplicantPanVerified} setValue={setValue} loanType={data.loanType} />; case 7: return <Step7 data={data} setValue={setValue} errorMessages={validateStep(7, data).map((issue) => issue.path)} />; case 8: return <Step8 data={data} onEdit={goToStep} register={register as UseFormRegister<ApplicationData>} errors={stepErrors} />; default: return null; } };
  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="LendSwift home">
          <span className="brand-mark"><WalletCards size={22} /></span>
          <span>
            Lend
            <span>Swift</span>
            <small>FINANCIAL SERVICES</small>
          </span>
        </a>
        <div className="topbar-right">
          <span className="secure-label">
            <ShieldCheck size={15} />
            {' '}
            Secure application
          </span>
          <span className="help-link">
            Need help?
            <a href="mailto:support@lendswift.example">Contact us</a>
          </span>
        </div>
      </header>
      <main id="top" className="main-layout">
        <aside className="sidebar">
          <div className="sidebar-content">
            <span className="eyebrow light">YOUR FINANCIAL JOURNEY</span>
            <h1>A simpler way to move forward.</h1>
            <p>Apply for a loan in a few guided steps. Your progress is saved automatically on this device.</p>
            <div className="sidebar-stat">
              <strong>8</strong>
              <span>
                guided steps
<br />
                to your application
              </span>
            </div>
            <div className="sidebar-foot">
              <ShieldCheck size={18} />
              <span>Your information is protected with encrypted local draft storage in this demo.</span>
            </div>
          </div>
          <div className="sidebar-decoration" aria-hidden="true" />
        </aside>
        <section className="workspace">
          <div className="workspace-inner">
            <div className="workspace-heading">
              <div>
                <span className="eyebrow">LENDSWIFT · LOAN APPLICATION</span>
                <h2>Let's get started</h2>
              </div>
              <span className="draft-status">
                <span className="status-dot" />
                {savedAt ? 'Saved just now' : 'Auto-save enabled'}
              </span>
            </div>
            <ProgressBar step={visibleSteps.findIndex((s) => s.id === step) + 1} steps={visibleSteps.map((item, index) => ({ ...item, id: index + 1 }))} />
            <div className="form-card">
              <div className="step-heading-row">
                <h2 tabIndex={-1}>{STEP_DEFS.find((s) => s.id === step)?.title}</h2>
                <span>
                  Step{visibleSteps.findIndex((s) => s.id === step) + 1}
                  {' '}
                  of{visibleSteps.length}
                </span>
              </div>
              <form onSubmit={(e) => e.preventDefault()} noValidate>
                <Suspense fallback={<div className="loading-state">Preparing this step…</div>}>{stepContent()}</Suspense>
                <div className="form-footer">
                  <button type="button" className="button button-quiet" onClick={previous} disabled={visibleSteps[0].id === step}>
    <ArrowLeft size={16} />
{' '}
Previous
</button>
                  <div className="footer-right">
  <button type="button" className="button button-outline" onClick={() => { const issues = validateStep(step, getValues()); if (!issues.length) { setToast('Your progress will be saved automatically.'); window.setTimeout(() => setToast(''), 2000); } else setToast('Complete the required fields to continue.'); }}>Save draft</button>
{step === 8 ? <button type="button" className="button button-primary" onClick={() => void handleSubmit(submit)()} disabled={submitBusy || !canSubmit}>
{submitBusy?'Submitting…':'Submit application'} 
{' '}
<CheckCircle2 size={17}/>
</button> : <button type="button" className="button button-primary" onClick={next}>
Continue<ArrowRight size={17} /></button>}
</div>
                </div>
              </form>
            </div>
            <p className="workspace-legal">By continuing, you agree that your information may be used to assess this application. This demo does not submit data to a lender.</p>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <span>© 2026 LendSwift Financial Services · Demo experience</span>
        <span>Privacy · Terms · Grievance redressal</span>
      </footer>
      {toast && <div className="toast" role="status">{toast}</div>}
      {showResume && (
      <div className="modal-backdrop" role="presentation">
        <section className="modal" role="dialog" aria-modal="true" aria-labelledby="resume-title">
          <span className="modal-icon"><ShieldCheck /></span>
          <h2 id="resume-title">Welcome back</h2>
          <p>
            You have a saved
            {draft?.loanType}
            {' '}
            loan application from
            {draft ? new Date(draft.timestamp).toLocaleString() : ''}
            . Would you like to continue where you left off?
          </p>
          <button className="button button-primary full" onClick={resumeDraft}>Resume application</button>
          <button className="button button-quiet full" onClick={startFresh}>Start a new application</button>
        </section>
      </div>
      )}
      {submitted && (
      <div className="modal-backdrop">
        <section className="modal success-modal" role="dialog" aria-modal="true" aria-labelledby="success-title">
          <span className="success-icon"><CheckCircle2 size={32} /></span>
          <h2 id="success-title">Application submitted!</h2>
          <p>Your demo application has been received successfully.</p>
          <div className="reference-box">
            <small>APPLICATION REFERENCE</small>
            <strong>{reference}</strong>
          </div>
          <p className="hint">This is a client-side simulation. No loan application or identity data has been sent to a lender.</p>
          <button className="button button-primary full" onClick={() => { setSubmitted(false); form.reset(INITIAL_DATA); setStep(1); }}>Start another application</button>
        </section>
      </div>
      )}
    </div>
  );
}
