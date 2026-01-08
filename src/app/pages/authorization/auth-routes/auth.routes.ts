import { Routes } from '@angular/router';
import { AuthLogin } from '../components/auth-login/auth-login';
import { AuthRegistration } from '../components/auth-registration/auth-registration';

export const AUTH_ROUTES: Routes = [
  { path: 'login', component: AuthLogin },
  { path: 'register', component: AuthRegistration },
];
