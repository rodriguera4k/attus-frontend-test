import { createReducer, on } from '@ngrx/store';
import * as Actions from './user.actions';
import { User } from '../user.model';

export interface UserState {
  users: User[];
  loading: boolean;
  error: string | null;
  filter: string;
}

export const initialState: UserState = {
  users: [],
  loading: false,
  error: null,
  filter: '',
};

export const userReducer = createReducer(
  initialState,

  // 🔄 LOAD USERS
  on(Actions.loadUsers, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),

  // ✅ SUCCESS
  on(Actions.loadUsersSuccess, (state, { users }) => ({
    ...state,
    loading: false,
    users,
  })),

  // ❌ ERROR (CORRIGIDO AQUI)
  on(Actions.loadUsersFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  // ➕ ADD USER
  on(Actions.addUser, (state, { user }) => ({
    ...state,
    users: [...state.users, { ...user, id: Date.now() }],
  })),

  // ✏️ UPDATE USER
  on(Actions.updateUser, (state, { user }) => ({
    ...state,
    users: state.users.map((u) => (u.id === user.id ? user : u)),
  })),

  // 🔍 FILTER
  on(Actions.setFilter, (state, { filter }) => ({
    ...state,
    filter,
  })),
);
