import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Confservice } from '../../Services/confservice';

@Component({
  selector: 'app-navigation',
  imports: [RouterLink],
  templateUrl: './navigation.html',
  styleUrl: './navigation.css',
})
export class Navigation {
  protected readonly service = inject(Confservice);

  protected readonly links = [
    { label: 'Accueil', fragment: 'accueil' },
    { label: 'Profil', fragment: 'profil' },
    { label: 'Conférences', fragment: 'conferences' },
    { label: 'Amis', fragment: 'amis' },
    { label: 'Notifications', fragment: 'notifications' },
  ];
}
