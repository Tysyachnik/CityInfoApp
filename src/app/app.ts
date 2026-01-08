import { Component, signal, ChangeDetectionStrategy, inject, effect } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SettingsService } from './shared/services/settings-service';
import { RoutingBar } from './pages/routingBar/routing-bar/routing-bar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RoutingBar],
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  settings = inject(SettingsService);

  protected readonly title = signal('CityInfoApp');

  constructor() {
    effect(() => {
      document.body.dataset['theme'] = this.settings.theme();
    });
  }
}
