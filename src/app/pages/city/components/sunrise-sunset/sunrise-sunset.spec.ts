import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SunriseSunset } from './sunrise-sunset';

describe('SunriseSunset', () => {
  let component: SunriseSunset;
  let fixture: ComponentFixture<SunriseSunset>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SunriseSunset]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SunriseSunset);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
