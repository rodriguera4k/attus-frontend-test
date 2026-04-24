import { describe, it, expect } from 'vitest';
import * as UserSelectors from './user.selectors';

describe('UserSelectors', () => {
  it('deve filtrar usuários', () => {
    const state: any = {
      users: {
        users: [{ name: 'Digo' }, { name: 'Maria' }],
        filter: 'Di',
      },
    };

    const result = UserSelectors.selectFilteredUsers(state);

    expect(result.length).toBe(1);
  });
});
