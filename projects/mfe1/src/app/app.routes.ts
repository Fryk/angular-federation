import { Routes } from '@angular/router';
import { Home } from '../../../platform/src/app/home/home';
import { NotFound } from '../../../platform/src/app/not-found/not-found';
import { Sub1Component } from './sub1/sub1.component';

export const routes: Routes = [
    {
        path: '', component: Home, pathMatch: 'full'
    },
    {
        path: 'sub1', component: Sub1Component
    },
    {
        path: '**',
        component: NotFound,
    },
];
