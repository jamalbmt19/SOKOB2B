'use client'

import React, { useState } from 'react'
import { Search, Loader, AlertCircle } from 'lucide-react'

interface WeatherSearchProps {
  onSearch: (city: string) => Promise<void>
  loading?: boolean
  error?: string | null
}

export default function WeatherSearch({ onSearch, loading = false, error = null }: WeatherSearchProps) {
  const [input, setInput] = useState('')
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)

  const popularCities = ['London', 'New York', 'Tokyo', 'Paris', 'Sydney', 'Dubai', 'Singapore', 'Berlin']

  const handleInputChange = (value: string) => {
    setInput(value)
    
    if (value.length > 0) {
      const filtered = popularCities.filter((city) =>
        city.toLowerCase().includes(value.toLowerCase())
      )
      setSuggestions(filtered)
      setShowSuggestions(true)
    } else {
      setSuggestions([])
      setShowSuggestions(false)
    }
  }

  const handleSearch = async (e: React.FormEvent, city?: string) => {
    e.preventDefault()
    const searchCity = city || input.trim()
    
    if (searchCity) {
      await onSearch(searchCity)
      setInput('')
      setSuggestions([])
      setShowSuggestions(false)
    }
  }

  const handleSuggestionClick = async (city: string) => {
    await onSearch(city)
    setInput('')
    setSuggestions([])
    setShowSuggestions(false)
  }

  return (
    <div className="w-full max-w-2xl mx-auto mb-8">
      <form onSubmit={handleSearch} className="relative">
        <div className="relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => handleInputChange(e.target.value)}
            placeholder="Search for a city..."
            className="w-full px-6 py-4 text-lg border-2 border-blue-300 rounded-full focus:outline-none focus:border-blue-500 shadow-lg"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading}
            className="absolute right-2 p-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 disabled:bg-gray-400 transition-colors"
          >
            {loading ? <Loader className="w-6 h-6 animate-spin" /> : <Search className="w-6 h-6" />}
          </button>
        </div>

        {/* Suggestions Dropdown */}
        {showSuggestions && suggestions.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
            {suggestions.map((city) => (
              <button
                key={city}
                type="button"
                onClick={(e) => {
                  e.preventDefault()
                  handleSuggestionClick(city)
                }}
                className="w-full px-6 py-3 text-left hover:bg-blue-50 border-b border-gray-100 last:border-b-0 transition-colors"
              >
                <span className="text-gray-800 font-medium">{city}</span>
              </button>
            ))}
          </div>
        )}
      </form>

      {/* Error Message */}
      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3 text-red-700">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Popular Cities */}
      <div className="mt-6">
        <p className="text-sm text-gray-600 mb-3 font-semibold">Popular cities:</p>
        <div className="flex flex-wrap gap-2">
          {popularCities.map((city) => (
            <button
              key={city}
              onClick={(e) => handleSuggestionClick(city)}
              className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200 transition-colors font-medium text-sm"
              disabled={loading}
            >
              {city}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
