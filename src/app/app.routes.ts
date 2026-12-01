import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Main } from './pages/main/main';
import { Wedding } from './pages/wedding/wedding';
import { Birthday } from './pages/birthday/birthday';
import { BabyShower } from './pages/baby-shower/baby-shower';
import { Engagement } from './pages/engagement/engagement';

export const routes: Routes = [
    {
        path: '',
        component: Layout,
        children: [
            {
                path: '',
                component: Main
            },
            {
                path: 'wedding',
                component: Wedding
            },
            {
                path: 'birthday',
                component: Birthday
            },
            {
                path: 'baby-shower',
                component: BabyShower
            },
            {
                path: 'engagement',
                component: Engagement
            },
        ]
    }
];
