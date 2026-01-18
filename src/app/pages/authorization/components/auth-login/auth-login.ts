import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { InputControl } from '../../../../shared/controls/input-control/input-control';
import {
  FormControl,
  FormGroup,
  Validators,
  ɵInternalFormsSharedModule,
  ReactiveFormsModule,
  FormBuilder,
} from '@angular/forms';
import { AuthService } from '../../services/auth';
import { Router, RouterLink } from '@angular/router';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';
import { LoginForm } from '../../../../shared/interfaces/login-form.interface';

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
export class AuthLogin implements OnInit {
  loginUserData = this.initializeForm();
  errorLogin = signal<Boolean>(false);

  private auth = inject(AuthService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  ngOnInit(): void {
    this.initializeForm();
  }

  submitLogin() {
    if (!this.loginUserData) return;
    const { email, password } = this.loginUserData.getRawValue();
    const successLogin = this.auth.login(email, password);
    this.errorLogin.set(!successLogin);

    if (successLogin) this.router.navigate(['/search']);
  }

  private initializeForm(): FormGroup<LoginForm> {
    return this.fb.group({
      email: new FormControl<string>('', {
        nonNullable: true,
        validators: [Validators.required, Validators.email],
      }),
      password: new FormControl<string>('', { nonNullable: true, validators: Validators.required }),
    }) as FormGroup<LoginForm>;
  }
}
