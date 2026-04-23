import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { CUSTOM_ELEMENTS_SCHEMA, importProvidersFrom } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideAnimations } from '@angular/platform-browser/animations';
import { todoReducer } from './todo/store/todo.reducer';
import { TodoEffects } from './todo/store/todo.effects';
import { TodoService } from './todo/todo.service';
import { userReducer } from './users/store/user.reducer';
import { UserEffects } from './users/store/user.effects';

export const appConfig = {
  providers: [
    provideRouter(routes),
    importProvidersFrom(ReactiveFormsModule),
    provideAnimations(),
    provideStore({ todos: todoReducer, users: userReducer }),
    provideEffects([TodoEffects, UserEffects]),

    TodoService,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
};
