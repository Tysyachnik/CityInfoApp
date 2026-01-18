import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { FavoritesCities } from '../../../shared/services/favorites-cities.service';
import { Router } from '@angular/router';
import { Favorites } from '../../../shared/interfaces/favorites-city.interface';
import { WeatherService } from '../../city/services/weather-service';
import { firstValueFrom } from 'rxjs';
import { favsViewMode } from '../../../shared/types/favorites-sort-view.type';
import { TranslatePipe } from '../../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-choosed-favorites-cities',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './choosed-favorites-cities.html',
  styleUrl: './choosed-favorites-cities.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChoosedFavoritesCities {
  favoritesService = inject(FavoritesCities);
  favorites = this.favoritesService.favorites;
  weather = inject(WeatherService);
  sortViewMode = signal<favsViewMode>('default');
  citiesWithWeather = signal<(Favorites & { temperature: number })[]>([]);
  baseList = computed(() => this.citiesWithWeather());
  sortedByTemp = computed(() => [...this.baseList()].sort((a, b) => b.temperature - a.temperature));
  groupedByCountry = computed(() => {
    const map = new Map<string, (Favorites & { temperature: number })[]>();

    for (const city of this.sortedByTemp()) {
      if (!map.has(city.country)) {
        map.set(city.country, []);
      }
      map.get(city.country)!.push(city);
    }

    return Array.from(map.entries()).map(([country, cities]) => ({
      country,
      cities,
    }));
  });

  listView = computed<(Favorites & { temperature: number })[]>(() => {
    switch (this.sortViewMode()) {
      case 'sortByTemp':
        return this.sortedByTemp();

      case 'default':
        return this.baseList();

      default:
        return [];
    }
  });

  groupView = computed<{ country: string; cities: (Favorites & { temperature: number })[] }[]>(
    () => {
      return this.sortViewMode() === 'groupByCountry' ? this.groupedByCountry() : [];
    }
  );

  private router = inject(Router);

  constructor() {
    effect(() => {
      if (!this.favorites().length) {
        this.citiesWithWeather.set([]);
        return;
      }
      this.loadWeather();
    });
  }

  openCity(city: Favorites) {
    this.router.navigate(['/city'], {
      queryParams: { lat: city.lat, lon: city.lon, name: city.name },
    });
  }

  removeFromFavs(city: Favorites) {
    this.favoritesService.removeFromFavs(city);
  }

  loadWeather() {
    Promise.all(
      this.favorites().map(async (city) => {
        const weather = await firstValueFrom(this.weather.getWeather(city.lat, city.lon));
        return {
          ...city,
          temperature: weather.temperature,
        };
      })
    ).then((res) => this.citiesWithWeather.set(res));
  }
}
