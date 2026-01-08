import { inject, Pipe, PipeTransform } from '@angular/core';
import { I18Service } from '../services/i18-service';

@Pipe({
  name: 'translate',
  standalone: true,
  pure: false,
})
export class TranslatePipe implements PipeTransform {
  private i18n = inject(I18Service);

  transform(key: string): string {
    return this.i18n.langType(key);
  }
}
