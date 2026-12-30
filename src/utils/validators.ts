const D = [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9], [1, 2, 3, 4, 0, 6, 7, 8, 9, 5], [2, 3, 4, 0, 1, 7, 8, 9, 5, 6], [3, 4, 0, 1, 2, 8, 9, 5, 6, 7], [4, 0, 1, 2, 3, 9, 5, 6, 7, 8], [5, 9, 8, 7, 6, 0, 4, 3, 2, 1], [6, 5, 9, 8, 7, 1, 0, 4, 3, 2], [7, 6, 5, 9, 8, 2, 1, 0, 4, 3], [8, 7, 6, 5, 9, 3, 2, 1, 0, 4], [9, 8, 7, 6, 5, 4, 3, 2, 1, 0]];
const P = [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9], [1, 5, 7, 6, 2, 8, 3, 0, 9, 4], [5, 8, 0, 3, 7, 9, 6, 1, 4, 2], [8, 9, 1, 6, 0, 4, 3, 5, 2, 7], [9, 4, 5, 3, 1, 2, 6, 8, 7, 0], [4, 2, 8, 6, 5, 7, 3, 9, 0, 1], [2, 7, 9, 3, 8, 0, 6, 4, 1, 5], [7, 0, 4, 6, 9, 1, 3, 2, 5, 8]];
export function isValidAadhaar(value:string) { const digits = value.replace(/\s/g, ''); if (!/^\d{12}$/.test(digits)) return false; let c = 0; const arr = digits.split('').reverse().map(Number); for (let i = 0; i < arr.length; i++)c = D[c][P[i % 8][arr[i]]]; return c === 0 && digits[0] !== '0' && digits[0] !== '1'; }
export function validatePan(value:string, loanType:string) { const pan = value.toUpperCase(); if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan)) return 'PAN must match AAAAA9999A.'; const entity = pan[3]; const allowed = loanType === 'business' ? ['P', 'C', 'F'] : ['P']; if (!allowed.includes(entity)) return loanType === 'business' ? 'PAN entity type must be P, C or F for a business loan.' : 'PAN 4th character must be P (Individual) for this loan type.'; return ''; }
export function isValidGst(value:string) { return /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(value.toUpperCase()); }
export function isValidMobile(value:string) { return /^[6-9]\d{9}$/.test(value); }
export function shouldShowCoApplicant(type:string, amount:number) { return type === 'home' || (type === 'personal' && amount > 500000) || (type === 'business' && amount > 2000000); }
export function getLoanLimits(type:string) {
  return ({
    personal: {
      min: 50000, max: 1000000, minTenure: 12, maxTenure: 60,
    },
    home: {
      min: 50000, max: 10000000, minTenure: 60, maxTenure: 360,
    },
    business: {
      min: 50000, max: 5000000, minTenure: 12, maxTenure: 120,
    },
  } as const)[type as 'personal'|'home'|'business'];
}
