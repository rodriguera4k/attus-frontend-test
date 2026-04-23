import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Todo } from './store/todo.model';

@Injectable({ providedIn: 'root' })
export class TodoService {
  getTodos() {
    const mock: Todo[] = [
      { id: 1, title: 'Estudar Angular', completed: false },
      { id: 2, title: 'Aprender NgRx', completed: false },
      { id: 3, title: 'Fazer teste técnico', completed: true },
    ];

    return of(mock).pipe(delay(1000));
  }
}
