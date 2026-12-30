import { useEffect } from 'react'; import type {
  UseFormRegister, FieldErrors, UseFormSetValue, UseFormWatch,
} from 'react-hook-form'; import type { ApplicationData } from '../../../types/application'; import Field from '../../../components/common/Field'; import SelectField from '../../../components/common/SelectField'; import { PIN_CODES } from '../../../data/pin-codes';

interface Props{register:UseFormRegister<ApplicationData>;errors:FieldErrors<ApplicationData>;setValue:UseFormSetValue<ApplicationData>;watch:UseFormWatch<ApplicationData>;}
export default function Step4Address({
  register, errors, setValue, watch,
}:Props) {
  const pin = watch('address.pinCode'); const same = watch('address.sameAsCurrent'); const residence = watch('address.residenceType'); const years = watch('address.yearsAtAddress'); const state = watch('address.state'); useEffect(() => { if (pin?.length === 6) { const match = PIN_CODES[pin]; if (match) { setValue('address.city', match.city); setValue('address.state', match.state); setValue('address.postOffice', match.postOffice); } } }, [pin, setValue]); function copyAddress(checked:boolean) { setValue('address.sameAsCurrent', checked); if (checked) { setValue('address.permanentLine1', watch('address.line1')); setValue('address.permanentLine2', watch('address.line2')); setValue('address.permanentPinCode', watch('address.pinCode')); setValue('address.permanentCity', watch('address.city')); setValue('address.permanentState', watch('address.state')); } } return (
    <div className="step-content">
      <div className="step-intro">
        <span className="eyebrow">STEP 04 · ADDRESS DETAILS</span>
        <h2>Where do you live?</h2>
        <p>Your address helps us determine service availability and documentation needs.</p>
      </div>
      <h3 className="subheading">Current address</h3>
      <div className="form-grid">
        <Field label="Address line 1" required {...register('address.line1')} error={errors.address?.line1?.message} />
        <Field label="Address line 2 (optional)" {...register('address.line2')} />
        <Field label="PIN code" required inputMode="numeric" maxLength={6} {...register('address.pinCode')} error={errors.address?.pinCode?.message} hint="Try 411001, 411014, 400001 or 110001" />
        <Field label="City" required {...register('address.city')} error={errors.address?.city?.message} />
        <Field label="State" required {...register('address.state')} error={errors.address?.state?.message} />
        <Field label="Post office" {...register('address.postOffice')} readOnly hint="Filled from PIN code lookup" />
        <SelectField label="Residence type" required {...register('address.residenceType')} options={['Owned', 'Rented', 'Company', 'Family'].map((v) => ({ label: v, value: v }))} error={errors.address?.residenceType?.message} />
        {residence === 'Rented' && <Field label="Monthly rent" type="number" prefix="₹" {...register('address.rentAmount', { valueAsNumber: true })} error={errors.address?.rentAmount?.message} />}
        <Field label="Years at current address" required type="number" min={0} max={50} {...register('address.yearsAtAddress', { valueAsNumber: true })} error={errors.address?.yearsAtAddress?.message} />
      </div>
      {years < 1 && <Field label="Previous address" {...register('address.previousAddress')} error={errors.address?.previousAddress?.message} />}
      {pin?.length === 6 && PIN_CODES[pin] && state && state !== PIN_CODES[pin].state && (
      <p className="warning-note">
        The selected state does not match the state mapped to this PIN code (
        {PIN_CODES[pin].state}
        ). Please review it.
      </p>
      )}
      {pin?.length === 6 && !PIN_CODES[pin] && <p className="warning-note">This PIN code is not in the demo lookup dataset. Try a sample PIN listed above.</p>}
      <label className="check-row">
        <input type="checkbox" checked={same} onChange={(e) => copyAddress(e.target.checked)} />
        {' '}
        Permanent address is same as current address
      </label>
      {!same && (
      <>
        <h3 className="subheading">Permanent address</h3>
        <div className="form-grid">
          <Field label="Address line 1" required {...register('address.permanentLine1')} error={errors.address?.permanentLine1?.message} />
          <Field label="Address line 2" {...register('address.permanentLine2')} />
          <Field label="PIN code" {...register('address.permanentPinCode')} />
          <Field label="City" required {...register('address.permanentCity')} />
          <Field label="State" required {...register('address.permanentState')} />
        </div>
      </>
      )}
    </div>
  );
}
