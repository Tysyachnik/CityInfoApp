import { computed, inject, Injectable } from '@angular/core';
import { LanguageType } from '../types/language-settings.type';
import { en } from '../dictionaries/english.lang';
import { ru } from '../dictionaries/russian.lang';
import { SettingsService } from './settings-service';

const DICTIONARIES: Record<LanguageType, any> = {
  en,
  ru,
};

@Injectable({
  providedIn: 'root',
})
export class I18Service {
  private language = computed(() => this.settings.settings().language);
  private dictionary = computed(() => DICTIONARIES[this.language()]);
  private settings = inject(SettingsService);

  langType(key: string): string {
    const parts = key.split('.');
    let currentLang = this.dictionary();

    for (const part of parts) {
      currentLang = currentLang?.[part];
      if (!currentLang) return key;
    }

    return currentLang;
  }
}
