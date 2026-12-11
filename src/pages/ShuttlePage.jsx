import { useMemo, useState } from 'react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Field from '../components/ui/Field'
import ShuttleMap from '../components/features/ShuttleMap'
import { useProgress } from '../hooks/useProgress'
import { useVisit } from '../hooks/useVisit'
import { PLACES } from '../data/places'
import { SHUTTLE_DEMO_MINUTES, SHUTTLE_DEMO_MS } from '../constants'
import { buildApproach, positionAt } from '../utils/geo'

export default function ShuttlePage() {
  const { addEvent } = useVisit()
  const [pickupId, setPickupId] = useState(PLACES[0].id)
  const [destId, setDestId] = useState(PLACES[1].id)
  const [error, setError] = useState('')
  const [booking, setBooking] = useState(null)
  const progress = useProgress(booking?.id, SHUTTLE_DEMO_MS)

  const path = useMemo(() => (booking ? buildApproach(booking.pickup.coords) : null), [booking])
  const position = path ? positionAt(path, progress) : null
  const arrived = booking && progress >= 1
  const eta = Math.max(1, Math.ceil((1 - progress) * SHUTTLE_DEMO_MINUTES))

  function submit(e) {
    e.preventDefault()
    if (pickupId === destId) return setError('Choose a destination that is different from the pickup point.')
    setError('')
    const pickup = PLACES.find((p) => p.id === pickupId)
    const dest = PLACES.find((p) => p.id === destId)
    setBooking({ id: crypto.randomUUID(), pickup, dest })
    addEvent('shuttle', { from: pickup.name, to: dest.name })
  }

  return (
    <Card title="Shuttle">
      <div className="split">
        <form onSubmit={submit} noValidate className="stack">
          <Field as="select" label="Pickup point" value={pickupId} onChange={(e) => setPickupId(e.target.value)}>
            {PLACES.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </Field>
          <Field as="select" label="Destination" value={destId} onChange={(e) => setDestId(e.target.value)} error={error}>
            {PLACES.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </Field>
          <Button type="submit" variant="gold">Book shuttle</Button>
          <div role="status" className="ride">
            {!booking && 'Book a ride to watch your shuttle drive to you.'}
            {booking && !arrived && <><b>Shuttle on the way.</b> Arriving in about {eta} min (demo speed).</>}
            {arrived && <><b>Your shuttle has arrived</b> at {booking.pickup.name}. Next stop: {booking.dest.name}.</>}
          </div>
        </form>
        <ShuttleMap places={PLACES} path={path} position={position} />
      </div>
    </Card>
  )
}
