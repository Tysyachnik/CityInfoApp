import { Injectable, signal } from '@angular/core';
import { Unit } from '../types/unit.type';
import { storage } from '../utilits/storage.util';
import { Theme } from '../types/theme.type';

@Injectable({
  providedIn: 'root',
})
export class SettingsService {
  unit = signal<Unit>(storage.getData('unit', 'metric'));
  theme = signal<Theme>(storage.getData('theme', 'light'));

  setUnit(currUnit: Unit) {
    this.unit.set(currUnit);
    storage.setData('unit', currUnit);
  }

  setTheme(currTheme: Theme) {
    this.theme.set(currTheme);
    document.body.classList.toggle('dark', currTheme === 'dark');
  }
}
