import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Main } from './pages/main/main';

export const routes: Routes = [
    {
        path: '',
        component: Layout,
        children: [
            {
                path: '',
                component: Main
            }
        ]
    }
];
