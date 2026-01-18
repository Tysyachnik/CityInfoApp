import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AuthService } from '../../services/auth';
import { Router, RouterLink } from '@angular/router';
import { InputControl } from '../../../../shared/controls/input-control/input-control';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';
import { RegistrationForm } from '../../../../shared/interfaces/registration-form.interface';

@Component({
  selector: 'app-auth-registration',
  standalone: true,
  imports: [InputControl, ReactiveFormsModule, TranslatePipe, RouterLink],
  templateUrl: './auth-registration.html',
  styleUrl: './auth-registration.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthRegistration {
  registrUserData = this.initializeForm();
  errorRegistr = signal<Boolean>(false);

  private auth = inject(AuthService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  submitRegistration() {
    if (!this.registrUserData) return;
    const { email, password } = this.registrUserData.getRawValue();
    const successRegistr = this.auth.register(email, password);
    this.errorRegistr.set(!successRegistr);

    if (successRegistr) this.router.navigate(['/search']);
  }

  private initializeForm(): FormGroup<RegistrationForm> {
    return this.fb.group({
      email: new FormControl<string>('', {
        nonNullable: true,
        validators: [Validators.required, Validators.email],
      }),
      password: new FormControl<string>('', { nonNullable: true, validators: Validators.required }),
    }) as FormGroup<RegistrationForm>;
  }
}
