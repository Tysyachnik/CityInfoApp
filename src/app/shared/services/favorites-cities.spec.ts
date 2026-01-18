import { TestBed } from '@angular/core/testing';

import { FavoritesCities } from './favorites-cities.service';

describe('FavoritesCities', () => {
  let service: FavoritesCities;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FavoritesCities);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
