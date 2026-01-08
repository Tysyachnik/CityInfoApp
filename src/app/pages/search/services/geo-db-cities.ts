import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { SearchCityResults } from '../../../shared/interfaces/search-city-results.interface';

@Injectable({
  providedIn: 'root',
})
export class GeoDbCities {
  // private apiGeoDbUrl = '/geo-db/v1/geo/cities';
  // constructor(private http: HttpClient) {}
  // searchCities(name: string) {
  //   return this.http
  //     .get<{ data: SearchCityResults[] }>(this.apiGeoDbUrl, {
  //       params: {
  //         namePrefix: name,
  //         limit: 10,
  //         sort: '-population',
  //       },
  //       headers: {
  //         'X-RapidAPI-Key': 'API_KEY',
  //         'X-RapidAPI-Host': 'wft-geo-db.p.rapidapi.com',
  //       },
  //     })
  //     .pipe(
  //       map((res) =>
  //         res.data.map((city) => ({
  //           name: city.name,
  //           latitude: city.latitude,
  //           longitude: city.longitude,
  //           country: city.country,
  //           region: city.region,
  //           population: city.population,
  //         }))
  //       )
  //     );
  // }
}
