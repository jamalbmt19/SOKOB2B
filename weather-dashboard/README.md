# 🌤️ Weather Dashboard

A modern, responsive weather dashboard built with Next.js 14, React, TypeScript, and Tailwind CSS. Fetches real-time weather data from the OpenWeatherMap API.

## Features

✨ **Real-time Weather Data**
- Current weather conditions for any city
- 5-day weather forecast
- Detailed metrics: temperature, humidity, wind speed, pressure, visibility
- Sun rise/set times

🎨 **Beautiful UI**
- Modern, responsive design
- Gradient backgrounds with smooth animations
- Mobile-first approach
- Weather emoji indicators

🔍 **Smart Search**
- City search with autocomplete suggestions
- Popular city quick-links
- Error handling for invalid cities

🌡️ **Unit Toggle**
- Switch between Celsius/Fahrenheit
- Switch between metric/imperial units
- Persistent state management

⚡ **Performance**
- Client-side caching with React hooks
- Optimized re-renders
- Fast API calls with proper error handling

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- OpenWeatherMap API key (free tier available)

### Installation

1. **Clone or extract the project**

```bash
cd weather-dashboard
```

2. **Install dependencies**

```bash
npm install
```

3. **Get your API key**

   - Go to [openweathermap.org](https://openweathermap.org)
   - Sign up for a free account
   - Navigate to API keys section
   - Copy your API key

4. **Set up environment variables**

```bash
cp .env.example .env.local
```

Then edit `.env.local` and add your API key:

```
NEXT_PUBLIC_WEATHER_API_KEY=your_api_key_here
NEXT_PUBLIC_WEATHER_API_BASE_URL=https://api.openweathermap.org/data/2.5
```

5. **Run the development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
weather-dashboard/
├── app/                          # Next.js app directory
│   ├── page.tsx                 # Home page
│   ├── layout.tsx               # Root layout
│   └── globals.css              # Global styles
├── components/                   # React components
│   ├── WeatherDashboard.tsx     # Main dashboard component
│   ├── WeatherCard.tsx          # Current weather card
│   ├── ForecastCard.tsx         # 5-day forecast
│   └── WeatherSearch.tsx        # Search bar with suggestions
├── lib/
│   ├── weather-api.ts           # API client & types
│   └── weather-utils.ts         # Utility functions
├── public/                       # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── README.md
```

## Key Components

### WeatherCard
Displays current weather conditions with:
- Temperature and "feels like" temp
- Weather description with emoji
- Min/max temperatures
- Wind speed and direction
- Humidity, pressure, visibility
- Sunrise/sunset times

### ForecastCard
Shows 5-day forecast with:
- Daily weather icons
- Temperature range
- Humidity levels
- Weather conditions

### WeatherSearch
Provides:
- City search input
- Autocomplete suggestions
- Popular city buttons
- Error messaging

## API Reference

The app uses OpenWeatherMap's free API:

**Endpoints Used:**
- `/weather` - Current weather data
- `/forecast` - 5-day forecast data

**Rate Limits:** 1,000 calls/day on free tier

**Response Caching:** Data is cached in component state

## Utilities

### weather-api.ts
- `getCurrentWeather()` - Fetch current weather
- `getForecast()` - Get 5-day forecast
- `getWeatherByCoords()` - Weather by latitude/longitude
- `getWeatherIconUrl()` - Get icon URLs

### weather-utils.ts
- `formatTemperature()` - Format temps with units
- `formatWindSpeed()` - Format wind data
- `formatVisibility()` - Format visibility
- `getWindDirection()` - Convert degrees to compass
- `getWeatherEmoji()` - Get emoji for conditions
- `groupForecastByDay()` - Group forecast data

## Customization

### Change Default City
Edit `WeatherDashboard.tsx`:
```tsx
const [currentCity, setCurrentCity] = useState('Tokyo') // Change here
```

### Add More Cities to Popular List
Edit `WeatherSearch.tsx`:
```tsx
const popularCities = ['London', 'New York', 'Tokyo', ...]
```

### Modify Color Scheme
Edit `tailwind.config.js` to customize colors and theme.

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables:
   - `NEXT_PUBLIC_WEATHER_API_KEY`: Your OpenWeatherMap API key
5. Click Deploy

### Deploy to Other Platforms

**Build first:**
```bash
npm run build
npm start
```

Then deploy the `.next` folder to your hosting platform.

## Performance Optimization

- **API Caching:** Weather data cached in component state
- **Code Splitting:** Components are code-split automatically
- **Image Optimization:** Weather icons from CDN
- **CSS Optimization:** Tailwind purges unused styles

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Error Handling

The app gracefully handles:
- Invalid city names
- API connection errors
- Missing API keys
- Network timeouts

## Future Enhancements

- [ ] Location-based weather (GPS)
- [ ] Multiple city comparison
- [ ] Air quality index display
- [ ] Hourly forecast
- [ ] Weather alerts
- [ ] Historical weather data
- [ ] Dark mode toggle
- [ ] Save favorite cities
- [ ] Weather maps integration
- [ ] PWA support

## Troubleshooting

### \"City not found\" error
- Ensure you're entering a valid city name
- Try with just the city name (no country code)
- Check OpenWeatherMap docs for supported cities

### API key errors
- Verify your key is correct in `.env.local`
- Ensure `NEXT_PUBLIC_` prefix for client-side access
- Check rate limits on your OpenWeatherMap account

### No data displaying
- Check browser console for errors
- Verify network requests in DevTools
- Ensure `.env.local` is properly configured

## License

MIT

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [OpenWeatherMap API](https://openweathermap.org/api)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript Docs](https://www.typescriptlang.org/docs)
