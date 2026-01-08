import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  signal,
} from '@angular/core';
import { AuthService } from '../../authorization/services/auth';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { TranslatePipe } from '../../../shared/pipes/translate.pipe';
import { filter } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-routing-bar',
  standalone: true,
  imports: [RouterModule, TranslatePipe],
  templateUrl: './routing-bar.html',
  styleUrl: './routing-bar.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RoutingBar {
  auth = inject(AuthService);
  router = inject(Router);

  isAuthPage = signal(false);
  private destroyRef = inject(DestroyRef);

  constructor() {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((event: NavigationEnd) => {
        this.isAuthPage.set(event.urlAfterRedirects.startsWith('/auth'));
      });
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/auth/login']);
  }
}
