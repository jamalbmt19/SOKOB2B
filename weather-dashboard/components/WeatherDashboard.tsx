'use client'

import React, { useState, useEffect } from 'react'
import { getCurrentWeather, getForecast, WeatherData, ForecastData } from '@/lib/weather-api'
import WeatherSearch from './WeatherSearch'
import WeatherCard from './WeatherCard'
import ForecastCard from './ForecastCard'
import { Cloud } from 'lucide-react'

export default function WeatherDashboard() {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [forecast, setForecast] = useState<ForecastData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [units, setUnits] = useState<'metric' | 'imperial'>('metric')
  const [currentCity, setCurrentCity] = useState('London')

  // Fetch weather on component mount and when city changes
  useEffect(() => {
    fetchWeather(currentCity)
  }, [currentCity])

  const fetchWeather = async (city: string) => {
    setLoading(true)
    setError(null)

    try {
      const [weatherData, forecastData] = await Promise.all([
        getCurrentWeather(city, units),
        getForecast(city, units),
      ])

      setWeather(weatherData)
      setForecast(forecastData)
      setCurrentCity(city)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch weather data'
      setError(errorMessage)
      setWeather(null)
      setForecast(null)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async (city: string) => {
    await fetchWeather(city)
  }

  const toggleUnits = () => {
    setUnits(units === 'metric' ? 'imperial' : 'metric')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-300 to-blue-50 py-8 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 text-center">
        <div className="flex items-center justify-center mb-4">
          <Cloud className="w-10 h-10 text-blue-600 mr-3" />
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-800">Weather Dashboard</h1>
        </div>
        <p className="text-gray-600 text-lg">Real-time weather information for any city</p>
      </div>

      {/* Search Bar */}
      <WeatherSearch onSearch={handleSearch} loading={loading} error={error} />

      {/* Unit Toggle */}
      <div className="flex justify-center mb-8">
        <button
          onClick={toggleUnits}
          className="px-6 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors font-semibold"
        >
          Switch to {units === 'metric' ? '°F' : '°C'}
        </button>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex justify-center items-center py-12">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-400 rounded-full animate-bounce mx-auto mb-4"></div>
            <p className="text-gray-700 text-lg font-semibold">Loading weather data...</p>
          </div>
        </div>
      )}

      {/* Weather Display */}
      {!loading && weather && (
        <div className="max-w-4xl mx-auto space-y-8">
          <WeatherCard weather={weather} units={units} />
          {forecast && <ForecastCard forecast={forecast} units={units} />}
        </div>
      )}

      {/* No Data State */}
      {!loading && !weather && !error && (
        <div className="flex justify-center items-center py-12">
          <div className="text-center">
            <Cloud className="w-16 h-16 text-blue-300 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">Search for a city to get started</p>
          </div>
        </div>
      )}
    </div>
  )
}
