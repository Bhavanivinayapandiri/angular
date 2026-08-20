import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvestorrelationComponent } from './investorrelation.component';

describe('InvestorrelationComponent', () => {
  let component: InvestorrelationComponent;
  let fixture: ComponentFixture<InvestorrelationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [InvestorrelationComponent]
    });
    fixture = TestBed.createComponent(InvestorrelationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
