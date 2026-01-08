import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { SearchHistory } from '../../../shared/services/search-history';
import { DatePipe } from '@angular/common';
import { Favorites } from '../../../shared/interfaces/favorites-city.interface';
import { SearchHistoryItem } from '../../../shared/interfaces/search-history-item';
import { TranslatePipe } from '../../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-history-searching',
  standalone: true,
  imports: [DatePipe, TranslatePipe],
  templateUrl: './history-searching.html',
  styleUrl: './history-searching.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HistorySearching {
  historyService = inject(SearchHistory);
  history = this.historyService.history;

  constructor(private router: Router) {}

  openCity(city: SearchHistoryItem) {
    this.router.navigate(['/city'], {
      queryParams: { lat: city.lat, lon: city.lon, name: city.name },
    });
  }

  clearHistory() {
    this.historyService.clearHistory();
  }
}
