import { PLACES } from '../data/places'
const unique = (a) => [...new Set(a)]
// Builds the trip summary from the visit log. Swap this for a call to your AI backend later.
export function buildSummary(events, weatherText) {
  const by = (type) => events.filter((e) => e.type === type)
  const searches = unique(by('search').map((e) => e.detail))
  const viewed = unique(by('view').map((e) => e.detail))
  const hotels = by('hotel')
  const rides = by('shuttle')
  const seen = new Set(PLACES.filter((p) => viewed.includes(p.name)).map((p) => p.category))
  const unseen = unique(PLACES.filter((p) => !seen.has(p.category)).map((p) => p.category))
  const lines = []
  if (weatherText) lines.push(`Conditions at City Walk: ${weatherText}.`)
  if (searches.length) lines.push(`You searched for ${searches.join(', ')}.`)
  if (viewed.length) lines.push(`You looked closely at ${viewed.join(', ')}.`)
  if (rides.length) lines.push(`You booked ${rides.length} shuttle ride${rides.length > 1 ? 's' : ''}, first from ${rides[0].detail.from}.`)
  if (hotels.length) lines.push(`You reserved ${hotels[hotels.length - 1].detail.hotel} (${hotels[hotels.length - 1].detail.ref}).`)
  return { lines, suggestions: unseen.slice(0, 3).map((c) => `Next visit, explore something in "${c}".`) }
}
