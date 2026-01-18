import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SunriseSunsetServise {
  private baseUrl = 'https://api.sunrise-sunset.org/json';
  private http = inject(HttpClient);

  sunriseSunsetInfo(
    lat: number,
    lon: number,
    date: string = new Date().toISOString().split('T')[0]
  ) {
    return this.http
      .get<any>(this.baseUrl, {
        params: { lat: `${lat}`, lng: `${lon}`, date },
      })
      .pipe(
        map((res) => ({
          sunrise: res.results.sunrise,
          sunset: res.results.sunset,
        }))
      );
  }
}
