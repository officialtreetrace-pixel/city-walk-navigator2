const CODES = {
  0: 'Clear', 1: 'Mostly clear', 2: 'Partly cloudy', 3: 'Overcast', 45: 'Fog', 48: 'Fog',
  51: 'Light drizzle', 53: 'Drizzle', 55: 'Heavy drizzle', 61: 'Light rain', 63: 'Rain', 65: 'Heavy rain',
  80: 'Showers', 81: 'Showers', 82: 'Violent showers', 95: 'Thunderstorm', 96: 'Thunderstorm', 99: 'Thunderstorm',
}
export const describeWeather = (code) => CODES[code] ?? 'Mixed conditions'
export const weatherText = (data) =>
  data?.current ? `${Math.round(data.current.temperature_2m)}°C, ${describeWeather(data.current.weather_code)}` : ''
