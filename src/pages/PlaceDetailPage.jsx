import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import { useFavourites } from '../hooks/useFavourites'
import { useVisit } from '../hooks/useVisit'
import { PLACES } from '../data/places'

export default function PlaceDetailPage() {
  const { id } = useParams()
  const place = PLACES.find((p) => p.id === id)
  const { ids, toggle } = useFavourites()
  const { addEvent } = useVisit()
  const name = place?.name
  useEffect(() => { if (name) addEvent('view', name) }, [name, addEvent])

  if (!place) {
    return <Card title="Place not found"><p>We could not find that place. <Link to="/explore">Back to search</Link></p></Card>
  }
  const saved = ids.includes(place.id)
  return (
    <article className="detail">
      <img src={`/images/${place.image}.jpg`} alt={place.name} />
      <Badge>{place.category}</Badge>
      <h1 className="serif">{place.name}</h1>
      <p>{place.description}</p>
      <div className="row">
        <Button variant={saved ? 'outline-dark' : 'primary'} aria-pressed={saved} onClick={() => toggle(place.id)}>{saved ? '★ Saved' : '☆ Save place'}</Button>
        <Link className="btn btn-gold" to="/shuttle">Get a shuttle here</Link>
        <Link className="btn btn-ghost" to="/explore">← All places</Link>
      </div>
    </article>
  )
}
