import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompareCities } from './compare-cities';

describe('CompareCities', () => {
  let component: CompareCities;
  let fixture: ComponentFixture<CompareCities>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompareCities]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompareCities);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
