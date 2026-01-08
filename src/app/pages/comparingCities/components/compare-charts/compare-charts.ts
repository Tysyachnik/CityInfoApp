import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CityComparison } from '../../services/city-comparison';
import { NgxChartsModule } from '@swimlane/ngx-charts';

@Component({
  selector: 'app-compare-charts',
  standalone: true,
  imports: [NgxChartsModule],
  templateUrl: './compare-charts.html',
  styleUrl: './compare-charts.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompareCharts {
  comparison = inject(CityComparison);
  data = this.comparison.chartData;

  xLabel = this.comparison.xAxisLabel;
  yLabel = this.comparison.yAxisLabel;
}
