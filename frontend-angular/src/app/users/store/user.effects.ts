import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as ActionsUser from './user.actions';
import { UserService } from '../user.service';
import { catchError, map, switchMap, of } from 'rxjs';

@Injectable()
export class UserEffects {
  private actions$ = inject(Actions);
  private service = inject(UserService);

  loadUsers$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ActionsUser.loadUsers),
      // operador 1
      switchMap(() =>
        this.service.getUsers().pipe(
          // operador 2
          map((users) => ActionsUser.loadUsersSuccess({ users })),
          // operador 3
          catchError((error) => of(ActionsUser.loadUsersFailure({ error: error.message }))),
        ),
      ),
    ),
  );
}
