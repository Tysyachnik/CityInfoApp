import { Favorites } from './favorites-city.interface';

export interface FavoritesSortedByTemp extends Favorites {
  temperature: number;
}
