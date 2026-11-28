import { Routes } from '@angular/router';
import { Main } from './layout/main/main';
import { Layout } from './pages/layout/layout';

export const routes: Routes = [
    {
        path: '',
        component: Main,
        children: [
            {
                path: '',
                component: Layout
            }
        ]
    }
];
