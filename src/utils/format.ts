export const formatINR = (value:number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Number.isFinite(value) ? value : 0);
export const formatNumberIN = (value:number) => new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(value);
export const calculateAge = (dob:string, now = new Date()) => { if (!dob) return 0; const birth = new Date(`${dob}T00:00:00`); let age = now.getFullYear() - birth.getFullYear(); const m = now.getMonth() - birth.getMonth(); if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) age--; return age; };
export const getInterestRate = (type:string) => ({ personal: 10.5, home: 8.5, business: 14 }[type as 'personal'|'home'|'business'] ?? 10.5);
export function calculateLoan(amount:number, tenure:number, type:string) {
  const annual = getInterestRate(type); const r = annual / 1200; const n = Math.max(1, tenure); const factor = (1 + r) ** n; const emi = amount * r * factor / (factor - 1); const total = emi * n; return {
    annualRate: annual, emi, totalRepayment: total, totalInterest: total - amount, processingFee: Math.min(25000, Math.max(2000, amount * 0.01)),
  };
}
