'use client'

import React from 'react'
import { WeatherData } from '@/lib/weather-api'
import {
  formatTemperature,
  formatWindSpeed,
  formatVisibility,
  formatPressure,
  getWindDirection,
  getWeatherDescription,
  getWeatherEmoji,
  formatTime,
} from '@/lib/weather-utils'

interface WeatherCardProps {
  weather: WeatherData
  units?: 'metric' | 'imperial'
}

export default function WeatherCard({ weather, units = 'metric' }: WeatherCardProps) {
  const temp = formatTemperature(weather.main.temp, units)
  const feelsLike = formatTemperature(weather.main.feels_like, units)
  const tempMin = formatTemperature(weather.main.temp_min, units)
  const tempMax = formatTemperature(weather.main.temp_max, units)
  const windSpeed = formatWindSpeed(weather.wind.speed, units)
  const windDir = getWindDirection(weather.wind.deg)
  const visibility = formatVisibility(weather.visibility)
  const pressure = formatPressure(weather.main.pressure)
  const description = getWeatherDescription(weather)
  const emoji = getWeatherEmoji(weather.weather[0]?.icon || '01d')
  const sunrise = formatTime(weather.sys.sunrise, weather.timezone)
  const sunset = formatTime(weather.sys.sunset, weather.timezone)

  return (
    <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg shadow-lg p-6 text-white">
      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-3xl font-bold">{weather.name}, {weather.sys.country}</h2>
          <p className="text-blue-100 text-sm mt-1">{description}</p>
        </div>
        <div className="text-6xl">{emoji}</div>
      </div>

      {/* Main Temperature */}
      <div className="mb-6">
        <div className="text-6xl font-bold">{temp}</div>
        <p className="text-blue-100 mt-2">Feels like {feelsLike}</p>
      </div>

      {/* Temperature Range */}
      <div className="grid grid-cols-2 gap-4 mb-6 bg-blue-500 bg-opacity-50 rounded-lg p-4">
        <div>
          <p className="text-blue-100 text-sm">Min</p>
          <p className="text-xl font-semibold">{tempMin}</p>
        </div>
        <div>
          <p className="text-blue-100 text-sm">Max</p>
          <p className="text-xl font-semibold">{tempMax}</p>
        </div>
      </div>

      {/* Weather Details Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-blue-500 bg-opacity-30 rounded-lg p-4">
          <p className="text-blue-100 text-sm mb-1">Wind</p>
          <p className="text-lg font-semibold">{windSpeed}</p>
          <p className="text-blue-100 text-xs mt-1">{windDir}</p>
        </div>
        <div className="bg-blue-500 bg-opacity-30 rounded-lg p-4">
          <p className="text-blue-100 text-sm mb-1">Humidity</p>
          <p className="text-lg font-semibold">{weather.main.humidity}%</p>
        </div>
        <div className="bg-blue-500 bg-opacity-30 rounded-lg p-4">
          <p className="text-blue-100 text-sm mb-1">Visibility</p>
          <p className="text-lg font-semibold">{visibility}</p>
        </div>
        <div className="bg-blue-500 bg-opacity-30 rounded-lg p-4">
          <p className="text-blue-100 text-sm mb-1">Pressure</p>
          <p className="text-lg font-semibold">{pressure}</p>
        </div>
      </div>

      {/* Sun Times */}
      <div className="grid grid-cols-2 gap-4 bg-blue-500 bg-opacity-30 rounded-lg p-4">
        <div>
          <p className="text-blue-100 text-sm mb-1">🌅 Sunrise</p>
          <p className="font-semibold">{sunrise}</p>
        </div>
        <div>
          <p className="text-blue-100 text-sm mb-1">🌇 Sunset</p>
          <p className="font-semibold">{sunset}</p>
        </div>
      </div>
    </div>
  )
}
