import { createFeatureSelector, createSelector } from '@ngrx/store';
import { UserState } from './user.reducer';

export const selectUserState = createFeatureSelector<UserState>('users');

export const selectAllUsers = createSelector(selectUserState, (state) => state.users);

export const selectFilter = createSelector(selectUserState, (state) => state.filter);

export const selectFilteredUsers = createSelector(selectAllUsers, selectFilter, (users, filter) =>
  users.filter((u) => u.name.toLowerCase().includes(filter.toLowerCase())),
);

export const selectLoading = createSelector(selectUserState, (state) => state.loading);

export const selectError = createSelector(selectUserState, (state) => state.error);
