import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudNavComponent } from './stud-nav.component';

describe('StudNavComponent', () => {
  let component: StudNavComponent;
  let fixture: ComponentFixture<StudNavComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StudNavComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudNavComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
