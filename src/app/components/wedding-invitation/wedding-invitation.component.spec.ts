import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WeddingInvitationComponent } from './wedding-invitation.component';

describe('WeddingInvitationComponent', () => {
  let component: WeddingInvitationComponent;
  let fixture: ComponentFixture<WeddingInvitationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [WeddingInvitationComponent]
    });
    fixture = TestBed.createComponent(WeddingInvitationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
