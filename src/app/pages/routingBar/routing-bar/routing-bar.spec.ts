import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoutingBar } from './routing-bar';

describe('RoutingBar', () => {
  let component: RoutingBar;
  let fixture: ComponentFixture<RoutingBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RoutingBar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RoutingBar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
