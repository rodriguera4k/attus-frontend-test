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
      switchMap(() =>
        this.service.getUsers().pipe(
          map((users) => ActionsUser.loadUsersSuccess({ users })),
          catchError((err) => of(ActionsUser.loadUsersError({ error: err.message }))),
        ),
      ),
    ),
  );
}
