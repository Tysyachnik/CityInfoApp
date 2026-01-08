import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CityComparison } from '../services/city-comparison';
import { CityWeather } from '../../../shared/interfaces/city-weather';
import { CompareCharts } from '../components/compare-charts/compare-charts';
import { CompareMertic } from '../../../shared/enums/compare-metrics.enum';
import { DatePipe } from '@angular/common';
import { TranslatePipe } from '../../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-compare-cities',
  standalone: true,
  imports: [CompareCharts, DatePipe, TranslatePipe],
  templateUrl: './compare-cities.html',
  styleUrl: './compare-cities.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompareCities {
  comparisonCities = inject(CityComparison);
  CompareMetric = CompareMertic;

  removeFromComparison(city: CityWeather) {
    this.comparisonCities.removeCity(city);
  }

  clearAll() {
    this.comparisonCities.clearCities();
  }

  setMetric(metric: CompareMertic) {
    this.comparisonCities.metric.set(metric);
  }
}
