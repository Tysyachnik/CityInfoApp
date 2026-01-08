import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SettingsService } from '../services/settings-service';

export const defaultCityGuard: CanActivateFn = (route) => {
  const settings = inject(SettingsService);
  const router = inject(Router);

  const lat = route.queryParamMap.get('lat');
  const lon = route.queryParamMap.get('lon');

  if (lat && lon) return true;

  const defaultCity = settings.defaultCity();

  if (!defaultCity) return true;

  router.navigate(['/city'], {
    queryParams: {
      lat: defaultCity.lat,
      lon: defaultCity.lon,
      name: defaultCity.name,
    },
  });

  return false;
};
