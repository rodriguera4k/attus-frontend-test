import { createAction, props } from '@ngrx/store';
import { User } from '../user.model';

export const loadUsers = createAction('[User] Load Users');

export const loadUsersSuccess = createAction('[User] Load Success', props<{ users: User[] }>());

export const loadUsersError = createAction('[User] Load Error', props<{ error: string }>());

export const addUser = createAction('[User] Add', props<{ user: User }>());

export const updateUser = createAction('[User] Update', props<{ user: User }>());

export const setFilter = createAction('[User] Set Filter', props<{ filter: string }>());
