import { TestBed } from '@angular/core/testing';

import { CityComparison } from './city-comparison';

describe('CityComparison', () => {
  let service: CityComparison;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CityComparison);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
