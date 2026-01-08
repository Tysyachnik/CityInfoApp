import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChoosedFavoritesCities } from './choosed-favorites-cities';

describe('ChoosedFavoritesCities', () => {
  let component: ChoosedFavoritesCities;
  let fixture: ComponentFixture<ChoosedFavoritesCities>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChoosedFavoritesCities]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChoosedFavoritesCities);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
