import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  inject,
  resource,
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
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { CurrencyRates } from '../components/currency-rates/currency-rates';
import { SunriseSunset } from '../components/sunrise-sunset/sunrise-sunset';
import { WeatherTheme } from '../../../shared/types/weather-theme.type';
import { mapWeatherToTheme } from '../../../shared/utilits/mapWeatherToTheme.util';
import { firstValueFrom, map, of, take } from 'rxjs';
import { NearbyCity } from '../../../shared/interfaces/nearby-city.interface';
import { TemperatureUnit } from '../../../shared/types/unit.type';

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
  lat = signal<number>(1);
  lon = signal<number>(1);
  currentWeather = resource({
    params: () => {
      const lat = this.lat();
      const lon = this.lon();

      return {
        lat,
        lon,
        unit: this.settings.unit(),
      };
    },
    loader: async ({ params }) => {
      return firstValueFrom(this.weather.getWeather(params.lat, params.lon));
    },
  });
  forecast = resource({
    params: () => {
      const lat = this.lat();
      const lon = this.lon();
      return {
        lat,
        lon,
        unit: this.settings.unit(),
      };
    },
    loader: async ({ params }) => {
      return firstValueFrom(this.weather.getForecast(params.lat, params.lon));
    },
  });
  favorites = inject(FavoritesCities);
  comparisonCities = inject(CityComparison);
  settings = inject(SettingsService);
  cityStore = inject(SelectedCityStore);
  historyWeather = resource({
    params: () => {
      const lat = this.lat();
      const lon = this.lon();
      if (lat == null || lon == null) return;
      return {
        lat,
        lon,
      };
    },
    loader: async ({ params }) => {
      return firstValueFrom(this.weather.getHistoryWeather(params.lat, params.lon));
    },
  });
  countryCode = computed(() => {
    const weather = this.currentWeather.value();
    return weather?.country ?? '';
  });
  nearbyCitiesResource = resource({
    params: () => {
      const base = this.cityStore.selectedCity();
      if (!base) return;

      return {
        country: base.country,
        state: base.state,
        lat: base.lat,
        lon: base.lon,
      };
    },
    loader: async ({ params }) => {
      if (!params) return [];

      return firstValueFrom(
        this.weather.searchCitiesByCountryAndState(params.country, params.state).pipe(
          take(1),
          map((cities) =>
            cities
              .map((city) => ({
                ...city,
                distanceKm: Math.round(calcDistanceKm(params.lat, params.lon, city.lat, city.lon)),
              }))
              .filter(
                (city) =>
                  city.distanceKm > 0 &&
                  city.distanceKm < NEARBY_RADIUS_KM &&
                  city.country === params.country,
              ),
          ),
        ),
      );
    },
  });
  nearbyCities = computed(() => this.nearbyCitiesResource.value() ?? []);
  chartData = computed(() => {
    const forecast = this.forecast.value();
    const metric = this.metric();
    if (!forecast) {
      return [];
    }

    return [
      {
        name: metric === WeatherMetric.Temperature ? 'Temperature' : 'Precipitation',
        series: forecast.map((day) => ({
          name: day.date,
          value: metric === WeatherMetric.Temperature ? day.max_temperature : day.precipitation,
        })),
      },
    ];
  });
  city = computed<City | null>(() => {
    const weather = this.currentWeather.value();
    if (!weather) return null;

    const lat = this.lat();
    const lon = this.lon();
    if (lat == null || lon == null) return null;

    return {
      name: this.cityName,
      lat,
      lon,
      country: weather.country,
    };
  });
  isFavorite = computed(() => {
    const city = this.city();
    return city ? this.favorites.isFavorite(city) : false;
  });
  weatherTheme = computed<WeatherTheme>(() => {
    const weather = this.currentWeather.value();
    if (!weather) return 'weather-default';

    return mapWeatherToTheme(weather.main);
  });
  wheatherRecomendation = computed(() => {
    const weather = this.currentWeather.value();
    if (!weather) return null;

    if (weather.temperature < 0) return 'It is cold now. Wear warm clothes';
    if (weather.temperature > 30) return 'Hot temperature. Stay hydrated';
    if (weather.windSpeed > 10) return 'Be careful. Strong wind today';
    return 'Weather is comfortable. Enjoy';
  });

  weatherImgLink: string = 'https://openweathermap.org/img/wn/';
  metric = signal<WeatherMetric>(WeatherMetric.Temperature);
  WeatherMetric = WeatherMetric;

  private historyAdded = signal(false);
  private nearbySetted = signal(false);
  private route = inject(ActivatedRoute);
  private weather = inject(WeatherService);
  private history = inject(SearchHistory);

  constructor() {
    this.cityName = this.route.snapshot.queryParamMap.get('name')!;
    const lat = Number(this.route.snapshot.queryParamMap.get('lat'));
    const lon = Number(this.route.snapshot.queryParamMap.get('lon'));

    if (!Number.isFinite(lat) || !Number.isFinite(lon)) return;

    this.lat.set(lat);
    this.lon.set(lon);

    effect(() => {
      const weather = this.currentWeather.value();
      const lat = this.lat();
      const lon = this.lon();
      if (!weather || this.historyAdded()) return;

      this.history.addToHistory({
        name: this.cityName,
        country: weather.country,
        lat,
        lon,
        timestamp: Date.now(),
      });

      this.historyAdded.set(true);
    });

    effect(() => {
      const cities = this.nearbyCitiesResource.value();
      if (!cities || this.nearbySetted()) return;

      this.cityStore.nearbyCities.set(cities);
      this.nearbySetted.set(true);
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
    const current = this.currentWeather.value();
    const forecast = this.forecast.value();
    const lat = this.lat();
    const lon = this.lon();
    if (!current || !forecast) return;
    if (lat == null || lon == null) return;

    this.comparisonCities.addCity({
      city: { name: this.cityName, lat, lon, country: '' },
      current,
      forecast,
    });
  }

  saveAsDefaultCity() {
    const city = this.city();
    if (!city) return;

    this.settings.setDefaultCity(city);
  }
}
