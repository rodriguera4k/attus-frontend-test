import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { importProvidersFrom } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

export const appConfig = {
  providers: [provideRouter(routes), importProvidersFrom(ReactiveFormsModule)],
};
