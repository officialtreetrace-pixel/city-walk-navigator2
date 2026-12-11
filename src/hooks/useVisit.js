import { useContext } from 'react'
import { VisitContext } from '../context/visit-context'

export function useVisit() {
  const ctx = useContext(VisitContext)
  if (!ctx) throw new Error('useVisit must be used inside <VisitProvider>')
  return ctx
}
