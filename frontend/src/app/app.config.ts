import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Stellt HttpClient bereit, sonst schlägt inject(HttpClient) im Service fehl.
    provideHttpClient(),
  ],
};
