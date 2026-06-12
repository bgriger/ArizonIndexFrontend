import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PriceTicker } from './price-ticker';

describe('PriceTicker', () => {
  let component: PriceTicker;
  let fixture: ComponentFixture<PriceTicker>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PriceTicker],
    }).compileComponents();

    fixture = TestBed.createComponent(PriceTicker);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
