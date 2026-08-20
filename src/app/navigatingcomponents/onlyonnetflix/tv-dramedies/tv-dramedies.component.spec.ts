import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TvDramediesComponent } from './tv-dramedies.component';

describe('TvDramediesComponent', () => {
  let component: TvDramediesComponent;
  let fixture: ComponentFixture<TvDramediesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TvDramediesComponent]
    });
    fixture = TestBed.createComponent(TvDramediesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
