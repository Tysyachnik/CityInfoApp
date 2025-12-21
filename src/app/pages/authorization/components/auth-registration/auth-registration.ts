import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';
import { InputControl } from '../../../../shared/controls/input-control/input-control';

@Component({
  selector: 'app-auth-registration',
  standalone: true,
  imports: [InputControl],
  templateUrl: './auth-registration.html',
  styleUrl: './auth-registration.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthRegistration {
  registrUserData = new FormGroup({
    email: new FormControl<string>('', [Validators.required, Validators.email]),
    password: new FormControl<string>('', Validators.required),
  });

  errorRegistr = signal<Boolean>(false);

  constructor(private auth: AuthService, private router: Router) {}

  submitRegistration() {
    const { email, password } = this.registrUserData.value;
    const successRegistr = this.auth.login(email!, password!);
    this.errorRegistr.set(!successRegistr);

    if (successRegistr) this.router.navigate(['/search']);
  }
}
