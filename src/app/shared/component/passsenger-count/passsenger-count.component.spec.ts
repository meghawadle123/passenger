import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PasssengerCountComponent } from './passsenger-count.component';

describe('PasssengerCountComponent', () => {
  let component: PasssengerCountComponent;
  let fixture: ComponentFixture<PasssengerCountComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PasssengerCountComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PasssengerCountComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
