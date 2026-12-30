import { forwardRef, type SelectHTMLAttributes } from 'react';

interface Props extends SelectHTMLAttributes<HTMLSelectElement>{label:string;error?:string;options:{label:string;value:string}[];}
const SelectField = forwardRef<HTMLSelectElement, Props>(({
  label, error, options, id, ...props
}, ref) => {
  const fieldId = id ?? props.name; return (
    <div className="field">
      <label htmlFor={fieldId}>
        {label}
        {props.required && ' *'}
      </label>
      <select ref={ref} id={fieldId} className={`input ${error ? 'input-error' : ''}`} aria-invalid={Boolean(error)} {...props}>
        <option value="">
          Select
          {label.toLowerCase()}
        </option>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      {error && <p className="error" role="alert">{error}</p>}
    </div>
  );
}); SelectField.displayName = 'SelectField'; export default SelectField;
