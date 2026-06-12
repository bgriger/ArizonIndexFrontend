import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SentimentGauge } from './sentiment-gauge';

describe('SentimentGauge', () => {
  let component: SentimentGauge;
  let fixture: ComponentFixture<SentimentGauge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SentimentGauge],
    }).compileComponents();

    fixture = TestBed.createComponent(SentimentGauge);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
