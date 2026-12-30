import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';

interface FieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'prefix'>{label:string;error?:string;hint?:string;prefix?:ReactNode;}
const Field = forwardRef<HTMLInputElement, FieldProps>(({
  label, error, hint, prefix, className = '', id, ...props
}, ref) => {
  const fieldId = id ?? props.name; return (
    <div className="field">
      <label htmlFor={fieldId}>
        {label}
        {props.required && <span aria-hidden="true"> *</span>}
      </label>
      <div className="input-wrap">
        {prefix && <span className="input-prefix">{prefix}</span>}
        <input ref={ref} id={fieldId} className={`input ${error ? 'input-error' : ''} ${prefix ? 'has-prefix' : ''} ${className}`} aria-invalid={Boolean(error)} aria-describedby={error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined} {...props} />
      </div>
      {hint && <small id={`${fieldId}-hint`} className="hint">{hint}</small>}
      {error && <p id={`${fieldId}-error`} className="error" role="alert" aria-live="polite">{error}</p>}
    </div>
  );
});
Field.displayName = 'Field';
const FieldCompound = Object.assign(Field, {
  Label: ({ htmlFor, children }:{htmlFor?:string;children:ReactNode}) => <label htmlFor={htmlFor}>{children}</label>, Field: forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>((props, ref) => <input ref={ref} {...props} />), Error: ({ children }:{children:ReactNode}) => <p className="error" role="alert" aria-live="polite">{children}</p>, HelpText: ({ children }:{children:ReactNode}) => <small className="hint">{children}</small>,
});
export default FieldCompound;
