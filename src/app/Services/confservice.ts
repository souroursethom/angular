import { Injectable } from '@angular/core';
import { Conference } from '../Model/conference';

@Injectable({
  providedIn: 'root',
})
export class Confservice {
  readonly listConfs: Conference[] = [
    {
      id: 1,
      title: 'Angular 21 Conference',
      description: 'Découverte des nouveautés d’Angular 21.',
      date: '2027-11-15',
      place: 'Tunis',
      maxParticipants: 40,
      nbParticipants: 15,
    },
    {
      id: 2,
      title: 'Signals Workshop',
      description: 'Atelier pratique sur les signaux Angular.',
      date: '2027-11-30',
      place: 'Ariana',
      maxParticipants: 20,
      nbParticipants: 14,
    },
    {
      id: 3,
      title: 'Web Conference',
      description: 'Présentation des technologies du Web.',
      date: '2027-11-20',
      place: 'Sousse',
      maxParticipants: 30,
      nbParticipants: 30,
    },
  ];

  size(): number {
    return this.listConfs.length;
  }
}
