import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecessionGauge } from './recession-gauge';

describe('RecessionGauge', () => {
  let component: RecessionGauge;
  let fixture: ComponentFixture<RecessionGauge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecessionGauge],
    }).compileComponents();

    fixture = TestBed.createComponent(RecessionGauge);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
