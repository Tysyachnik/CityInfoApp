import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CityInfo } from './city-info';

describe('CityInfo', () => {
  let component: CityInfo;
  let fixture: ComponentFixture<CityInfo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CityInfo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CityInfo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
