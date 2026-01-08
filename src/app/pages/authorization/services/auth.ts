import { computed, Injectable, signal } from '@angular/core';
import { storage } from '../../../shared/utilits/storage.util';
import { User } from '../../../shared/interfaces/user';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  currentUser = computed(() => this._currentUser());
  private users = storage.getData<User[]>('users', []);
  private _currentUser = signal<User | null>(storage.getData('currentUser', null));

  login(email: string, password: string): boolean {
    const user = this.users.find((user) => user.email === email && user.password === password);
    if (!user) return false;

    this._currentUser.set(user);
    storage.setData('currentUser', user);
    return true;
  }

  logout() {
    this._currentUser.set(null);
    storage.setData('currentUser', null);
  }

  register(email: string, password: string): boolean {
    if (this.users.some((user) => user.email === email)) {
      return false;
    }

    const newUser = { email, password };
    this.users.push(newUser);
    storage.setData('users', this.users);

    this._currentUser.set(newUser);
    storage.setData('currentUser', newUser);

    return true;
  }
}
