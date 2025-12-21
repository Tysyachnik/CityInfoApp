import { City } from './city';
import { CurrentWeather } from './current-weather';
import { DailyForecast } from './daily-forecast';

export interface CityWeather {
  city: City;
  current: CurrentWeather;
  forecast: DailyForecast[];
}
