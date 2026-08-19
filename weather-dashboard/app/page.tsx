import WeatherDashboard from '@/components/WeatherDashboard'

export const metadata = {
  title: 'Weather Dashboard | Real-time Weather Information',
  description: 'Get real-time weather information for any city in the world. View current conditions, forecasts, and detailed weather metrics.',
}

export default function Home() {
  return <WeatherDashboard />
}
