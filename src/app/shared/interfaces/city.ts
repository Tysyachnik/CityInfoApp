export interface City {
  name: string;
  country: string;
  lat: number;
  lon: number;
  region?: string;
  population?: number;
  distanceKm?: number;
}
