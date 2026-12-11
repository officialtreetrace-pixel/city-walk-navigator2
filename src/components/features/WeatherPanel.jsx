import Card from '../ui/Card'
import Status from '../ui/Status'
import { useFetch } from '../../hooks/useFetch'
import { WEATHER_URL } from '../../constants'
import { describeWeather } from '../../utils/weather'

export default function WeatherPanel() {
  const { data, loading, error, retry } = useFetch(WEATHER_URL)
  const days = data?.daily?.time ?? []
  const c = data?.current
  return (
    <Card title="Weather at City Walk">
      {loading && <Status kind="loading" />}
      {error && <Status kind="error" message={error} onRetry={retry} />}
      {!loading && !error && !c && <Status kind="empty" message="No weather data is available right now." />}
      {c && (
        <>
          <div className="wx-now">
            <span className="wx-temp">{Math.round(c.temperature_2m)}°</span>
            <div>
              <p>{describeWeather(c.weather_code)}</p>
              <p className="muted">Feels like {Math.round(c.apparent_temperature)}° · Humidity {c.relative_humidity_2m}% · Wind {Math.round(c.wind_speed_10m)} km/h</p>
            </div>
          </div>
          <ul className="wx-days">
            {days.slice(0, 6).map((day, i) => (
              <li key={day}>
                <b>{i === 0 ? 'Today' : new Date(day).toLocaleDateString('en', { weekday: 'short' })}</b>
                <span>{describeWeather(data.daily.weather_code[i])}</span>
                <span>{Math.round(data.daily.temperature_2m_max[i])}° / {Math.round(data.daily.temperature_2m_min[i])}°</span>
                <span>Rain {data.daily.precipitation_probability_max[i]}%</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </Card>
  )
}
