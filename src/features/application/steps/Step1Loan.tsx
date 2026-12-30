import type { UseFormRegister, FieldErrors } from 'react-hook-form'; import type { ApplicationData } from '../../../types/application'; import Field from '../../../components/common/Field'; import SelectField from '../../../components/common/SelectField'; import { getLoanLimits } from '../../../utils/validators';

interface Props{register:UseFormRegister<ApplicationData>;errors:FieldErrors<ApplicationData>;loanType:ApplicationData['loanType'];}
const purposes = { personal: ['Personal expenses', 'Medical emergency', 'Education', 'Travel', 'Debt consolidation'], home: ['Purchase a home', 'Home construction', 'Home renovation', 'Plot purchase'], business: ['Working capital', 'Equipment purchase', 'Business expansion', 'Inventory'] };
export default function Step1Loan({ register, errors, loanType }:Props) {
  const limits = getLoanLimits(loanType); return (
    <div className="step-content">
      <div className="step-intro">
        <span className="eyebrow">STEP 01 · LOAN DETAILS</span>
        <h2>What kind of loan do you need?</h2>
        <p>Choose a product and tell us a little about your borrowing needs.</p>
      </div>
      <div className="field">
        <label>
          Loan type
          <span>*</span>
        </label>
        <div className="loan-options">
          {(['personal', 'home', 'business'] as const).map((type) => (
            <label key={type} className={`loan-option ${loanType === type ? 'selected' : ''}`}>
              <input type="radio" value={type} {...register('loanType')} />
              <span className="loan-option-icon">{type === 'personal' ? '◈' : type === 'home' ? '⌂' : '▦'}</span>
              <strong>
                {type === 'personal' ? 'Personal' : type === 'home' ? 'Home' : 'Business'}
                {' '}
                loan
</strong>
              <small>{type === 'personal' ? 'Up to ₹10 lakh' : type === 'home' ? 'Up to ₹1 crore' : 'Up to ₹50 lakh'}</small>
            </label>
          ))}
        </div>
      </div>
      <div className="form-grid">
        <Field label="Loan amount" required type="number" min={limits.min} max={limits.max} prefix="₹" {...register('loanAmount', { valueAsNumber: true })} error={errors.loanAmount?.message} />
        <Field label="Tenure (months)" required type="number" min={limits.minTenure} max={limits.maxTenure} {...register('tenure', { valueAsNumber: true })} error={errors.tenure?.message} />
        <SelectField label="Loan purpose" required {...register('purpose')} options={purposes[loanType].map((v) => ({ label: v, value: v }))} error={errors.purpose?.message} />
        <Field label="Referral code (optional)" {...register('referralCode')} error={errors.referralCode?.message} hint="6–10 alphanumeric characters" />
      </div>
      <div className="info-note">
        Available amount:
        {limits.min.toLocaleString('en-IN')}
        {' '}
        –
        {limits.max.toLocaleString('en-IN')}
        {' '}
        · Tenure:
        {limits.minTenure}
        –
        {limits.maxTenure}
        {' '}
        months
      </div>
    </div>
  );
}
