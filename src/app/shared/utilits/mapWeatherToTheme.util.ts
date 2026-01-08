import { WeatherTheme } from '../types/weather-theme.type';

export function mapWeatherToTheme(main: string): WeatherTheme {
  switch (main.toLowerCase()) {
    case 'clear':
      return 'weather-clear';
    case 'clouds':
      return 'weather-clouds';
    case 'rain':
    case 'drizzle':
      return 'weather-rain';
    case 'snow':
      return 'weather-snow';
    case 'thunderstorm':
      return 'weather-thunderstorm';
    default:
      return 'weather-default';
  }
}
