import { useState } from 'react'; import type { UseFormRegister, FieldErrors, UseFormSetValue } from 'react-hook-form'; import type { ApplicationData } from '../../../types/application'; import Field from '../../../components/common/Field'; import { useVerification } from '../../../hooks/useVerification';

interface Props{register:UseFormRegister<ApplicationData>;errors:FieldErrors<ApplicationData>;setValue:UseFormSetValue<ApplicationData>;loanType:ApplicationData['loanType'];pan:string;aadhaar:string;panVerified:boolean;aadhaarVerified:boolean;}
export default function Step3Kyc({
  register, errors, setValue, loanType, pan, aadhaar, panVerified, aadhaarVerified,
}:Props) {
  const panCheck = useVerification(); const aadhaarCheck = useVerification(); const [showPan, setShowPan] = useState(false); const [showAadhaar, setShowAadhaar] = useState(false); async function verifyPan() { const ok = await panCheck.verify('pan', pan, loanType); setValue('panVerified', ok, { shouldValidate: true }); } async function verifyAadhaar() { const ok = await aadhaarCheck.verify('aadhaar', aadhaar); setValue('aadhaarVerified', ok, { shouldValidate: true }); } return (
    <div className="step-content">
      <div className="step-intro">
        <span className="eyebrow">STEP 03 · IDENTITY VERIFICATION</span>
        <h2>Verify your identity</h2>
        <p>We use simulated verification for this demonstration. No government database is contacted.</p>
      </div>
      <div className="verification-card">
        <div className="verification-row">
          <Field label="PAN number" required autoComplete="off" maxLength={10} style={{ textTransform: 'uppercase' }} type={showPan ? 'text' : 'password'} {...register('pan', { onChange: () => setValue('panVerified', false) })} error={errors.pan?.message} hint="Format: AAAAA9999A" />
          <button type="button" className="button button-quiet" onClick={() => setShowPan(!showPan)}>{showPan ? 'Hide' : 'Show'}</button>
          <button type="button" className="button button-outline" onClick={verifyPan} disabled={!pan || panCheck.status === 'verifying'}>{panCheck.status === 'verifying' ? 'Verifying…' : 'Verify PAN'}</button>
        </div>
        {panCheck.message && <p className={panVerified ? 'success-text' : 'error'} role="status">{panCheck.message}</p>}
        {panVerified && <span className="verified-badge">✓ PAN verified</span>}
      </div>
      <div className="verification-card">
        <div className="verification-row">
          <Field label="Aadhaar number" required inputMode="numeric" maxLength={12} type={showAadhaar ? 'text' : 'password'} {...register('aadhaar', { onChange: () => setValue('aadhaarVerified', false) })} error={errors.aadhaar?.message} hint="12 digits · Verhoeff checksum validation" />
          <button type="button" className="button button-quiet" onClick={() => setShowAadhaar(!showAadhaar)}>{showAadhaar ? 'Hide' : 'Show'}</button>
          <button type="button" className="button button-outline" onClick={verifyAadhaar} disabled={!aadhaar || aadhaarCheck.status === 'verifying'}>{aadhaarCheck.status === 'verifying' ? 'Verifying…' : 'Verify Aadhaar'}</button>
        </div>
        {aadhaarCheck.message && <p className={aadhaarVerified ? 'success-text' : 'error'} role="status">{aadhaarCheck.message}</p>}
        {aadhaarVerified && <span className="verified-badge">✓ Aadhaar verified</span>}
      </div>
      <label className="check-row">
        <input type="checkbox" {...register('aadhaarConsent')} />
        {' '}
        I voluntarily consent to the simulated Aadhaar verification for this application.
        {' '}
        <span>*</span>
      </label>
      {errors.aadhaarConsent && <p className="error" role="alert">{errors.aadhaarConsent.message}</p>}
      <div className="form-grid">
        <Field label="Voter ID (optional)" maxLength={10} {...register('voterId')} error={errors.voterId?.message} />
        {loanType === 'home' && <Field label="Passport number (optional)" {...register('passport')} error={errors.passport?.message} />}
      </div>
      <div className="warning-note">Demo only: PAN/Aadhaar checks validate format and checksum with a simulated 1.5-second response. Do not enter real identity numbers into a public demo.</div>
    </div>
  );
}
