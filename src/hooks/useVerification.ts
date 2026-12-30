import { useState } from 'react';
import { isValidAadhaar, validatePan } from '../utils/validators';

export function useVerification() { const [status, setStatus] = useState<'idle'|'verifying'|'verified'|'failed'>('idle'); const [message, setMessage] = useState(''); async function verify(type:'pan'|'aadhaar', value:string, loanType = 'personal') { setStatus('verifying'); setMessage(''); await new Promise((resolve) => window.setTimeout(resolve, 1500)); const error = type === 'pan' ? validatePan(value, loanType) : (isValidAadhaar(value) ? '' : 'Aadhaar must be 12 digits and pass the Verhoeff checksum.'); setStatus(error ? 'failed' : 'verified'); setMessage(error || 'Verification successful (simulated).'); return !error; } return { status, message, verify }; }
