import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-auth-page',
  standalone: true,
  imports: [],
  templateUrl: './auth-page.html',
  styleUrl: './auth-page.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthPage {}
