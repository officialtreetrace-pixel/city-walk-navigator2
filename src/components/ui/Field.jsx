import { useId } from 'react'

// A labelled input/select/textarea with an accessible error message.
export default function Field({ label, error, as: Tag = 'input', children, ...rest }) {
  const id = useId()
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <Tag id={id} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-err` : undefined} {...rest}>
        {children}
      </Tag>
      {error && <p id={`${id}-err`} className="error" role="alert">{error}</p>}
    </div>
  )
}
