import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MadeInIndaSectionComponent } from './made-in-inda-section.component';

describe('MadeInIndaSectionComponent', () => {
  let component: MadeInIndaSectionComponent;
  let fixture: ComponentFixture<MadeInIndaSectionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MadeInIndaSectionComponent]
    });
    fixture = TestBed.createComponent(MadeInIndaSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
