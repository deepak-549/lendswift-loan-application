import { useState } from 'react'; import type { UseFormRegister, FieldErrors } from 'react-hook-form'; import type { ApplicationData } from '../../../types/application'; import Field from '../../../components/common/Field'; import SelectField from '../../../components/common/SelectField';

export default function Step2Personal({ register, errors }: {register:UseFormRegister<ApplicationData>;errors:FieldErrors<ApplicationData>}) {
  const [emailStatus, setEmailStatus] = useState(''); const [mobileStatus, setMobileStatus] = useState(''); async function simulate(setStatus:(value:string)=>void, label:string) { setStatus('Sending…'); await new Promise((resolve) => window.setTimeout(resolve, 1200)); setStatus(`${label} verified (demo).`); } return (
    <div className="step-content">
      <div className="step-intro">
        <span className="eyebrow">STEP 02 · PERSONAL INFORMATION</span>
        <h2>Tell us about yourself</h2>
        <p>Enter your details exactly as they appear on your official documents.</p>
      </div>
      <div className="form-grid">
        <Field label="Full name (as per PAN)" required autoComplete="name" {...register('fullName')} error={errors.fullName?.message} />
        <Field label="Date of birth" required type="date" {...register('dob')} error={errors.dob?.message} />
        <SelectField label="Gender" required {...register('gender')} options={['Male', 'Female', 'Other'].map((v) => ({ label: v, value: v }))} error={errors.gender?.message} />
        <SelectField label="Marital status" required {...register('maritalStatus')} options={['Single', 'Married', 'Divorced', 'Widowed'].map((v) => ({ label: v, value: v }))} error={errors.maritalStatus?.message} />
        <Field label="Father's name" required {...register('fatherName')} error={errors.fatherName?.message} />
        <Field label="Mother's name" required {...register('motherName')} error={errors.motherName?.message} />
        <div className="field">
          <Field label="Email address" required type="email" autoComplete="email" {...register('email')} error={errors.email?.message} />
          <button type="button" className="button button-outline" onClick={() => void simulate(setEmailStatus, 'Email')}>Send verification link</button>
          {emailStatus && <small className="success-text" role="status">{emailStatus}</small>}
        </div>
        <div className="field">
          <Field label="Mobile number" required type="tel" inputMode="numeric" maxLength={10} autoComplete="tel" {...register('mobile')} error={errors.mobile?.message} />
          <button type="button" className="button button-outline" onClick={() => void simulate(setMobileStatus, 'Mobile OTP')}>Send OTP</button>
          {mobileStatus && <small className="success-text" role="status">{mobileStatus}</small>}
        </div>
        <Field label="Alternate mobile (optional)" type="tel" maxLength={10} {...register('alternateMobile')} error={errors.alternateMobile?.message} />
      </div>
    </div>
  );
}
