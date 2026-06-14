import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PriceScatter } from './price-scatter';

describe('PriceScatter', () => {
  let component: PriceScatter;
  let fixture: ComponentFixture<PriceScatter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PriceScatter],
    }).compileComponents();

    fixture = TestBed.createComponent(PriceScatter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
