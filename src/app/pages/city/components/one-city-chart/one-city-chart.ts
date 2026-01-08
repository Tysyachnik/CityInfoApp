import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { ChartSeries } from '../../../../shared/interfaces/chart-series';
import { WeatherMetric } from '../../../../shared/enums/weather-metrics.enum';
import { SettingsService } from '../../../../shared/services/settings-service';

@Component({
  selector: 'app-one-city-chart',
  standalone: true,
  imports: [NgxChartsModule],
  templateUrl: './one-city-chart.html',
  styleUrl: './one-city-chart.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OneCityChart {
  data = input<ChartSeries[]>([]);
  metric = input<WeatherMetric>();
  settings = inject(SettingsService);

  yAxisLabel = computed(() => {
    if (this.metric() === WeatherMetric.Precipitation) {
      return 'Precipitations (mm)';
    }
    return `Temperature (${this.settings.unit() === 'celsius' ? '°C' : '°F'})`;
  });

  yAxisTickFormatting = (value: number) => {
    if (this.metric() === WeatherMetric.Precipitation) {
      return `${value} mm`;
    }
    return `${value}${this.settings.unit() === 'celsius' ? '°C' : '°F'}`;
  };
}
