import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  input,
  resource,
} from '@angular/core';
import { CurrencyService } from '../../services/currency-service';
import { COUNTRY_TO_CURRENCY } from '../../../../shared/constants/country-to-currency.const';
import { MAIN_CURRENCIES } from '../../../../shared/constants/main-currencies.const';
import { EMPTY, firstValueFrom } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-currency-rates',
  standalone: true,
  imports: [],
  templateUrl: './currency-rates.html',
  styleUrl: './currency-rates.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CurrencyRates {
  countryCode = input<string>('');
  mainCurrencies = MAIN_CURRENCIES;
  baseCurrency = computed(() => {
    const country = this.countryCode();
    if (!country) return 'EUR';

    return COUNTRY_TO_CURRENCY[country] ?? 'EUR';
  });

  ratesResource = resource({
    params: () => {
      const code = this.baseCurrency();
      return code;
    },
    loader: ({ params }) => firstValueFrom(this.currency.ratesInfo(params)),
  });

  filteredRates = computed(() => {
    const ratesData = this.ratesResource.value();
    if (!ratesData) return [];

    const rates = ratesData.rates;

    return this.mainCurrencies
      .filter((code) => rates[code] !== undefined)
      .map((code) => ({
        code,
        value: rates[code],
      }));
  });

  private currency = inject(CurrencyService);
}
