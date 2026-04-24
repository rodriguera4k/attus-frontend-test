import { describe, it, expect } from 'vitest';
import { userReducer, initialState } from './user.reducer';
import * as UserActions from './user.actions';
import { User } from '../user.model';

describe('userReducer', () => {
  const mockUsers: User[] = [
    {
      id: 1,
      name: 'Digo',
      email: 'digo@email.com',
      cpf: '12345678900',
      phone: '999999999',
      phoneType: 'mobile',
    },
  ];

  it('deve retornar o estado inicial', () => {
    const state = userReducer(undefined, { type: '' } as any);
    expect(state).toEqual(initialState);
  });

  it('deve ativar loading ao loadUsers', () => {
    const action: any = UserActions.loadUsers();
    const state = userReducer(initialState, action);

    expect(state.loading).toBe(true);
    expect(state.error).toBeNull();
  });

  it('deve salvar usuários no loadUsersSuccess', () => {
    const action: any = UserActions.loadUsersSuccess({ users: mockUsers });
    const state = userReducer(initialState, action);

    expect(state.users).toEqual(mockUsers);
    expect(state.loading).toBe(false);
  });

  it('deve tratar erro no loadUsersFailure', () => {
    const action: any = UserActions.loadUsersFailure({ error: 'Erro API' });
    const state = userReducer(initialState, action);

    expect(state.error).toBe('Erro API');
    expect(state.loading).toBe(false);
  });
});
