import { computed, inject, Injectable, signal } from '@angular/core';
import { CityWeather } from '../../../shared/interfaces/city-weather';
import { storage } from '../../../shared/utilits/storage.util';
import { CompareMertic } from '../../../shared/enums/compare-metrics.enum';
import { DailyForecast } from '../../../shared/interfaces/daily-forecast';
import { SettingsService } from '../../../shared/services/settings-service';

const STORAGE_KEY = 'compare-cities';
const MAX_CITIES = 3;

@Injectable({
  providedIn: 'root',
})
export class CityComparison {
  cities = computed(() => this.citiesSignal());

  chartData = computed(() => {
    return this.cities().map((city) => ({
      name: city.city.name,
      series: city.forecast.map((day) => ({
        name: new Date(day.date),
        value: this.takeMetricValue(day),
      })),
    }));
  });

  yAxisLabel = computed(() => {
    switch (this.metric()) {
      case CompareMertic.Humidity:
        return 'Humidity (%)';
      case CompareMertic.Wind:
        return 'Wind (m/s)';
      default:
        return `Temperature (${this.settings.unit() === 'celsius' ? '°C' : '°F'})`;
    }
  });

  xAxisLabel = computed(() => 'Date');

  metric = signal<CompareMertic>(CompareMertic.Temperature);

  private citiesSignal = signal<CityWeather[]>(storage.getData<CityWeather[]>(STORAGE_KEY, []));
  private settings = inject(SettingsService);

  addCity(city: CityWeather) {
    const exists = this.citiesSignal().some((elem) => elem.city.name === city.city.name);
    if (exists) return;
    if (this.citiesSignal().length >= MAX_CITIES) return;

    const updated = [...this.citiesSignal(), city];
    this.citiesSignal.set(updated);
    storage.setData(STORAGE_KEY, updated);
  }

  removeCity(city: CityWeather) {
    const updated = this.citiesSignal().filter((elem) => elem.city.name !== city.city.name);
    this.citiesSignal.set(updated);
    storage.setData(STORAGE_KEY, updated);
  }

  clearCities() {
    this.citiesSignal.set([]);
    storage.setData(STORAGE_KEY, []);
  }

  private takeMetricValue(day: DailyForecast): number {
    switch (this.metric()) {
      case CompareMertic.Humidity:
        return day.humidity;
      case CompareMertic.Wind:
        return day.wind;
      default:
        return day.max_temperature;
    }
  }
}
