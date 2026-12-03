// TODO 4: lengkapi pendaftaran HttpClient & interceptor di bawah ini.

import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
// TODO: tambahkan import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
// TODO: tambahkan import { authInterceptor } from './interceptors/auth.interceptor';
import { authInterceptor } from './interceptors/auth.interceptor';   

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    // TODO: tambahkan provideHttpClient(withInterceptors([authInterceptor])),
    provideHttpClient(withInterceptors([authInterceptor])),
  ],
};
