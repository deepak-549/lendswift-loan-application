import type { UseFormRegister } from 'react-hook-form';
import type { ApplicationData } from '../../../types/application'; import { calculateLoan, formatINR } from '../../../utils/format'; import { shouldShowCoApplicant } from '../../../utils/validators';

interface Props{data:ApplicationData;onEdit:(step:number)=>void;register:UseFormRegister<ApplicationData>;errors:string[];}
export default function Step8Review({
  data, onEdit, register, errors,
}:Props) {
  const loan = calculateLoan(data.loanAmount, data.tenure, data.loanType); const income = (data.employmentType === 'salaried' ? data.monthlySalary : data.employmentType === 'business-owner' ? data.annualTurnover / 12 : data.monthlyIncome) + (shouldShowCoApplicant(data.loanType, data.loanAmount) ? data.coApplicantIncome || 0 : 0); const disposableIncome = income - (data.address.residenceType === 'Rented' ? data.address.rentAmount : 0); const ratio = disposableIncome > 0 ? loan.emi / disposableIncome : income > 0 ? Number.POSITIVE_INFINITY : 0; const incomeDigits = String(Math.round(data.employmentType === 'salaried' ? data.monthlySalary : data.employmentType === 'business-owner' ? data.annualTurnover / 12 : data.monthlyIncome)); const maskedIncome = `₹${'•'.repeat(Math.max(0, incomeDigits.length - 4))}${incomeDigits.slice(-4)}`; const sections = [{ step: 1, title: 'Loan details', value: `${data.loanType} · ${formatINR(data.loanAmount)} · ${data.tenure} months` }, { step: 2, title: 'Personal information', value: `${data.fullName || 'Not provided'} · ${data.email || 'No email'}` }, { step: 3, title: 'Identity verification', value: `PAN ${data.panVerified ? 'verified' : 'pending'} · Aadhaar ${data.aadhaarVerified ? 'verified' : 'pending'}` }, { step: 4, title: 'Address', value: `${data.address.city || 'City pending'}, ${data.address.state || 'State pending'}` }, { step: 5, title: 'Employment & income', value: `${data.employmentType} · ${maskedIncome}/month` }, ...(data.loanType === 'home' || (data.loanType === 'personal' && data.loanAmount > 500000) || (data.loanType === 'business' && data.loanAmount > 2000000) ? [{ step: 6, title: 'Co-applicant', value: data.coApplicantName || 'Not provided' }] : []), { step: 7, title: 'Documents & signature', value: `${Object.values(data.documents).reduce((n, files) => n + files.length, 0)} uploaded · ${data.signature ? 'Signature captured' : 'Signature missing'}` }]; const consentFields:[keyof ApplicationData['consents'], string][] = [['accuracy', 'I confirm that all information provided is accurate.'], ['creditCheck', 'I authorise LendSwift to check my credit score via CIBIL / Equifax.'], ['terms', 'I agree to the Terms and Conditions.'], ['communications', 'I consent to receive communications regarding this application.']]; return (
    <div className="step-content">
      <div className="step-intro">
        <span className="eyebrow">STEP 08 · REVIEW & SUBMIT</span>
        <h2>Review your application</h2>
        <p>Check your details and estimated loan terms before submitting.</p>
      </div>
      <div className="summary-card">
        <div>
          <span>Estimated monthly EMI</span>
          <strong>{formatINR(loan.emi)}</strong>
        </div>
        <div className="summary-metrics">
          <div>
            <small>Interest rate</small>
            <b>
              {loan.annualRate}
              % p.a.
            </b>
          </div>
          <div>
            <small>Total cost of borrowing</small>
            <b>{formatINR(loan.totalInterest)}</b>
          </div>
          <div>
            <small>Processing fee</small>
            <b>{formatINR(loan.processingFee)}</b>
          </div>
          <div>
            <small>Total repayment</small>
            <b>{formatINR(loan.totalRepayment + loan.processingFee)}</b>
          </div>
        </div>
      </div>
      {income > 0 && (
      <div className={ratio > 0.5 ? 'warning-note' : 'success-note'}>
        EMI to monthly income ratio:
        {(ratio * 100).toFixed(1)}
        %
        {ratio > 0.5 ? '— above the 50% guideline. Review affordability before proceeding.' : '— within the 50% guideline.'}
      </div>
      )}
      {ratio > 0.5 && (
      <label className="check-row">
        <input type="checkbox" {...register('affordabilityConsent')} />
        {' '}
        I understand the estimated EMI exceeds 50% of the combined monthly income and request that the application proceed for lender assessment.
      </label>
      )}
      <div className="review-list">
        {sections.map((s) => (
          <div className="review-row" key={s.step}>
            <div>
              <strong>{s.title}</strong>
              <span>{s.value}</span>
            </div>
            <button type="button" className="text-button" onClick={() => onEdit(s.step)}>Edit</button>
          </div>
        ))}
      </div>
      <div className="consent-panel">
        <h3>Required consents</h3>
        {consentFields.map(([key, label]) => (
          <label className="check-row" key={key}>
            <input type="checkbox" {...register(`consents.${key}`)} />
            {label}
            {' '}
            *
          </label>
        ))}
        {errors.length > 0 && <p className="error" role="alert">Please complete all required acknowledgements and consents.</p>}
      </div>
      {data.signature && (
      <div className="signature-review">
        <strong>Your e-signature</strong>
        <img src={data.signature} alt="Applicant e-signature" />
      </div>
      )}
      <div className="disclosure">
        <strong>Important information</strong>
        <p>This is an indicative pre-approval estimate only, not a loan offer or sanction. Final eligibility, rate, fees and Key Fact Statement (KFS) are subject to lender verification. The lender's exact cooling-off period and exit conditions must be disclosed in the Key Fact Statement (KFS) before acceptance. Review the cooling-off period and grievance redressal information before accepting any actual loan offer.</p>
        <p>Grievance officer: Demo Grievance Desk · grievance@lendswift.example · RBI Integrated Ombudsman Scheme information is available on the RBI website.</p>
      </div>
    </div>
  );
}
