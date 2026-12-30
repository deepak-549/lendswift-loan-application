import { useCallback, useState, type ReactNode } from 'react';
import { useDropzone, type Accept } from 'react-dropzone';
import type { UploadedDocument } from '../../types/application';

interface Props{title:string;docKey:string;files:UploadedDocument[];onChange:(files:UploadedDocument[])=>void;maxMb?:number;acceptPdf?:boolean;pdfOnly?:boolean;imagesOnly?:boolean;maxFiles?:number;renderPreview?:(file:UploadedDocument)=>ReactNode;}
function readDataUrl(file:Blob) { return new Promise<string>((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(String(reader.result)); reader.onerror = () => reject(new Error('Unable to read file')); reader.readAsDataURL(file); }); }
async function compressImage(file:File) { const source = URL.createObjectURL(file); try { const image = new Image(); image.src = source; await new Promise<void>((resolve, reject) => { image.onload = () => resolve(); image.onerror = () => reject(new Error('Image could not be opened')); }); const scale = Math.min(1, 1200 / image.width); const canvas = document.createElement('canvas'); canvas.width = Math.round(image.width * scale); canvas.height = Math.round(image.height * scale); const context = canvas.getContext('2d'); if (!context) throw new Error('Canvas unavailable'); context.drawImage(image, 0, 0, canvas.width, canvas.height); let quality = 0.7; let blob:Blob|null = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality)); while (blob && blob.size > 2 * 1024 * 1024 && quality > 0.3) { quality = Math.max(0.3, quality - 0.1); blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality)); } if (!blob) throw new Error('Image compression failed'); return new File([blob], file.name.replace(/\.(png|jpe?g)$/i, '.jpg'), { type: 'image/jpeg' }); } finally { URL.revokeObjectURL(source); } }
export default function DocumentUpload({
  title, docKey, files, onChange, maxMb = 5, acceptPdf = true, pdfOnly = false, imagesOnly = false, maxFiles = 3, renderPreview,
}:Props) {
  const [busy, setBusy] = useState(false); const [notice, setNotice] = useState(''); const onDrop = useCallback(async (accepted:File[]) => {
    setNotice(''); if (files.length + accepted.length > maxFiles) { setNotice(`Maximum ${maxFiles} file(s) allowed.`); return; }setBusy(true); try {
      const additions:UploadedDocument[] = []; for (const original of accepted) {
        const file = original.type.startsWith('image/') ? await compressImage(original) : original; if (file.size > maxMb * 1024 * 1024) { setNotice(`${original.name} exceeds ${maxMb} MB.`); continue; } const dataUrl = await readDataUrl(file); additions.push({
          id: crypto.randomUUID(), name: file.name, type: file.type, size: file.size, originalSize: original.size, dataUrl, status: 'uploaded',
        });
      }onChange([...files, ...additions]);
    } catch { setNotice('Could not process this file. Please try again.'); } finally { setBusy(false); }
  }, [files, maxFiles, maxMb, onChange]); const accept:Accept = pdfOnly ? { 'application/pdf': ['.pdf'] } : imagesOnly ? { 'image/jpeg': ['.jpg', '.jpeg'], 'image/png': ['.png'] } : acceptPdf ? { 'application/pdf': ['.pdf'], 'image/jpeg': ['.jpg', '.jpeg'], 'image/png': ['.png'] } : {}; const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, accept, maxFiles, maxSize: maxMb * 1024 * 1024, disabled: busy, onDropRejected: (rejections) => setNotice(rejections[0]?.errors[0]?.message === 'file-too-large' ? `File exceeds ${maxMb} MB.` : 'File type is not accepted for this document.'),
  }); return (
    <div className="upload-card" data-doc-key={docKey}>
      <div className="upload-heading">
        <strong>{title}</strong>
        <span>
          {files.length}
          /
          {maxFiles}
        </span>
      </div>
      <div {...getRootProps()} className={`dropzone ${isDragActive ? 'dragging' : ''}`}>
        <input {...getInputProps()} />
        <div className="upload-icon">↑</div>
        <strong>{busy ? 'Processing…' : isDragActive ? 'Drop files here' : 'Drag files here or browse'}</strong>
        <small>
          {pdfOnly ? 'PDF only' : imagesOnly ? 'JPG or PNG' : 'PDF, JPG or PNG'}
          {' '}
          · Max
          {' '}
          {maxMb}
          {' '}
          MB each
        </small>
      </div>
      {notice && <p className="error" role="alert">{notice}</p>}
      <div className="file-list" aria-live="polite" aria-label={`${files.length} files uploaded`}>
        {files.map((file) => (
          <div className="file-row" key={file.id}>
            {renderPreview ? renderPreview(file) : file.type.startsWith('image/') && file.dataUrl ? <img src={file.dataUrl} alt="Document preview" /> : <div className="pdf-icon">PDF</div>}
            <div className="file-meta">
              <strong>{file.name}</strong>
              <small>
              {(file.size / 1024 / 1024).toFixed(2)}
              {' '}
              MB
              {file.originalSize > file.size ? ` · compressed from ${(file.originalSize / 1024 / 1024).toFixed(2)} MB` : ''}
            </small>
            </div>
            <button type="button" className="remove-file" aria-label={`Remove ${file.name}`} onClick={() => onChange(files.filter((f) => f.id !== file.id))}>Remove</button>
          </div>
        ))}
      </div>
    </div>
  );
}
