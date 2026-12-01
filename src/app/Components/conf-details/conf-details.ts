import { Component, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Conference } from '../../Model/conference';

@Component({
  selector: 'app-conf-details',
  imports: [DatePipe],
  templateUrl: './conf-details.html',
  styleUrl: './conf-details.css',
})
export class ConfDetails {
  readonly conference = input<Conference | null>(null);
  readonly inscription = output<Conference>();

  protected register(): void {
    const conference = this.conference();

    if (conference && conference.nbParticipants < conference.maxParticipants) {
      this.inscription.emit(conference);
    }
  }
}
