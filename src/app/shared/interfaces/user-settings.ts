import { LanguageType } from '../types/language-settings.type';
import { Theme } from '../types/theme.type';
import { TemperatureUnit } from '../types/unit.type';
import { City } from './city';

export interface UserSettings {
  tempUnits: TemperatureUnit;
  theme: Theme;
  defaultCity?: City;
  language: LanguageType;
}
