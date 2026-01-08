import { City } from './city';
import { UserSettings } from './user-settings';

export interface User {
  email: string;
  password: string;
  // role: 'user' | 'admin';
  // favorites: City[];
  // settings: UserSettings;
}
