import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { CITY_CENTER } from '../../constants'

const hasValidCoords = (coords) =>
  Array.isArray(coords) &&
  coords.length >= 2 &&
  Number.isFinite(coords[0]) &&
  Number.isFinite(coords[1])

function getBearing([lat1, lon1], [lat2, lon2]) {
  const toRad = (deg) => (deg * Math.PI) / 180
  const toDeg = (rad) => (rad * 180) / Math.PI
  const dLon = toRad(lon2 - lon1)
  const y = Math.sin(dLon) * Math.cos(toRad(lat2))
  const x =
    Math.cos(toRad(lat1)) * Math.sin(toRad(lat2)) -
    Math.sin(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.cos(dLon)
  return (toDeg(Math.atan2(y, x)) + 360) % 360
}

function createShuttleIcon(heading = 0) {
  return L.divIcon({
    className: '',
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    html: `
      <div style="
        width: 32px;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
        transform: rotate(${heading}deg);
        transition: transform 0.25s linear;
      ">
        <svg width="24" height="30" viewBox="0 0 24 30" fill="none">
          <rect x="4" y="2" width="16" height="26" rx="5" fill="#5c0a14" stroke="#ffffff" stroke-width="2" />
          <path d="M6 9C6 6.8 7.8 5 10 5H14C16.2 5 18 6.8 18 9V11H6V9Z" fill="#e8a317" />
          <rect x="7" y="14" width="10" height="8" rx="1.5" fill="#ffffff" fill-opacity="0.25" />
        </svg>
      </div>
    `,
  })
}

export default function ShuttleMap({ places = [], path, position }) {
  const el = useRef(null)
  const map = useRef(null)
  const layers = useRef({})
  const prevPos = useRef(null)
  const heading = useRef(0)

  // 1. Initialize map once
  useEffect(() => {
    if (!el.current || map.current) return

    const m = L.map(el.current).setView(CITY_CENTER, 15)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
    }).addTo(m)

    layers.current.places = L.layerGroup().addTo(m)
    map.current = m

    const stored = layers.current
    return () => {
      m.remove()
      map.current = null
      Object.keys(stored).forEach((k) => delete stored[k])
    }
  }, [])

  // 2. Sync place markers independently
  useEffect(() => {
    const m = map.current
    const placeGroup = layers.current.places
    if (!m || !placeGroup) return

    placeGroup.clearLayers()
    places.forEach((p) => {
      if (!hasValidCoords(p?.coords)) return
      L.circleMarker(p.coords, {
        radius: 5,
        color: '#5c0a14',
        fillColor: '#e8a317',
        fillOpacity: 1,
      })
        .bindTooltip(p.name)
        .addTo(placeGroup)
    })
  }, [places])

  // 3. Sync route polyline & pickup marker
  useEffect(() => {
    const m = map.current
    const stored = layers.current
    if (!m) return

    ;['route', 'pickup'].forEach((k) => {
      if (stored[k]) {
        m.removeLayer(stored[k])
        delete stored[k]
      }
    })

    if (!Array.isArray(path) || path.length === 0) return

    const validPath = path.filter(hasValidCoords)
    if (validPath.length === 0) return

    stored.route = L.polyline(validPath, {
      color: '#5c0a14',
      weight: 4,
      dashArray: '8 8',
    }).addTo(m)

    stored.pickup = L.circleMarker(validPath[validPath.length - 1], {
      radius: 9,
      color: '#1e7d3a',
      fillOpacity: 0.6,
    })
      .bindTooltip('Your pickup', { permanent: true })
      .addTo(m)

    const bounds = stored.route.getBounds()
    if (bounds.isValid()) {
      m.fitBounds(bounds, { padding: [40, 40] })
    }
  }, [path])

  // 4. Sync live shuttle position and heading
  useEffect(() => {
    const m = map.current
    const stored = layers.current
    if (!m) return

    if (!hasValidCoords(position)) {
      if (stored.van) {
        m.removeLayer(stored.van)
        delete stored.van
      }
      prevPos.current = null
      return
    }

    if (prevPos.current) {
      const [prevLat, prevLon] = prevPos.current
      const [nextLat, nextLon] = position
      if (prevLat !== nextLat || prevLon !== nextLon) {
        heading.current = getBearing(prevPos.current, position)
      }
    }
    prevPos.current = position

    const icon = createShuttleIcon(heading.current)
    if (stored.van) {
      stored.van.setLatLng(position)
      stored.van.setIcon(icon)
    } else {
      stored.van = L.marker(position, { icon, keyboard: false }).addTo(m)
    }
  }, [position])

  return (
    <div
      ref={el}
      className="map"
      role="region"
      aria-label="Map of City Walk showing your shuttle"
    />
  )
}