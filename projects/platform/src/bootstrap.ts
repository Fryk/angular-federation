import { environment } from './environments/environment.prod';
import { enableProdMode } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';

if (environment.production) {
    enableProdMode();
}

bootstrapApplication(App, {
    providers: [
        provideRouter(routes)
    ]
});
