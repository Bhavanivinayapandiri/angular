import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewOnNetflixComponent } from './new-on-netflix.component';

describe('NewOnNetflixComponent', () => {
  let component: NewOnNetflixComponent;
  let fixture: ComponentFixture<NewOnNetflixComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NewOnNetflixComponent]
    });
    fixture = TestBed.createComponent(NewOnNetflixComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
