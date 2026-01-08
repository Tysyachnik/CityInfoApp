import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompareCharts } from './compare-charts';

describe('CompareCharts', () => {
  let component: CompareCharts;
  let fixture: ComponentFixture<CompareCharts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompareCharts]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompareCharts);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
