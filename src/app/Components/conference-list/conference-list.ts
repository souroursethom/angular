import { Confservice } from '../../Services/confservice';
import { Component, inject } from '@angular/core';
import { ConfDetails } from '../conf-details/conf-details';
import { DatePipe, NgClass, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../Model/conference';
import { RouterLink, RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-conference-list',
  imports: [DatePipe, UpperCasePipe, NgClass, FormsModule, ConfDetails, RouterLink, RouterOutlet],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  protected readonly today = new Date();

  protected selectedConference: Conference | null = null;
elt: any;

  protected selectConference(conference: Conference): void {
    this.selectedConference = conference;
  }

  protected searchTitle = '';

  private readonly service = inject(Confservice);
  protected readonly conferences: Conference[] = this.service.listConfs;

  protected get filteredConferences(): Conference[] {
    const query = this.searchTitle.trim().toLowerCase();

    return this.conferences.filter((conference) => {
      const conferenceDate = new Date(`${conference.date}T00:00:00`);

      return (
        conferenceDate.getTime() > this.today.getTime() &&
        conference.title.toLowerCase().includes(query)
      );
    });
  }

  protected remainingPlaces(conference: Conference): number {
    return conference.maxParticipants - conference.nbParticipants;
  }

  protected register(conference: Conference): void {
    if (this.remainingPlaces(conference) > 0) {
      conference.nbParticipants++;
    }
  }
}






