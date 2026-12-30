import { describe, it, expect } from 'vitest'; import {
  isValidAadhaar, isValidMobile, shouldShowCoApplicant, validatePan, isValidGst,
} from './validators'; import { calculateLoan } from './format';
import { validateStep } from '../features/application/schemas/applicationSchema';
import { INITIAL_DATA } from '../types/application';

describe('loan domain validators', () => { it('validates mobile numbers', () => { expect(isValidMobile('9876543210')).toBe(true); expect(isValidMobile('1234567890')).toBe(false); }); it('validates PAN format and entity type', () => { expect(validatePan('ABCDE1234F', 'personal')).toContain('4th character'); expect(validatePan('ABCPD1234E', 'personal')).toBe(''); }); it('validates Aadhaar checksum', () => { expect(isValidAadhaar('234567890124')).toBe(true); expect(isValidAadhaar('234567890123')).toBe(false); expect(isValidAadhaar('123')).toBe(false); }); it('validates GSTIN shape', () => { expect(isValidGst('27ABCDE1234F1Z5')).toBe(true); expect(isValidGst('invalid')).toBe(false); }); it('applies strict co-applicant thresholds', () => { expect(shouldShowCoApplicant('personal', 500000)).toBe(false); expect(shouldShowCoApplicant('personal', 500001)).toBe(true); expect(shouldShowCoApplicant('home', 1)).toBe(true); }); it('calculates a positive reducing-balance EMI', () => { const result = calculateLoan(300000, 24, 'personal'); expect(result.emi).toBeGreaterThan(0); expect(result.processingFee).toBe(3000); }); });

describe('cross-step address validation', () => {
  const addressData = (state: string) => ({
    ...INITIAL_DATA,
    address: {
      ...INITIAL_DATA.address,
      line1: '12 Sample Road',
      pinCode: '411001',
      city: 'Pune',
      state,
      postOffice: 'Pune H.O',
      residenceType: 'Owned',
      yearsAtAddress: 2,
    },
  });

  it('rejects a state that conflicts with a supported PIN code', () => {
    expect(validateStep(4, addressData('Gujarat'))).toContainEqual(expect.objectContaining({
      path: 'address.state',
      message: expect.stringContaining('Maharashtra'),
    }));
  });

  it('accepts a state that matches the PIN code fixture', () => {
    expect(validateStep(4, addressData('Maharashtra'))
      .some((issue) => issue.path === 'address.state')).toBe(false);
  });
});
