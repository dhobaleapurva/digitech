import { useId } from 'react';
export default function Field({ label, error, hint, as: Tag = 'input', children, ...props }) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <Tag id={id} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-e` : undefined} {...props}>{children}</Tag>
      {hint && !error && <small className="muted">{hint}</small>}
      {error && <small className="error" id={`${id}-e`}>{error}</small>}
    </div>
  );
}
