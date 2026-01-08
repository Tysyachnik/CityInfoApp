import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SettingsService } from '../../../shared/services/settings-service';
import { Theme } from '../../../shared/types/theme.type';
import { TemperatureUnit } from '../../../shared/types/unit.type';
import { LanguageType } from '../../../shared/types/language-settings.type';
import { TranslatePipe } from '../../../shared/pipes/translate.pipe';
import { Router } from '@angular/router';
import { SelectedCityStore } from '../../../shared/services/selected-city-store';
import { City } from '../../../shared/interfaces/city';

@Component({
  selector: 'app-settings-options',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './settings-options.html',
  styleUrl: './settings-options.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingsOptions {
  settings = inject(SettingsService);

  private cityStore = inject(SelectedCityStore);

  constructor(private router: Router) {}

  changeTheme(theme: string) {
    this.settings.setTheme(theme as Theme);
  }

  changeUnit(unit: string) {
    this.settings.setUnit(unit as TemperatureUnit);
  }

  changeLanguage(lang: string) {
    this.settings.setLang(lang as LanguageType);
  }

  openCity(city?: City | null) {
    if (!city) return;

    this.cityStore.selectedCity.set(city);

    this.router.navigate(['/city'], {
      queryParams: { lat: city.lat, lon: city.lon, name: city.name },
    });
  }
}
