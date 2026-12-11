import { useCallback, useMemo } from 'react'
import { VisitContext } from './visit-context'
import { useLocalStorage } from '../hooks/useLocalStorage'

// Logs what the visitor does (searches, views, bookings) so the trip summary can use it.
// Mount with key={email} so each account gets its own log.
export default function VisitProvider({ email, children }) {
  const [events, setEvents] = useLocalStorage(`cw_events_${email}`, [])
  const addEvent = useCallback(
    (type, detail) => setEvents((prev) => [...prev.slice(-199), { id: crypto.randomUUID(), type, detail, at: Date.now() }]),
    [setEvents],
  )
  const value = useMemo(() => ({ events, addEvent }), [events, addEvent])
  return <VisitContext.Provider value={value}>{children}</VisitContext.Provider>
}
