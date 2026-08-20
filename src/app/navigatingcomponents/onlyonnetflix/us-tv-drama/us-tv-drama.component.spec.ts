import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UsTvDramaComponent } from './us-tv-drama.component';

describe('UsTvDramaComponent', () => {
  let component: UsTvDramaComponent;
  let fixture: ComponentFixture<UsTvDramaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UsTvDramaComponent]
    });
    fixture = TestBed.createComponent(UsTvDramaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
