export interface DailyForecast {
  date: string;
  min_temperature: number;
  max_temperature: number;
  humidity: number;
  wind: number;
  precipitation: number;
  precipitationType: 'rain' | 'snow' | null;
  icon: string;
}
