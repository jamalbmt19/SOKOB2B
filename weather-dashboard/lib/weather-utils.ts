// Utility functions for weather data processing

import { WeatherData, ForecastData } from './weather-api'

export function formatTemperature(temp: number, units: 'metric' | 'imperial' = 'metric'): string {
  const unit = units === 'metric' ? '°C' : '°F'
  return `${Math.round(temp)}${unit}`
}

export function formatWindSpeed(speed: number, units: 'metric' | 'imperial' = 'metric'): string {
  const unit = units === 'metric' ? 'm/s' : 'mph'
  return `${speed.toFixed(1)} ${unit}`
}

export function formatVisibility(visibility: number): string {
  const km = visibility / 1000
  return `${km.toFixed(1)} km`
}

export function formatPressure(pressure: number): string {
  return `${pressure} hPa`
}

export function getWindDirection(degrees: number): string {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW']
  const index = Math.round(degrees / 22.5) % 16
  return directions[index]
}

export function getUVIndex(temp: number): string {
  // Simple estimation based on temperature and typical cloud cover
  if (temp > 30) return 'Very High'
  if (temp > 25) return 'High'
  if (temp > 20) return 'Moderate'
  if (temp > 10) return 'Low'
  return 'Very Low'
}

export function getAirQualityEstimate(humidity: number): string {
  // Simple estimation based on humidity
  if (humidity > 80) return 'Poor'
  if (humidity > 65) return 'Moderate'
  if (humidity > 45) return 'Good'
  return 'Excellent'
}

export function getDayOfWeek(timestamp: number): string {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  return days[new Date(timestamp * 1000).getDay()]
}

export function formatTime(timestamp: number, timezone: number): string {
  const date = new Date((timestamp + timezone) * 1000)
  return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
}

export function formatDate(timestamp: number, timezone: number): string {
  const date = new Date((timestamp + timezone) * 1000)
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export function getWeatherDescription(weather: WeatherData): string {
  if (weather.weather.length > 0) {
    return weather.weather[0].description.charAt(0).toUpperCase() + weather.weather[0].description.slice(1)
  }
  return 'N/A'
}

export function getWeatherEmoji(iconCode: string): string {
  const emojiMap: Record<string, string> = {
    '01d': '☀️',  // clear sky day
    '01n': '🌙',  // clear sky night
    '02d': '⛅',  // few clouds day
    '02n': '☁️',  // few clouds night
    '03d': '☁️',  // scattered clouds day
    '03n': '☁️',  // scattered clouds night
    '04d': '☁️',  // broken clouds day
    '04n': '☁️',  // broken clouds night
    '09d': '🌧️',  // shower rain day
    '09n': '🌧️',  // shower rain night
    '10d': '🌧️',  // rain day
    '10n': '🌧️',  // rain night
    '11d': '⛈️',  // thunderstorm day
    '11n': '⛈️',  // thunderstorm night
    '13d': '❄️',  // snow day
    '13n': '❄️',  // snow night
    '50d': '🌫️',  // mist day
    '50n': '🌫️',  // mist night
  }
  return emojiMap[iconCode] || '🌤️'
}

export function groupForecastByDay(forecast: ForecastData) {
  const grouped: Record<string, ForecastData['list']> = {}

  forecast.list.forEach((item) => {
    const date = item.dt_txt.split(' ')[0]
    if (!grouped[date]) {
      grouped[date] = []
    }
    grouped[date].push(item)
  })

  return grouped
}
