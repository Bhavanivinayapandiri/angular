import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FanstasyTvShowsComponent } from './fanstasy-tv-shows.component';

describe('FanstasyTvShowsComponent', () => {
  let component: FanstasyTvShowsComponent;
  let fixture: ComponentFixture<FanstasyTvShowsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FanstasyTvShowsComponent]
    });
    fixture = TestBed.createComponent(FanstasyTvShowsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
