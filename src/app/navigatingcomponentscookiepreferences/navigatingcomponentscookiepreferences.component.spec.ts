import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavigatingcomponentscookiepreferencesComponent } from './navigatingcomponentscookiepreferences.component';

describe('NavigatingcomponentscookiepreferencesComponent', () => {
  let component: NavigatingcomponentscookiepreferencesComponent;
  let fixture: ComponentFixture<NavigatingcomponentscookiepreferencesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NavigatingcomponentscookiepreferencesComponent]
    });
    fixture = TestBed.createComponent(NavigatingcomponentscookiepreferencesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
