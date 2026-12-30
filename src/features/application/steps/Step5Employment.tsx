import type { UseFormRegister, FieldErrors } from 'react-hook-form'; import type { ApplicationData } from '../../../types/application'; import Field from '../../../components/common/Field'; import SelectField from '../../../components/common/SelectField';

interface Props{register:UseFormRegister<ApplicationData>;errors:FieldErrors<ApplicationData>;employmentType:ApplicationData['employmentType'];loanType:ApplicationData['loanType'];}
export default function Step5Employment({
  register, errors, employmentType, loanType,
}:Props) {
  return (
    <div className="step-content">
      <div className="step-intro">
        <span className="eyebrow">STEP 05 · EMPLOYMENT & INCOME</span>
        <h2>How do you earn?</h2>
        <p>Your income details help us estimate a comfortable repayment amount.</p>
      </div>
      <div className="field">
        <label>Employment type *</label>
        <div className="choice-row">
          {(['salaried', 'self-employed', 'business-owner'] as const).map((v) => (
            <label key={v} className="choice">
              <input type="radio" value={v} {...register('employmentType')} />
              {v === 'salaried' ? 'Salaried' : v === 'self-employed' ? 'Self-employed' : 'Business owner'}
            </label>
          ))}
        </div>
        {errors.employmentType && <p className="error">{errors.employmentType.message}</p>}
      </div>
      {employmentType === 'salaried' ? (
        <div className="form-grid">
          <Field label="Company name" required {...register('companyName')} error={errors.companyName?.message} />
          <Field label="Designation" required {...register('designation')} error={errors.designation?.message} />
          <Field label="Monthly net salary" required type="number" min={0} inputMode="numeric" autoComplete="off" prefix="₹" {...register('monthlySalary', { valueAsNumber: true })} error={errors.monthlySalary?.message} />
          <Field label="Years of experience" required type="number" min={0} max={50} {...register('yearsExperience', { valueAsNumber: true })} error={errors.yearsExperience?.message} />
        </div>
      ) : (
        <div className="form-grid">
          <Field label="Business name" required {...register('businessName')} error={errors.businessName?.message} />
          <SelectField label="Business type" required {...register('businessType')} options={['Sole proprietorship', 'Partnership', 'Private limited', 'LLP', 'Other'].map((v) => ({ label: v, value: v }))} error={errors.businessType?.message} />
          <Field label="Annual turnover" required type="password" inputMode="numeric" autoComplete="off" prefix="₹" {...register('annualTurnover', { valueAsNumber: true })} error={errors.annualTurnover?.message} />
          <Field label="Years in business" required type="number" {...register('yearsInBusiness', { valueAsNumber: true })} error={errors.yearsInBusiness?.message} />
          {employmentType === 'self-employed' && <Field label="Monthly income" required type="password" inputMode="numeric" autoComplete="off" prefix="₹" {...register('monthlyIncome', { valueAsNumber: true })} error={errors.monthlyIncome?.message} />}
          {employmentType === 'business-owner' && <Field label="GST number" required maxLength={15} {...register('gstNumber')} error={errors.gstNumber?.message} />}
          <Field label="Office / business address" required {...register('officeAddress')} error={errors.officeAddress?.message} />
          <Field label="Years of experience" required type="number" {...register('yearsExperience', { valueAsNumber: true })} error={errors.yearsExperience?.message} />
        </div>
      )}
      {loanType === 'business' && <p className="info-note">Business loans require Self-employed or Business owner as the employment type.</p>}
    </div>
  );
}
