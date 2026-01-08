import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { SettingsService } from '../../../shared/services/settings-service';
import { forkJoin, map, Observable } from 'rxjs';
import { DailyForecast } from '../../../shared/interfaces/daily-forecast';
import { ForecastApiResponse } from '../../../shared/interfaces/forecast-api-response';
import { CurrentWeather } from '../../../shared/interfaces/current-weather';
import { HistoryWeather } from '../../../shared/interfaces/history-weather.interface';
import { SearchCityResults } from '../../../shared/interfaces/search-city-results.interface';
import { OpenMeteoHistoryResponse } from '../../../shared/interfaces/open-meteo-history-response.interface';
import { OpenWeatherResponse } from '../../../shared/interfaces/open-weather-response.interface';

@Injectable({
  providedIn: 'root',
})
export class WeatherService {
  private apiUrl = 'https://api.openweathermap.org';
  private apiKey = '54c876c9b4774cd239174f871e625aac';
  private apiHistoryUrl = 'https://archive-api.open-meteo.com/v1/archive';
  private settings = inject(SettingsService);

  constructor(private http: HttpClient) {}

  searchCity(query: string) {
    return this.http.get<SearchCityResults[]>(`${this.apiUrl}/geo/1.0/direct`, {
      params: {
        q: query,
        limit: '10',
        appid: this.apiKey,
      },
    });
  }

  getWeather(lat: number, lon: number): Observable<CurrentWeather> {
    return this.http
      .get<OpenWeatherResponse>(`${this.apiUrl}/data/2.5/weather`, {
        params: {
          lat,
          lon,
          units: this.apiUnits(),
          appid: this.apiKey,
        },
      })
      .pipe(
        map((res) => ({
          temperature: res.main.temp,
          windSpeed: res.wind.speed,
          humidity: res.main.humidity,
          pressure: res.main.pressure,
          description: res.weather[0].description,
          main: res.weather[0].main,
          icon: res.weather[0].icon,
          country: res.sys.country,
        }))
      );
  }

  getForecast(lat: number, lon: number): Observable<DailyForecast[]> {
    return this.http
      .get<ForecastApiResponse>(`${this.apiUrl}/data/2.5/forecast`, {
        params: {
          lat,
          lon,
          units: this.apiUnits(),
          appid: this.apiKey,
        },
      })
      .pipe(
        map((result) => {
          const grouped = new Map<string, any[]>();

          result.list.forEach((item) => {
            const date = item.dt_txt.split(' ')[0];
            if (!grouped.has(date)) grouped.set(date, []);
            grouped.get(date)?.push(item);
          });

          return Array.from(grouped.entries())
            .slice(0, 5)
            .map(([date, items]) => {
              const rain = items.reduce((sum, curr) => sum + (curr.rain?.['3h'] ?? 0), 0);
              const snow = items.reduce((sum, curr) => sum + (curr.snow?.['3h'] ?? 0), 0);
              return {
                date,
                min_temperature: Math.min(...items.map((elem) => elem.main.temp_min)),
                max_temperature: Math.max(...items.map((elem) => elem.main.temp_max)),
                humidity: Math.round(
                  items.reduce((sum, curr) => sum + curr.main.humidity, 0) / items.length
                ),
                precipitation: rain + snow,
                precipitationType: rain > snow ? 'rain' : snow > 0 ? 'snow' : null,
                wind: Math.round(
                  items.reduce((sum, curr) => sum + curr.wind.speed, 0) / items.length
                ),
                icon: items[0].weather[0].icon,
              };
            });
        })
      );
  }

  getHistoryWeather(lat: number, lon: number, days = 7): Observable<HistoryWeather[]> {
    const startDate = new Date();
    const endDate = new Date();
    startDate.setDate(endDate.getDate() - days);

    const formatDate = (date: Date) => date.toISOString().split('T')[0];

    return this.http
      .get<OpenMeteoHistoryResponse>(this.apiHistoryUrl, {
        params: {
          latitude: lat,
          longitude: lon,
          start_date: formatDate(startDate),
          end_date: formatDate(endDate),
          daily: 'temperature_2m_max,temperature_2m_min',
          timezone: 'auto',
        },
      })
      .pipe(
        map((res) =>
          res.daily.time.map((date: string, idx: number) => ({
            date,
            maxTemp: this.convertTemp(res.daily.temperature_2m_max[idx]),
            minTemp: this.convertTemp(res.daily.temperature_2m_min[idx]),
          }))
        )
      );
  }

  searchCitiesByCountryAndState(country: string, state?: string) {
    const query = state ? `${state},${country}` : country;

    return this.http.get<SearchCityResults[]>(`${this.apiUrl}/geo/1.0/direct`, {
      params: {
        q: query,
        limit: '20',
        appid: this.apiKey,
      },
    });
  }

  private apiUnits() {
    return this.settings.unit() === 'celsius' ? 'metric' : 'imperial';
  }

  private convertTemp(temp: number): number {
    return this.settings.unit() === 'fahrenheit'
      ? Math.round((temp * 9) / 5 + 32)
      : Math.round(temp);
  }
}
