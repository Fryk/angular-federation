import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';
import { Home } from './home/home';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
    {
        path: '', component: Home, pathMatch: 'full'
    },
    {
        path: 'mfe1',  loadComponent: () =>
            loadRemoteModule('mfe1', './Component').then((m) => m.App),
    },
        {
            path: '**',
            component: NotFound,
        },
]
;
