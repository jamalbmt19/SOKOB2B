'use client'

import React from 'react'
import { ForecastData } from '@/lib/weather-api'
import { formatTemperature, getDayOfWeek, getWeatherEmoji, formatTime } from '@/lib/weather-utils'

interface ForecastCardProps {
  forecast: ForecastData
  units?: 'metric' | 'imperial'
}

export default function ForecastCard({ forecast, units = 'metric' }: ForecastCardProps) {
  // Group forecast by day and take 1 entry per day (noon time)
  const dailyForecasts = new Map<string, (typeof forecast.list)[0]>()

  forecast.list.forEach((item) => {
    const date = item.dt_txt.split(' ')[0]
    const hour = parseInt(item.dt_txt.split(' ')[1])
    
    // Prefer 12:00 forecast, fallback to first available
    if (!dailyForecasts.has(date) || (hour >= 11 && hour <= 13)) {
      dailyForecasts.set(date, item)
    }
  })

  const days = Array.from(dailyForecasts.values()).slice(0, 5)

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-2xl font-bold mb-6 text-gray-800">5-Day Forecast</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {days.map((day) => {
          const emoji = getWeatherEmoji(day.weather[0]?.icon || '01d')
          const temp = formatTemperature(day.main.temp, units)
          const tempMin = formatTemperature(day.main.temp_min, units)
          const tempMax = formatTemperature(day.main.temp_max, units)
          const dayName = getDayOfWeek(day.dt)
          const description = day.weather[0]?.main || 'N/A'

          return (
            <div
              key={day.dt}
              className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 text-center hover:shadow-md transition-shadow"
            >
              <p className="font-bold text-gray-800 mb-2">{dayName}</p>
              <div className="text-4xl mb-3">{emoji}</div>
              <p className="text-sm text-gray-600 mb-3">{description}</p>
              <p className="text-lg font-bold text-gray-800 mb-2">{temp}</p>
              <div className="flex justify-around text-xs text-gray-600">
                <span>↓ {tempMin}</span>
                <span>↑ {tempMax}</span>
              </div>
              <div className="mt-3 pt-3 border-t border-blue-200">
                <p className="text-xs text-gray-600">💧 {day.main.humidity}%</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
