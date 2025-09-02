import { Routes } from '@angular/router';
import { Sub1Component } from './sub1/sub1.component';
import { Home } from './home/home';
import { NotFound } from './not-found/not-found';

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
