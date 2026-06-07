import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PasssengerDashboardComponent } from './passsenger-dashboard.component';

describe('PasssengerDashboardComponent', () => {
  let component: PasssengerDashboardComponent;
  let fixture: ComponentFixture<PasssengerDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PasssengerDashboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PasssengerDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
