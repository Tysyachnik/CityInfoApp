import { Routes } from '@angular/router';

export const routes: Routes = [
  {path: '', redirectTo: 'search', pathMatch:'full'},
  {path: 'auth', loadChildren: () => import('./features/auth/auth.routes').then(m =>m.AUTH_ROUTES),
    {path: 'search', loadComponent: () => import('./features/search/search-page.component'), canActivate: [authGuard],},
   {
    path: 'city/:name',
    loadComponent: () =>
      import('./features/city/city-page.component'),
    canActivate: [authGuard],
  },

  {
    path: 'favorites',
    loadComponent: () =>
      import('./features/favorites/favorites-page.component'),
    canActivate: [authGuard],
  },

  {
    path: 'history',
    loadComponent: () =>
      import('./features/history/history-page.component'),
    canActivate: [authGuard],
  },

  {
    path: 'settings',
    loadComponent: () =>
      import('./features/settings/settings-page.component'),
    canActivate: [authGuard],
  }, 

  }
];
