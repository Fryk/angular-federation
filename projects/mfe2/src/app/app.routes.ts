import { Routes } from '@angular/router';
import { Sub1Component } from './sub1/sub1.component';
import { Sub2Component } from './sub2/sub2.component';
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
        path: 'sub2', component: Sub2Component
    },
    {
        path: '**',
        component: NotFound,
    },
];
