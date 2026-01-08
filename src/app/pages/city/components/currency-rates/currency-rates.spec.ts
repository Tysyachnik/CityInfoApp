import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CurrencyRates } from './currency-rates';

describe('CurrencyRates', () => {
  let component: CurrencyRates;
  let fixture: ComponentFixture<CurrencyRates>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CurrencyRates]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CurrencyRates);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
