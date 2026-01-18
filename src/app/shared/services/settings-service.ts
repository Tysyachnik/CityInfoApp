import { computed, Injectable, signal } from '@angular/core';
import { TemperatureUnit } from '../types/unit.type';
import { storage } from '../utilits/storage.util';
import { Theme } from '../types/theme.type';
import { UserSettings } from '../interfaces/user-settings';
import { City } from '../interfaces/city';
import { LanguageType } from '../types/language-settings.type';

const STORAGE_KEY = 'app-settings';

@Injectable({
  providedIn: 'root',
})
export class SettingsService {
  unit = computed(() => this.settingsSignal().tempUnits);
  theme = computed(() => this.settingsSignal().theme);
  settings = computed(() => this.settingsSignal());
  defaultCity = computed(() => this.settingsSignal().defaultCity);

  private settingsSignal = signal<UserSettings>(
    storage.getData<UserSettings>(STORAGE_KEY, {
      theme: 'light',
      tempUnits: 'celsius',
      defaultCity: undefined,
      language: 'en',
    }),
  );

  setUnit(tempUnits: TemperatureUnit) {
    this.updateSettings({ tempUnits });
  }

  setTheme(theme: Theme) {
    this.updateSettings({ theme });
  }

  setLang(language: LanguageType) {
    this.updateSettings({ language });
  }

  setDefaultCity(city: City) {
    this.updateSettings({ defaultCity: city });
  }

  clearDefaultCity() {
    this.updateSettings({ defaultCity: undefined });
  }

  private updateSettings(partial: Partial<UserSettings>) {
    const updated = { ...this.settingsSignal(), ...partial };
    this.settingsSignal.set(updated);
    storage.setData(STORAGE_KEY, updated);
  }
}
