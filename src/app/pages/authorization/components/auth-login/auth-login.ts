import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { InputControl } from '../../../../shared/controls/input-control/input-control';
import {
  FormControl,
  FormGroup,
  Validators,
  ɵInternalFormsSharedModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { AuthService } from '../../services/auth';
import { Router, RouterLink } from '@angular/router';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-auth-login',
  standalone: true,
  imports: [
    InputControl,
    ɵInternalFormsSharedModule,
    RouterLink,
    ReactiveFormsModule,
    TranslatePipe,
  ],
  templateUrl: './auth-login.html',
  styleUrl: './auth-login.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthLogin {
  loginUserData = new FormGroup({
    email: new FormControl<string>('', [Validators.required, Validators.email]),
    password: new FormControl<string>('', Validators.required),
  });
  errorLogin = signal<Boolean>(false);

  constructor(private auth: AuthService, private router: Router) {}

  submitLogin() {
    const { email, password } = this.loginUserData.value;
    const successLogin = this.auth.login(email!, password!);
    this.errorLogin.set(!successLogin);

    if (successLogin) this.router.navigate(['/search']);
  }
}
