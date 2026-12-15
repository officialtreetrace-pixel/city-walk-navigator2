import { Link } from 'react-router-dom'
import WeatherPanel from '../components/features/WeatherPanel'
import PlaceCard from '../components/features/PlaceCard'
import { useAuth } from '../hooks/useAuth'
import { useFavourites } from '../hooks/useFavourites'
import { PLACES } from '../data/places'

export default function HomePage() {
  const { user } = useAuth()
  const { ids, toggle } = useFavourites()
  return (
    <>
      <section className="hero" aria-labelledby="welcome">
        <p className="eyebrow">City Walk Abuja</p>
        <h1 id="welcome" className="serif">Welcome to City Walk, {user.name.split(' ')[0]}</h1>
        <p>22 minutes from the international airport and 15 from Abuja City Centre. Plan your day, ride the shuttle and explore. </p>
        <div className="row">
          <Link className="btn btn-gold" to="/shuttle">Book a shuttle</Link>
          <Link className="btn btn-outline" to="/explore">Explore places</Link>
        </div>
      </section>
      <WeatherPanel />
      <h2 className="section-title serif">Highlights</h2>
      <div className="grid">
        {PLACES.slice(0, 3).map((p) => (
          <PlaceCard key={p.id} place={p} isFavourite={ids.includes(p.id)} onToggleFavourite={toggle} />
        ))}
      </div>
    </>
  )
}
