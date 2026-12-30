import { useEffect, useRef, useState } from 'react';
import SignatureCanvas from 'react-signature-canvas';

interface Props{value:string;onChange:(value:string)=>void;}
export default function SignaturePad({ value, onChange }:Props) {
  const pad = useRef<SignatureCanvas>(null); const [isEmpty, setIsEmpty] = useState(!value); const [obscured, setObscured] = useState(false); useEffect(() => { const hide = () => setObscured(true); const show = () => setObscured(false); window.addEventListener('blur', hide); window.addEventListener('focus', show); const visibility = () => setObscured(document.visibilityState === 'hidden'); document.addEventListener('visibilitychange', visibility); return () => { window.removeEventListener('blur', hide); window.removeEventListener('focus', show); document.removeEventListener('visibilitychange', visibility); }; }, []); function save() { if (!pad.current || pad.current.isEmpty()) { setIsEmpty(true); onChange(''); return; }setIsEmpty(false); onChange(pad.current.getTrimmedCanvas().toDataURL('image/png')); } function clear() { pad.current?.clear(); setIsEmpty(true); onChange(''); } return (
    <div className="signature-wrap">
      <p className="hint">Sign using your mouse, finger or stylus.</p>
      <div className="signature-canvas">
        <SignatureCanvas
          ref={pad}
          penColor="#183b5b"
          canvasProps={{
            width: 650, height: 180, className: 'sigCanvas', 'aria-label': 'Draw your electronic signature',
          }}
          onEnd={save}
        />
        {obscured && <div className="signature-obscured">Signature hidden while this window is inactive</div>}
      </div>
      <div className="signature-actions">
        <button type="button" className="button button-quiet" onClick={clear}>Clear signature</button>
        <span className={isEmpty ? 'error' : 'success-text'}>{isEmpty ? 'Signature required' : 'Signature captured'}</span>
      </div>
      {value && <img className="signature-preview" src={value} alt="Captured applicant signature" />}
    </div>
  );
}
