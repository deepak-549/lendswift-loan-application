export type LoanType = 'personal' | 'home' | 'business';
export type EmploymentType = 'salaried' | 'self-employed' | 'business-owner';
export interface Address { line1:string; line2:string; pinCode:string; city:string; state:string; postOffice:string; residenceType:string; rentAmount:number; yearsAtAddress:number; previousAddress:string; sameAsCurrent:boolean; permanentLine1:string; permanentLine2:string; permanentPinCode:string; permanentCity:string; permanentState:string; }
export interface ApplicationData {
  loanType:LoanType; loanAmount:number; tenure:number; purpose:string; referralCode:string;
  fullName:string; dob:string; gender:string; maritalStatus:string; fatherName:string; motherName:string; email:string; mobile:string; alternateMobile:string;
  pan:string; aadhaar:string; aadhaarConsent:boolean; voterId:string; passport:string; panVerified:boolean; aadhaarVerified:boolean;
  address:Address; employmentType:EmploymentType; companyName:string; designation:string; monthlySalary:number; yearsExperience:number; businessName:string; businessType:string; annualTurnover:number; yearsInBusiness:number; monthlyIncome:number; gstNumber:string; officeAddress:string;
  coApplicantName:string; coApplicantRelationship:string; coApplicantPan:string; coApplicantPanVerified:boolean; coApplicantIncome:number; coApplicantConsent:boolean;
  documents:Record<string, UploadedDocument[]>; signature:string; affordabilityConsent:boolean; consents:{accuracy:boolean; creditCheck:boolean; terms:boolean; communications:boolean};
}
export interface UploadedDocument { id:string; name:string; type:string; size:number; originalSize:number; dataUrl?:string; status:'uploaded'|'uploading'|'error'; }
export const INITIAL_DATA:ApplicationData = {
  loanType: 'personal',
  loanAmount: 300000,
  tenure: 24,
  purpose: '',
  referralCode: '',
  fullName: '',
  dob: '',
  gender: '',
  maritalStatus: '',
  fatherName: '',
  motherName: '',
  email: '',
  mobile: '',
  alternateMobile: '',
  pan: '',
  aadhaar: '',
  aadhaarConsent: false,
  voterId: '',
  passport: '',
  panVerified: false,
  aadhaarVerified: false,
  address: {
    line1: '', line2: '', pinCode: '', city: '', state: '', postOffice: '', residenceType: '', rentAmount: 0, yearsAtAddress: 0, previousAddress: '', sameAsCurrent: true, permanentLine1: '', permanentLine2: '', permanentPinCode: '', permanentCity: '', permanentState: '',
  },
  employmentType: 'salaried',
  companyName: '',
  designation: '',
  monthlySalary: 0,
  yearsExperience: 0,
  businessName: '',
  businessType: '',
  annualTurnover: 0,
  yearsInBusiness: 0,
  monthlyIncome: 0,
  gstNumber: '',
  officeAddress: '',
  coApplicantName: '',
  coApplicantRelationship: '',
  coApplicantPan: '',
  coApplicantPanVerified: false,
  coApplicantIncome: 0,
  coApplicantConsent: false,
  documents: {},
  signature: '',
  affordabilityConsent: false,
  consents: {
    accuracy: false, creditCheck: false, terms: false, communications: false,
  },
};
