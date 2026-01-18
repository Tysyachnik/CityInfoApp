import { computed, Injectable, signal } from '@angular/core';
import { SearchHistoryItem } from '../interfaces/search-history-item';
import { storage } from '../utilits/storage.util';

const STORAGE_KEY = 'search-history';
const MAX_ITEMS = 10;

@Injectable({
  providedIn: 'root',
})
export class SearchHistory {
  history = computed(() => this.historySignal());
  private historySignal = signal<SearchHistoryItem[]>(
    storage.getData<SearchHistoryItem[]>(STORAGE_KEY, []),
  );

  addToHistory(item: SearchHistoryItem) {
    const filtred = this.historySignal().filter(
      (elem) => elem.lat !== item.lat || elem.lon !== item.lon,
    );

    const updated = [item, ...filtred].slice(0, MAX_ITEMS);

    this.historySignal.set(updated);
  }

  clearHistory() {
    this.historySignal.set([]);
    storage.setData(STORAGE_KEY, []);
  }
}
