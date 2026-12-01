import { DatePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { Conference } from '../../models/conference';

@Component({
  selector: 'app-conference-details',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './conference-details.html',
  styleUrl: './conference-details.css'
})
export class ConferenceDetails {
  readonly conference = input<Conference | null>(null);
  readonly registrationRequested = output<Conference>();
  readonly closeRequested = output<void>();

  remainingPlaces(conference: Conference): number {
    return Math.max(0, conference.maxParticipants - conference.nbParticipants);
  }

  requestRegistration(conference: Conference): void {
    if (this.remainingPlaces(conference) > 0) {
      this.registrationRequested.emit(conference);
    }
  }

  closeDetails(): void {
    this.closeRequested.emit();
  }
}
