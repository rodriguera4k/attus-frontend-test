import { Injectable } from '@angular/core';
import { of, delay } from 'rxjs';
import { User } from './user.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  getUsers() {
    return of<User[]>([
      {
        id: 1,
        name: 'João Silva',
        email: 'joao@email.com',
        cpf: '123.456.789-00',
        phone: '99999-9999',
        phoneType: 'mobile',
      },
      {
        id: 2,
        name: 'Maria Souza',
        email: 'maria@email.com',
        cpf: '987.654.321-00',
        phone: '88888-8888',
        phoneType: 'home',
      },
    ]).pipe(delay(1000)); // simula API
  }
}
