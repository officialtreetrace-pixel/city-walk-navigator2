import { useEffect, useId, useRef } from 'react'
import Button from './Button'

export default function Modal({ title, onClose, children }) {
  const titleId = useId()
  const ref = useRef(null)
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    ref.current?.focus()
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])
  return (
    <div className="backdrop" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby={titleId} tabIndex={-1} ref={ref} onClick={(e) => e.stopPropagation()}>
        <h2 id={titleId} className="card-title">{title}</h2>
        {children}
        <Button onClick={onClose}>Close</Button>
      </div>
    </div>
  )
}
