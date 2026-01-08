import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  inject,
  signal,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { WeatherService } from '../services/weather-service';
import { SearchHistory } from '../../../shared/services/search-history';
import { FavoritesCities } from '../../../shared/services/favorites-cities.service';
import { City } from '../../../shared/interfaces/city';
import { CityComparison } from '../../comparingCities/services/city-comparison';
import { DailyForecast } from '../../../shared/interfaces/daily-forecast';
import { CurrentWeather } from '../../../shared/interfaces/current-weather';
import { SettingsService } from '../../../shared/services/settings-service';
import { OneCityChart } from '../components/one-city-chart/one-city-chart';
import { DatePipe, NgClass } from '@angular/common';
import { WeatherMetric } from '../../../shared/enums/weather-metrics.enum';
import { HistoryWeather } from '../../../shared/interfaces/history-weather.interface';
import { calcDistanceKm } from '../../../shared/utilits/calc-distance-km.util';
import { SelectedCityStore } from '../../../shared/services/selected-city-store';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CurrencyRates } from '../components/currency-rates/currency-rates';
import { SunriseSunset } from '../components/sunrise-sunset/sunrise-sunset';
import { WeatherTheme } from '../../../shared/types/weather-theme.type';
import { mapWeatherToTheme } from '../../../shared/utilits/mapWeatherToTheme.util';

const NEARBY_RADIUS_KM = 300;

@Component({
  selector: 'app-city-info',
  standalone: true,
  imports: [OneCityChart, DatePipe, CurrencyRates, SunriseSunset, NgClass],
  templateUrl: './city-info.html',
  styleUrl: './city-info.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CityInfo {
  cityName: string = '';
  lat: number;
  lon: number;
  currentWeather = signal<CurrentWeather | null>(null);
  forecast = signal<DailyForecast[]>([]);
  historyWeather = signal<HistoryWeather[]>([]);
  favorites = inject(FavoritesCities);
  comparisonCities = inject(CityComparison);
  settings = inject(SettingsService);
  cityStore = inject(SelectedCityStore);
  countryCode = computed(() => {
    const weather = this.currentWeather();
    return weather?.country ?? '';
  });
  nearbyCities = computed(() => this.cityStore.nearbyCities());
  chartData = computed(() => [
    {
      name: this.metric() === WeatherMetric.Temperature ? 'Temperature' : 'Precipitation',
      series: this.forecast().map((day) => ({
        name: day.date,
        value:
          this.metric() === WeatherMetric.Temperature ? day.max_temperature : day.precipitation,
      })),
    },
  ]);
  city = computed<City | null>(() => {
    const weather = this.currentWeather();
    if (!weather) return null;

    return {
      name: this.cityName,
      lat: this.lat,
      lon: this.lon,
      country: weather.country,
    };
  });
  isFavorite = computed(() => {
    const city = this.city();
    return city ? this.favorites.isFavorite(city) : false;
  });
  weatherTheme = computed<WeatherTheme>(() => {
    const weather = this.currentWeather();
    if (!weather) return 'weather-default';

    return mapWeatherToTheme(weather.main);
  });

  weatherImgLink: string = 'https://openweathermap.org/img/wn/';
  metric = signal<WeatherMetric>(WeatherMetric.Temperature);
  WeatherMetric = WeatherMetric;
  private destroyRef = inject(DestroyRef);

  constructor(
    private route: ActivatedRoute,
    private weather: WeatherService,
    private history: SearchHistory
  ) {
    this.cityName = this.route.snapshot.queryParamMap.get('name')!;
    this.lat = Number(this.route.snapshot.queryParamMap.get('lat'));
    this.lon = Number(this.route.snapshot.queryParamMap.get('lon'));

    effect(() => {
      const unit = this.settings.unit();

      this.weather
        .getWeather(this.lat, this.lon)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe((res) => {
          this.currentWeather.set(res);

          this.history.addToHistory({
            name: this.cityName,
            country: res.country,
            lat: this.lat,
            lon: this.lon,
            timestamp: Date.now(),
          });
        });

      this.weather
        .getForecast(this.lat, this.lon)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe((res) => {
          this.forecast.set(res);
        });
    });

    effect(() => {
      this.weather
        .getHistoryWeather(this.lat, this.lon)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe((res) => {
          this.historyWeather.set(res);
        });
    });

    effect(() => {
      const base = this.cityStore.selectedCity();
      if (!base) return;

      this.weather
        .searchCitiesByCountryAndState(base.country, base.state)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe((cities) => {
          const nearby = cities
            .map((city) => ({
              ...city,
              distanceKm: Math.round(calcDistanceKm(base.lat, base.lon, city.lat, city.lon)),
            }))
            .filter(
              (city) =>
                city.distanceKm > 0 &&
                city.distanceKm < NEARBY_RADIUS_KM &&
                city.country === base.country
            );

          this.cityStore.nearbyCities.set(nearby);
        });
    });
  }

  toggleToFavorites() {
    const city = this.city();
    if (!city) return;

    if (this.favorites.isFavorite(city)) {
      this.favorites.removeFromFavs(city);
    } else {
      this.favorites.addToFavorites(city);
    }
  }

  addToComparisonCities() {
    this.comparisonCities.addCity({
      city: { name: this.cityName, lat: this.lat, lon: this.lon, country: '' },
      current: this.currentWeather(),
      forecast: this.forecast(),
    });
  }

  reccommendationToWheather(weather: CurrentWeather): string {
    if (weather.temperature < 0) return 'It is cold now. Wear warm clothes';
    if (weather.temperature > 30) return 'Hot temperature. Stay hydrated';
    if (weather.windSpeed > 10) return 'Be careful. Strong wind today';
    return 'Weather is comfortable. Enjoy';
  }

  saveAsDefaultCity() {
    const city = this.city();
    if (!city) return;

    this.settings.setDefaultCity(city);
  }
}
