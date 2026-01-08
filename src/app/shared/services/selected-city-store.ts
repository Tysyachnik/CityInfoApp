import { Injectable, signal } from '@angular/core';
import { SearchCityResults } from '../interfaces/search-city-results.interface';
import { NearbyCity } from '../interfaces/nearby-city.interface';

@Injectable({
  providedIn: 'root',
})
export class SelectedCityStore {
  selectedCity = signal<SearchCityResults | null>(null);
  nearbyCities = signal<NearbyCity[]>([]);

  clearSelectedCityStore() {
    this.selectedCity.set(null);
    this.nearbyCities.set([]);
  }
}
