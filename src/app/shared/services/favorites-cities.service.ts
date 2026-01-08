import { computed, Injectable, signal } from '@angular/core';
import { storage } from '../utilits/storage.util';
import { Favorites } from '../interfaces/favorites-city.interface';
import { City } from '../interfaces/city';

const STORAGE_KEY = 'favorites';

@Injectable({
  providedIn: 'root',
})
export class FavoritesCities {
  favorites = computed(() => this._favorites());
  private _favorites = signal<Favorites[]>(storage.getData<Favorites[]>(STORAGE_KEY, []));

  addToFavorites(city: City) {
    if (this.isFavorite(city)) return;

    const updated: Favorites[] = [
      {
        ...city,
        addedAt: Date.now(),
      },
      ...this._favorites(),
    ];

    this._favorites.set(updated);
    storage.setData(STORAGE_KEY, updated);
  }

  removeFromFavs(city: City) {
    const updated = this._favorites().filter(
      (elem) => elem.lat !== city.lat || elem.lon !== city.lon
    );

    this._favorites.set(updated);
    storage.setData(STORAGE_KEY, updated);
  }

  isFavorite(city: City): boolean {
    return this._favorites().some((elem) => elem.lat === city.lat && elem.lon === city.lon);
  }
}
