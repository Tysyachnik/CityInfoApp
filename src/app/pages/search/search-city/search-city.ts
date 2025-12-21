import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { WeatherService } from '../../../shared/services/weather-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-search-city',
  standalone: true,
  imports: [],
  templateUrl: './search-city.html',
  styleUrl: './search-city.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchCity {
  searchResults = signal<any[]>([]);

  constructor(private weather: WeatherService, private router: Router) {}

  searchCity(cityQuery: string) {
    if (cityQuery.length < 3) return;

    this.weather.searchCity(cityQuery).subscribe((result) => {
      this.searchResults.set(result);
    });
  }

  openCity(city: any) {
    this.router.navigate(['/city', city], {
      queryParams: { lat: city.lat, lon: city.lon },
    });
  }
}
