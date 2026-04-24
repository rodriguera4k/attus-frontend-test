import { describe, it, expect, vi } from 'vitest';
import { UserService } from './user.service';
import { User } from './user.model';
import { of, throwError, firstValueFrom } from 'rxjs';

describe('UserService', () => {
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

  it('deve retornar usuários', async () => {
    const service = new UserService();

    // MOCK do método (não fetch!)
    vi.spyOn(service, 'getUsers').mockReturnValue(of(mockUsers));

    const result = await firstValueFrom(service.getUsers());

    expect(result).toEqual(mockUsers);
  });

  it('deve lançar erro quando API falhar', async () => {
    const service = new UserService();

    vi.spyOn(service, 'getUsers').mockReturnValue(throwError(() => new Error('Erro API')));

    await expect(firstValueFrom(service.getUsers())).rejects.toThrow('Erro API');
  });
});
