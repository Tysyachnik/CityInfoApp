import { TestBed } from '@angular/core/testing';

import { SelectedCityStore } from './selected-city-store';

describe('SelectedCityStore', () => {
  let service: SelectedCityStore;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SelectedCityStore);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
