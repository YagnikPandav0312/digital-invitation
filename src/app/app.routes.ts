import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { BabyShower } from './pages/baby-shower/baby-shower';
import { Birthday } from './pages/birthday/birthday';
import { Engagement } from './pages/engagement/engagement';
import { Main } from './pages/main/main';
import { Other } from './pages/other/other';
import { Wedding } from './pages/wedding/wedding';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      {
        path: '',
        redirectTo: 'main',
        pathMatch: 'full'
      },
      {
        path: 'main',
        component: Main,
        title: 'Digital Invites | Wedding, Baby Shower & Birthday Invitation Videos',
      },
      {
        path: 'wedding',
        component: Wedding,
        title: 'Wedding Invitations | DigitalInvitation',
      },
      {
        path: 'birthday',
        component: Birthday,
        title: 'Birthday Invitations | DigitalInvitation',
      },
      {
        path: 'baby-shower',
        component: BabyShower,
        title: 'Baby Shower Invitations | DigitalInvitation',
      },
      {
        path: 'engagement',
        component: Engagement,
        title: 'Engagement Invitations | DigitalInvitation',
      },
      {
        path: 'other',
        component: Other,
        title: 'Other Invitations | DigitalInvitation',
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
