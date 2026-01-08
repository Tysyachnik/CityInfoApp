import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { Router, RouterLink } from '@angular/router';
import { InputControl } from '../../../../shared/controls/input-control/input-control';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-auth-registration',
  standalone: true,
  imports: [InputControl, ReactiveFormsModule, TranslatePipe, RouterLink],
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
    const successRegistr = this.auth.register(email!, password!);
    this.errorRegistr.set(!successRegistr);

    if (successRegistr) this.router.navigate(['/search']);
  }
}
