import { ComponentFixture, TestBed } from '@angular/core/testing';

import { YourNextSetionComponent } from './your-next-setion.component';

describe('YourNextSetionComponent', () => {
  let component: YourNextSetionComponent;
  let fixture: ComponentFixture<YourNextSetionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [YourNextSetionComponent]
    });
    fixture = TestBed.createComponent(YourNextSetionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
