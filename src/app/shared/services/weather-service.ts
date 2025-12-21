import { Injectable, signal } from '@angular/core';
import { CityWeather } from '../interfaces/city-weather';
import { City } from '../interfaces/city';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class WeatherService {
  favorites = signal<CityWeather[]>([]);
  history = signal<City[]>([]);

  private apiUrl = 'https://api.openweathermap.org';

  constructor(private http: HttpClient) {}

  searchCity(query: string) {
    return this.http.get<any[]>(`${this.apiUrl}/geo/1.0/direct?q=${query}&limit=5`);
  }

  getWeather(lat: number, lon: number) {
    return this.http.get(`${this.apiUrl}/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric`);
  }

  getForecast(lat: number, lon: number) {
    return this.http.get(`${this.apiUrl}/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric`);
  }
}
