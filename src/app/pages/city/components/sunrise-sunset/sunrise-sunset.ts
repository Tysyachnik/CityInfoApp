import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  input,
  OnChanges,
  signal,
} from '@angular/core';
import { SunriseSunsetServise } from '../../services/sunrise-sunset-servise';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-sunrise-sunset',
  standalone: true,
  imports: [],
  templateUrl: './sunrise-sunset.html',
  styleUrl: './sunrise-sunset.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SunriseSunset implements OnChanges {
  lat = input<number | null>(null);
  lon = input<number | null>(null);

  sunrise = signal<string | null>(null);
  sunset = signal<string | null>(null);
  private destroyRef = inject(DestroyRef);
  private sunRiseSet = inject(SunriseSunsetServise);

  ngOnChanges() {
    const lat = this.lat();
    const lon = this.lon();
    if (lat == null || lon == null) return;

    this.sunRiseSet
      .sunriseSunsetInfo(lat, lon)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((res) => {
        this.sunrise.set(res.sunrise);
        this.sunset.set(res.sunset);
      });
  }
}
