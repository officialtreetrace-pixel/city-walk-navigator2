// Approximate centre of City Walk. Replace with surveyed coordinates.
export const CITY_WALK_ABUJA = [8.97765103509522, 7.3821554]
export const WEATHER_URL =
  `https://api.open-meteo.com/v1/forecast?latitude=${CITY_WALK_ABUJA[0]}&longitude=${CITY_WALK_ABUJA[1]}` +
  '&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code' +
  '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max' +
  '&timezone=Africa%2FLagos'
export const SHUTTLE_DEMO_MS = 30000
export const SHUTTLE_DEMO_MINUTES = 6
export const CONTACT = { site: 'https://www.abujacitywalk.com', email: 'partner@abujacitywalk.com' }
