import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PriceHistoryTable } from './price-history-table';

describe('PriceHistoryTable', () => {
  let component: PriceHistoryTable;
  let fixture: ComponentFixture<PriceHistoryTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PriceHistoryTable],
    }).compileComponents();

    fixture = TestBed.createComponent(PriceHistoryTable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
