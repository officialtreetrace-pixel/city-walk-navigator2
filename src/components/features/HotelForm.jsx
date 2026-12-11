import { useState } from 'react'
import Button from '../ui/Button'
import Field from '../ui/Field'
import { HOTELS } from '../../data/hotels'
import { todayISO } from '../../utils/validate'

const start = { hotelId: HOTELS[0].id, checkIn: '', checkOut: '', guests: '2' }

function validate(f) {
  const e = {}
  if (!f.checkIn) e.checkIn = 'Choose a check-in date.'
  else if (f.checkIn < todayISO()) e.checkIn = 'Check-in cannot be in the past.'
  if (!f.checkOut) e.checkOut = 'Choose a check-out date.'
  else if (f.checkIn && f.checkOut <= f.checkIn) e.checkOut = 'Check-out must be after check-in.'
  const g = Number(f.guests)
  if (!Number.isInteger(g) || g < 1 || g > 6) e.guests = 'Guests must be between 1 and 6.'
  return e
}

export default function HotelForm({ onBook }) {
  const [form, setForm] = useState(start)
  const [errors, setErrors] = useState({})
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  function submit(e) {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length) return
    onBook({ ...form, guests: Number(form.guests) })
    setForm(start)
  }

  return (
    <form onSubmit={submit} noValidate className="form-grid">
      <Field as="select" label="Hotel" value={form.hotelId} onChange={set('hotelId')}>
        {HOTELS.map((h) => <option key={h.id} value={h.id}>{h.name}</option>)}
      </Field>
      <Field label="Check-in" type="date" min={todayISO()} value={form.checkIn} onChange={set('checkIn')} error={errors.checkIn} />
      <Field label="Check-out" type="date" min={form.checkIn || todayISO()} value={form.checkOut} onChange={set('checkOut')} error={errors.checkOut} />
      <Field label="Guests" type="number" min="1" max="6" value={form.guests} onChange={set('guests')} error={errors.guests} />
      <Button type="submit" variant="gold">Reserve</Button>
    </form>
  )
}
