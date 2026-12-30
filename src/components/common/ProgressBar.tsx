interface Props{step:number;steps:{id:number;title:string}[];}
export default function ProgressBar({ step, steps }:Props) {
  const pct = Math.round(step / steps.length * 100); return (
    <section className="progress-section" aria-label={`Step ${step} of ${steps.length}`}>
      <div className="progress-top">
        <span>Application progress</span>
        <strong>
          {pct}
          % complete
        </strong>
      </div>
      <div className="progress-track" role="progressbar" aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={step} aria-label={`Step ${step} of ${steps.length}`}><span style={{ width: `${pct}%` }} /></div>
      <div className="step-labels">
        {steps.map((s) => (
          <span key={s.id} className={step === s.id ? 'active' : step > s.id ? 'done' : ''}>
            <i>{step > s.id ? '✓' : s.id}</i>
            <small>{s.title}</small>
          </span>
        ))}
      </div>
    </section>
  );
}
