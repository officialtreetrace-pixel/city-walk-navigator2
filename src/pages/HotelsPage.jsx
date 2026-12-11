import { useState } from 'react'
import Card from '../components/ui/Card'
import Modal from '../components/ui/Modal'
import HotelForm from '../components/features/HotelForm'
import { useAuth } from '../hooks/useAuth'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { useVisit } from '../hooks/useVisit'
import { HOTELS } from '../data/hotels'
import { formatNaira, makeRef } from '../utils/validate'

export default function HotelsPage() {
  const { user } = useAuth()
  const { addEvent } = useVisit()
  const [bookings, setBookings] = useLocalStorage(`cw_bookings_${user.email}`, [])
  const [confirmed, setConfirmed] = useState(null)

  function book(form) {
    const hotel = HOTELS.find((h) => h.id === form.hotelId)
    const booking = { id: crypto.randomUUID(), ref: makeRef('CW'), hotel: hotel.name, checkIn: form.checkIn, checkOut: form.checkOut, guests: form.guests }
    setBookings((prev) => [booking, ...prev])
    addEvent('hotel', { hotel: booking.hotel, ref: booking.ref })
    setConfirmed(booking)
  }

  return (
    <>
      <Card title="Book a hotel">
        <p className="muted">Sample listings for this demo. Connect a reservations service to take live bookings.</p>
        <div className="grid">
          {HOTELS.map((h) => (
            <article key={h.id} className="place">
              <img src={`/images/${h.image}.jpg`} alt={h.name} loading="lazy" />
              <div className="place-body"><h3>{h.name}</h3><p>from <b>{formatNaira(h.pricePerNight)}</b> per night</p></div>
            </article>
          ))}
        </div>
        <HotelForm onBook={book} />
      </Card>
      <Card title="Your reservations">
        {bookings.length === 0 ? <p className="muted">No reservations yet. Book a stay above.</p> : (
          <ul className="list">
            {bookings.map((b) => <li key={b.id}><b>{b.hotel}</b>, {b.checkIn} to {b.checkOut}, {b.guests} guest{b.guests > 1 ? 's' : ''} · Ref {b.ref}</li>)}
          </ul>
        )}
      </Card>
      {confirmed && (
        <Modal title="Reservation confirmed" onClose={() => setConfirmed(null)}>
          <p>{confirmed.hotel}, {confirmed.checkIn} to {confirmed.checkOut}.</p>
          <p>Your reference is <b>{confirmed.ref}</b>.</p>
        </Modal>
      )}
    </>
  )
}
