import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConferenceList } from './conference-list';

describe('ConferenceList', () => {
  let component: ConferenceList;
  let fixture: ComponentFixture<ConferenceList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConferenceList],
    }).compileComponents();

    fixture = TestBed.createComponent(ConferenceList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows selected conference details and registers from the details panel', () => {
    const conference = component.conferences[0];
    const participantsBeforeRegistration = conference.nbParticipants;

    fixture.nativeElement
      .querySelector('.conference-title')
      .click();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain(conference.description);

    fixture.nativeElement
      .querySelector('.details-button')
      .click();
    fixture.detectChanges();

    expect(conference.nbParticipants).toBe(participantsBeforeRegistration + 1);
    expect(fixture.nativeElement.textContent).toContain(
      String(conference.maxParticipants - conference.nbParticipants)
    );
  });
});
