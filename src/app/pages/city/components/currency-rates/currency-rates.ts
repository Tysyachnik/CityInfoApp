import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  input,
  OnChanges,
  signal,
} from '@angular/core';
import { CurrencyService } from '../../services/currency-service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { COUNTRY_TO_CURRENCY } from '../../../../shared/constants/country-to-currency.const';
import { MAIN_CURRENCIES } from '../../../../shared/constants/main-currencies.const';

@Component({
  selector: 'app-currency-rates',
  standalone: true,
  imports: [],
  templateUrl: './currency-rates.html',
  styleUrl: './currency-rates.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CurrencyRates implements OnChanges {
  countryCode = input<string>('');
  rates = signal<Record<string, number>>({});
  mainCurrencies = MAIN_CURRENCIES;
  filteredRates = computed(() => {
    const rates = this.rates();

    return this.mainCurrencies
      .filter((code) => rates[code] !== undefined)
      .map((code) => ({
        code,
        value: rates[code],
      }));
  });

  private destroyRef = inject(DestroyRef);

  constructor(private currency: CurrencyService) {}

  ngOnChanges() {
    const country = this.countryCode();
    if (!country) return;

    const baseCurrency = COUNTRY_TO_CURRENCY[country] ?? 'EUR';

    this.currency
      .ratesInfo(baseCurrency)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((res) => {
        this.rates.set(res.rates);
      });
  }
}
