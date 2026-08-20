import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KDramaComponent } from './k-drama.component';

describe('KDramaComponent', () => {
  let component: KDramaComponent;
  let fixture: ComponentFixture<KDramaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [KDramaComponent]
    });
    fixture = TestBed.createComponent(KDramaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
