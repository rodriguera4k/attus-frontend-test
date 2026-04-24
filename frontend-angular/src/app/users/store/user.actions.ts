import { createAction, props } from '@ngrx/store';
import { User } from '../user.model';

export const loadUsers = createAction('[User] Load Users');

export const loadUsersSuccess = createAction(
  '[User] Load Users Success',
  props<{ users: User[] }>(),
);

export const loadUsersFailure = createAction(
  '[User] Load Users Failure',
  props<{ error: string }>(),
);

export const addUser = createAction('[User] Add User', props<{ user: User }>());

export const updateUser = createAction('[User] Update User', props<{ user: User }>());

export const setFilter = createAction('[User] Set Filter', props<{ filter: string }>());
