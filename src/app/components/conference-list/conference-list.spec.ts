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

  it('switches conferences from anywhere on the card and closes the details', () => {
    const cards = fixture.nativeElement.querySelectorAll('.conference-card');

    cards[2].querySelector('p').click();
    fixture.detectChanges();
    expect(component.selectedConferenceId).toBe(3);

    cards[0].querySelector('p').click();
    fixture.detectChanges();
    expect(component.selectedConferenceId).toBe(1);
    expect(fixture.nativeElement.textContent).toContain(
      component.conferences[0].description
    );

    fixture.nativeElement.querySelector('.close-button').click();
    fixture.detectChanges();
    expect(component.selectedConferenceId).toBeNull();
    expect(fixture.nativeElement.textContent).toContain(
      'Sélectionnez une conférence pour afficher ses détails'
    );
  });
});
