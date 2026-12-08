import { Routes } from '@angular/router';
import { ConferenceList } from './Components/conference-list/conference-list';
import { Profile } from './Components/profile/profile';
import { Notifications } from './Components/notifications/notifications';
import { Friends } from './Components/friends/friends';
import { ErrorPage } from './Components/error-page/error-page';

export const routes: Routes = [
  { path: '', redirectTo: 'conflist', pathMatch: 'full' },
  { path: 'conflist', component: ConferenceList ,
    children : [{ path: 'inscription/:x', loadComponent : () => import('./Components/inscription/inscription').then(m=>m.Inscription)}]
      
   
  },
  { path: 'profil', component: Profile },
  { path: 'notifications', component: Notifications },
  { path: 'amis', component: Friends },
  
  { path: '**', component: ErrorPage }
];