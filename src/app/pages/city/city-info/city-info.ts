import { ChangeDetectionStrategy, Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { WeatherService } from '../../../shared/services/weather-service';

@Component({
  selector: 'app-city-info',
  standalone: true,
  imports: [],
  templateUrl: './city-info.html',
  styleUrl: './city-info.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CityInfo implements OnInit {
  cityName: string = '';
  currentWeather = signal<any>(null);
  forecast = signal<any[]>([]);

  constructor(private route: ActivatedRoute, private weather: WeatherService) {}

  ngOnInit() {
    this.cityName = this.route.snapshot.paramMap.get('name')!;
    const lat = this.route.snapshot.queryParamMap.get('lat')!;
    const lon = this.route.snapshot.queryParamMap.get('lon')!;

    this.weather.getWeather(+lat, +lon).subscribe((res) => {
      this.currentWeather.set(res);
    });

    this.weather.getForecast(+lat, +lon).subscribe((res) => {
      this.forecast.set(res.list.slice(0, 5));
    });
  }
}
