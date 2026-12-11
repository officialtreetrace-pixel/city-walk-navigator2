import Card from '../components/ui/Card'
import Status from '../components/ui/Status'
import { useFetch } from '../hooks/useFetch'
import { useVisit } from '../hooks/useVisit'
import { WEATHER_URL } from '../constants'
import { buildSummary } from '../utils/summary'
import { weatherText } from '../utils/weather'

export default function TripPage() {
  const { events } = useVisit()
  const { data } = useFetch(WEATHER_URL)
  const { lines, suggestions } = buildSummary(events, weatherText(data))
  return (
    <Card title="Your trip summary">
      <p className="muted">Built from what you searched, viewed, booked and rode.</p>
      {events.length === 0 ? (
        <Status kind="empty" message="Nothing to summarise yet. Search places, book a hotel or ride the shuttle, then come back." />
      ) : (
        <>
          <ul className="list">{lines.map((l) => <li key={l}>{l}</li>)}</ul>
          {suggestions.length > 0 && (<><h3>For next time</h3><ul className="list">{suggestions.map((s) => <li key={s}>{s}</li>)}</ul></>)}
        </>
      )}
    </Card>
  )
}
