import { Link } from 'react-router-dom'
import Badge from '../ui/Badge'

export default function PlaceCard({ place, isFavourite, onToggleFavourite }) {
  return (
    <article className="place">
      <img src={`/images/${place.image}.jpg`} alt={place.name} loading="lazy" />
      <div className="place-body">
        <Badge>{place.category}</Badge>
        <h3><Link to={`/places/${place.id}`}>{place.name}</Link></h3>
        <p className="muted">{place.description}</p>
        <button type="button" className="link" aria-pressed={isFavourite} onClick={() => onToggleFavourite(place.id)}>
          {isFavourite ? '★ Saved' : '☆ Save'}
        </button>
      </div>
    </article>
  )
}
