import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { SearchCityResults } from '../../../shared/interfaces/search-city-results.interface';
import { WeatherService } from '../../city/services/weather-service';
import { SelectedCityStore } from '../../../shared/services/selected-city-store';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TranslatePipe } from '../../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-search-city',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './search-city.html',
  styleUrl: './search-city.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchCity {
  searchResults = signal<SearchCityResults[]>([]);
  filtersForSearch = signal<{ country?: string; state?: string }>({});

  filteredCities = computed(() => {
    const { country, state } = this.filtersForSearch();
    const countryFilter = country?.trim().toUpperCase();
    const stateFilter = state?.trim().toUpperCase();

    return this.searchResults().filter((city) => {
      if (countryFilter) {
        if (!city.country.toUpperCase().startsWith(countryFilter)) return false;
      }

      if (stateFilter) {
        if (!city.state) return false;
        if (!city.state.toUpperCase().startsWith(stateFilter)) return false;
      }
      return true;
    });
  });

  private cityStore = inject(SelectedCityStore);
  private destroyRef = inject(DestroyRef);
  private weather = inject(WeatherService);
  private router = inject(Router);

  searchCity(cityQuery: string) {
    if (cityQuery.length < 3) {
      this.searchResults.set([]);
      return;
    }

    this.weather
      .searchCity(cityQuery)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((cities) => {
        this.searchResults.set(cities);
      });
  }

  openCity(city: SearchCityResults) {
    this.cityStore.selectedCity.set(city);

    this.router.navigate(['/city'], {
      queryParams: { lat: city.lat, lon: city.lon, name: city.name },
    });
  }

  putCountryName(value: string) {
    this.filtersForSearch.update((filtred) => ({ ...filtred, country: value || undefined }));
  }

  putState(value: string) {
    this.filtersForSearch.update((filtred) => ({
      ...filtred,
      state: value || undefined,
    }));
  }
}
