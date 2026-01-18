import { computed, Injectable, signal } from '@angular/core';
import { storage } from '../utilits/storage.util';
import { Favorites } from '../interfaces/favorites-city.interface';
import { City } from '../interfaces/city';

const STORAGE_KEY = 'favorites';

@Injectable({
  providedIn: 'root',
})
export class FavoritesCities {
  favorites = computed(() => this.favoritesSignal());
  private favoritesSignal = signal<Favorites[]>(storage.getData<Favorites[]>(STORAGE_KEY, []));

  addToFavorites(city: City) {
    if (this.isFavorite(city)) return;

    const updated: Favorites[] = [
      {
        ...city,
        addedAt: Date.now(),
      },
      ...this.favoritesSignal(),
    ];

    this.favoritesSignal.set(updated);
    storage.setData(STORAGE_KEY, updated);
  }

  removeFromFavs(city: City) {
    const updated = this.favoritesSignal().filter(
      (elem) => elem.lat !== city.lat || elem.lon !== city.lon,
    );

    this.favoritesSignal.set(updated);
    storage.setData(STORAGE_KEY, updated);
  }

  isFavorite(city: City): boolean {
    return this.favoritesSignal().some((elem) => elem.lat === city.lat && elem.lon === city.lon);
  }
}
