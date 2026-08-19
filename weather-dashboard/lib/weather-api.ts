// Weather API client for OpenWeatherMap

export interface WeatherData {
  coord: {
    lon: number
    lat: number
  }
  weather: Array<{
    id: number
    main: string
    description: string
    icon: string
  }>
  main: {
    temp: number
    feels_like: number
    temp_min: number
    temp_max: number
    pressure: number
    humidity: number
  }
  wind: {
    speed: number
    deg: number
    gust?: number
  }
  clouds: {
    all: number
  }
  visibility: number
  dt: number
  sys: {
    type: number
    id: number
    country: string
    sunrise: number
    sunset: number
  }
  timezone: number
  id: number
  name: string
  cod: number
}

export interface ForecastData {
  list: Array<{
    dt: number
    main: {
      temp: number
      temp_min: number
      temp_max: number
      humidity: number
      pressure: number
    }
    weather: Array<{
      id: number
      main: string
      description: string
      icon: string
    }>
    clouds: {
      all: number
    }
    wind: {
      speed: number
      deg: number
    }
    visibility: number
    pop: number
    rain?: {
      '3h': number
    }
    sys: {
      pod: string
    }
    dt_txt: string
  }>
  city: {
    id: number
    name: string
    coord: {
      lat: number
      lon: number
    }
    country: string
    population: number
    timezone: number
    sunrise: number
    sunset: number
  }
}

const API_KEY = process.env.NEXT_PUBLIC_WEATHER_API_KEY
const BASE_URL = process.env.NEXT_PUBLIC_WEATHER_API_BASE_URL || 'https://api.openweathermap.org/data/2.5'

/**
 * Fetch current weather for a city
 */
export async function getCurrentWeather(
  city: string,
  units: 'metric' | 'imperial' = 'metric'
): Promise<WeatherData> {
  if (!API_KEY) {
    throw new Error('Weather API key not configured')
  }

  const params = new URLSearchParams({
    q: city,
    appid: API_KEY,
    units,
  })

  const response = await fetch(`${BASE_URL}/weather?${params}`)

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error(`City "${city}" not found`)
    }
    throw new Error(`Weather API error: ${response.statusText}`)
  }

  return response.json()
}

/**
 * Fetch 5-day weather forecast for a city
 */
export async function getForecast(
  city: string,
  units: 'metric' | 'imperial' = 'metric'
): Promise<ForecastData> {
  if (!API_KEY) {
    throw new Error('Weather API key not configured')
  }

  const params = new URLSearchParams({
    q: city,
    appid: API_KEY,
    units,
  })

  const response = await fetch(`${BASE_URL}/forecast?${params}`)

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error(`City "${city}" not found`)
    }
    throw new Error(`Weather API error: ${response.statusText}`)
  }

  return response.json()
}

/**
 * Fetch weather by coordinates
 */
export async function getWeatherByCoords(
  lat: number,
  lon: number,
  units: 'metric' | 'imperial' = 'metric'
): Promise<WeatherData> {
  if (!API_KEY) {
    throw new Error('Weather API key not configured')
  }

  const params = new URLSearchParams({
    lat: lat.toString(),
    lon: lon.toString(),
    appid: API_KEY,
    units,
  })

  const response = await fetch(`${BASE_URL}/weather?${params}`)

  if (!response.ok) {
    throw new Error(`Weather API error: ${response.statusText}`)
  }

  return response.json()
}

/**
 * Get weather icon URL from OpenWeatherMap
 */
export function getWeatherIconUrl(iconCode: string, size: '1x' | '2x' | '4x' = '2x'): string {
  return `https://openweathermap.org/img/wn/${iconCode}@${size}.png`
}
