import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HistorySearching } from './history-searching';

describe('HistorySearching', () => {
  let component: HistorySearching;
  let fixture: ComponentFixture<HistorySearching>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistorySearching]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HistorySearching);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
