import type { UseFormRegister, FieldErrors, UseFormSetValue } from 'react-hook-form';
import { useVerification } from '../../../hooks/useVerification';
import type { ApplicationData } from '../../../types/application'; import Field from '../../../components/common/Field'; import SelectField from '../../../components/common/SelectField';

export default function Step6CoApplicant({
  register, errors, maritalStatus, pan, panVerified, setValue, loanType,
}: {register:UseFormRegister<ApplicationData>;errors:FieldErrors<ApplicationData>;maritalStatus:string;pan:string;panVerified:boolean;setValue:UseFormSetValue<ApplicationData>;loanType:ApplicationData['loanType']}) {
  const verification = useVerification(); async function verify() { const ok = await verification.verify('pan', pan, loanType); setValue('coApplicantPanVerified', ok, { shouldValidate: true }); } return (
    <div className="step-content">
      <div className="step-intro">
        <span className="eyebrow">STEP 06 · CO-APPLICANT</span>
        <h2>Let's add your co-applicant</h2>
        <p>A co-applicant may strengthen your application. This step is required based on your loan selection.</p>
      </div>
      <div className="info-note">For married applicants, spouse is suggested as the relationship. Combined income is considered for the affordability estimate.</div>
      <div className="form-grid">
        <Field label="Co-applicant full name" required {...register('coApplicantName')} error={errors.coApplicantName?.message} />
        <SelectField label="Relationship" required {...register('coApplicantRelationship')} options={['Spouse', 'Parent', 'Sibling', 'Business Partner'].map((v) => ({ label: v, value: v }))} error={errors.coApplicantRelationship?.message} />
        <div className="field">
          <Field label="Co-applicant PAN" type="password" autoComplete="off" maxLength={10} {...register('coApplicantPan', { onChange: () => setValue('coApplicantPanVerified', false) })} error={errors.coApplicantPan?.message} />
          <button type="button" className="button button-outline" onClick={verify} disabled={!pan || verification.status === 'verifying'}>{verification.status === 'verifying' ? 'Verifying…' : 'Verify co-applicant PAN'}</button>
          {panVerified && <span className="verified-badge">✓ PAN verified</span>}
          {verification.message && <p className={panVerified ? 'success-text' : 'error'} role="status">{verification.message}</p>}
        </div>
        <Field label="Co-applicant monthly income" required type="password" inputMode="numeric" autoComplete="off" prefix="₹" {...register('coApplicantIncome', { valueAsNumber: true })} />
      </div>
      {maritalStatus === 'Married' && <p className="hint">You selected Married. Spouse is a suitable relationship option.</p>}
      <label className="check-row">
        <input type="checkbox" {...register('coApplicantConsent')} />
        {' '}
        I confirm that the co-applicant has reviewed and consented to sharing these details. *
      </label>
      {errors.coApplicantConsent && <p className="error">{errors.coApplicantConsent.message}</p>}
    </div>
  );
}
