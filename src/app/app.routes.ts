import { Routes } from '@angular/router';
import { authGuard } from './shared/guards/auth.guard';
import { defaultCityGuard } from './shared/guards/default-city.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'search', pathMatch: 'full' },

  {
    path: 'auth',
    loadChildren: () =>
      import('./pages/authorization/auth-routes/auth.routes').then((elem) => elem.AUTH_ROUTES),
  },

  {
    path: 'search',
    loadComponent: () =>
      import('./pages/search/search-city/search-city').then((res) => res.SearchCity),
    canActivate: [authGuard],
  },

  {
    path: 'favorites',
    loadComponent: () =>
      import('./pages/favoritesCities/choosed-favorites-cities/choosed-favorites-cities').then(
        (res) => res.ChoosedFavoritesCities
      ),
    canActivate: [authGuard],
  },

  {
    path: 'history',
    loadComponent: () =>
      import('./pages/historySearching/history-searching/history-searching').then(
        (res) => res.HistorySearching
      ),
    canActivate: [authGuard],
  },

  {
    path: 'settings',
    loadComponent: () =>
      import('./pages/settings/settings-options/settings-options').then(
        (res) => res.SettingsOptions
      ),
    canActivate: [authGuard],
  },

  {
    path: 'city',
    loadComponent: () => import('./pages/city/city-info/city-info').then((res) => res.CityInfo),
    canActivate: [authGuard, defaultCityGuard],
  },

  {
    path: 'compare',
    loadComponent: () =>
      import('./pages/comparingCities/compare-cities/compare-cities').then(
        (res) => res.CompareCities
      ),
  },
];
