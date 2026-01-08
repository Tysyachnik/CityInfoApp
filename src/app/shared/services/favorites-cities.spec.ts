import { TestBed } from '@angular/core/testing';

import { FavoritesCities } from './favorites-cities';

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
