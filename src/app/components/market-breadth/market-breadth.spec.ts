import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarketBreadth } from './market-breadth';

describe('MarketBreadth', () => {
  let component: MarketBreadth;
  let fixture: ComponentFixture<MarketBreadth>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MarketBreadth],
    }).compileComponents();

    fixture = TestBed.createComponent(MarketBreadth);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
