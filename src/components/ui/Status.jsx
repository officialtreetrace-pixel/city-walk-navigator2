import Button from './Button'

// One place for the loading / error / empty states used across the app.
export default function Status({ kind, message, onRetry }) {
  if (kind === 'loading') return <p className="status" role="status">Loading…</p>
  if (kind === 'error') {
    return (
      <div className="status status-error" role="alert">
        <p>{message || 'Something went wrong.'} Check your connection and try again.</p>
        {onRetry && <Button variant="ghost" onClick={onRetry}>Try again</Button>}
      </div>
    )
  }
  return <p className="status">{message || 'Nothing to show yet.'}</p>
}
