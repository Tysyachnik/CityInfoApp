import { SearchCityResults } from './search-city-results.interface';

export interface NearbyCity extends SearchCityResults {
  distanceKm: number;
}
