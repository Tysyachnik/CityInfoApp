import { computed, Injectable, signal } from '@angular/core';
import { storage } from '../../../shared/utilits/storage.util';
import { User } from '../../../shared/interfaces/user';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  currentUser = computed(() => this.currentUserSignal());
  private users = storage.getData<User[]>('users', []);
  private currentUserSignal = signal<User | null>(storage.getData('currentUser', null));

  login(email: string, password: string): boolean {
    const user = this.users.find((user) => user.email === email && user.password === password);
    if (!user) return false;

    this.currentUserSignal.set(user);
    storage.setData('currentUser', user);
    return true;
  }

  logout() {
    this.currentUserSignal.set(null);
    storage.setData('currentUser', null);
  }

  register(email: string, password: string): boolean {
    if (this.users.some((user) => user.email === email)) {
      return false;
    }

    const newUser = { email, password };
    this.users.push(newUser);
    storage.setData('users', this.users);

    this.currentUserSignal.set(newUser);
    storage.setData('currentUser', newUser);

    return true;
  }
}
