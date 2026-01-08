import { TestBed } from '@angular/core/testing';

import { GeoDbCities } from './geo-db-cities';

describe('GeoDbCities', () => {
  let service: GeoDbCities;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GeoDbCities);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
