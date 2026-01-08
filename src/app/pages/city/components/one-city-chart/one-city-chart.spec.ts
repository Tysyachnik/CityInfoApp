import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OneCityChart } from './one-city-chart';

describe('OneCityChart', () => {
  let component: OneCityChart;
  let fixture: ComponentFixture<OneCityChart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OneCityChart]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OneCityChart);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
