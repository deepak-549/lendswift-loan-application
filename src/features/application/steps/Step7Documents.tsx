import type { UseFormSetValue } from 'react-hook-form'; import type { ApplicationData, UploadedDocument } from '../../../types/application'; import DocumentUpload from '../../../components/common/DocumentUpload'; import SignaturePad from '../../../components/common/SignaturePad';

interface Requirement{key:string;title:string;required:boolean;max:number;imagesOnly?:boolean;pdfOnly?:boolean;}
interface Props{data:ApplicationData;setValue:UseFormSetValue<ApplicationData>;errorMessages:string[];}
export default function Step7Documents({ data, setValue, errorMessages }:Props) {
  const requirements:Requirement[] = [{
    key: 'panCard', title: 'PAN card copy', required: !data.panVerified, max: 5,
  }, {
    key: 'aadhaar', title: 'Aadhaar card (front and back)', required: true, max: 5,
  }, {
    key: 'bankStatements', title: 'Bank statements (last 6 months)', required: true, max: 10, pdfOnly: true,
  }, {
    key: 'photograph', title: 'Passport-size photograph', required: true, max: 2, imagesOnly: true,
  }, ...(data.employmentType === 'salaried' ? [{
    key: 'salarySlips', title: 'Salary slips (last 3 months)', required: true, max: 5, pdfOnly: true,
  }] : [{
    key: 'itr', title: 'Income tax returns (last 2 years)', required: true, max: 5, pdfOnly: true,
  }]), ...(data.loanType === 'home' ? [{
    key: 'propertyDocuments', title: 'Property documents', required: true, max: 10, pdfOnly: true,
  }] : []), ...(data.loanType === 'business' ? [{
    key: 'businessRegistration', title: 'Business registration certificate', required: true, max: 5, pdfOnly: true,
  }, {
    key: 'gstReturns', title: 'GST returns (last 4 quarters)', required: true, max: 5, pdfOnly: true,
  }] : [])]; return (
    <div className="step-content">
      <div className="step-intro">
        <span className="eyebrow">STEP 07 · DOCUMENTS & SIGNATURE</span>
        <h2>Upload your documents</h2>
        <p>Upload clear copies. Images are compressed in your browser before being stored in this demo.</p>
      </div>
      <div className="document-grid">
        {requirements.map((item) => (
          <div key={item.key}>
            <DocumentUpload title={`${item.title}${item.required ? ' *' : ' (optional)'}`} docKey={item.key} files={data.documents[item.key] ?? []} onChange={(files:UploadedDocument[]) => setValue('documents', { ...data.documents, [item.key]: files }, { shouldDirty: true })} maxMb={item.max} acceptPdf={!item.imagesOnly} imagesOnly={Boolean(item.imagesOnly)} pdfOnly={Boolean(item.pdfOnly)} maxFiles={item.key === 'aadhaar' ? 2 : 3} />
            {errorMessages.includes(`documents.${item.key}`) && <p className="error">This document is required.</p>}
          </div>
        ))}
      </div>
      <div className="signature-section">
        <h3 className="subheading">Electronic signature *</h3>
        <p className="hint">This is a demonstration signature capture, not a legally authenticated e-sign service.</p>
        <SignaturePad value={data.signature} onChange={(value) => setValue('signature', value, { shouldDirty: true })} />
      </div>
    </div>
  );
}
