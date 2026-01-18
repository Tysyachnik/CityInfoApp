import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CurrencyService {
  private baseUrl = 'https://api.frankfurter.app/latest';

  constructor(private http: HttpClient) {}

  ratesInfo(base: string) {
    return this.http.get<{ base: string; rates: Record<string, number>; date: string }>(
      this.baseUrl,
      {
        params: { base },
      },
    );
  }
}
