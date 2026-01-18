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
    canMatch: [authGuard],
    loadComponent: () =>
      import('./pages/search/search-city/search-city').then((res) => res.SearchCity),
  },

  {
    path: 'favorites',
    canMatch: [authGuard],
    loadComponent: () =>
      import('./pages/favoritesCities/choosed-favorites-cities/choosed-favorites-cities').then(
        (res) => res.ChoosedFavoritesCities
      ),
  },

  {
    path: 'history',
    canMatch: [authGuard],
    loadComponent: () =>
      import('./pages/historySearching/history-searching/history-searching').then(
        (res) => res.HistorySearching
      ),
  },

  {
    path: 'settings',
    canMatch: [authGuard],
    loadComponent: () =>
      import('./pages/settings/settings-options/settings-options').then(
        (res) => res.SettingsOptions
      ),
  },

  {
    path: 'city',
    canMatch: [authGuard],
    canActivate: [defaultCityGuard],
    loadComponent: () => import('./pages/city/city-info/city-info').then((res) => res.CityInfo),
  },

  {
    path: 'compare',
    canMatch: [authGuard],
    loadComponent: () =>
      import('./pages/comparingCities/compare-cities/compare-cities').then(
        (res) => res.CompareCities
      ),
  },
];
