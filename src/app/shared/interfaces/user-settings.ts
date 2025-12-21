import { City } from './city';

export interface UserSettings {
  units: 'metric' | 'imperial';
  lang: 'ru' | 'en';
  theme: 'light' | 'dark' | 'auto';
  defaultCity: City;
}
