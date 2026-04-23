import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { importProvidersFrom } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';

import { todoReducer } from './todo/store/todo.reducer';
import { TodoEffects } from './todo/store/todo.effects';

export const appConfig = {
  providers: [
    provideRouter(routes),

    importProvidersFrom(ReactiveFormsModule),
    provideStore({
      todos: todoReducer,
    }),
    provideEffects([TodoEffects]),
  ],
};
