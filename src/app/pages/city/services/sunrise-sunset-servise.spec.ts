import { TestBed } from '@angular/core/testing';

import { SunriseSunsetServise } from './sunrise-sunset-servise';

describe('SunriseSunsetServise', () => {
  let service: SunriseSunsetServise;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SunriseSunsetServise);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
