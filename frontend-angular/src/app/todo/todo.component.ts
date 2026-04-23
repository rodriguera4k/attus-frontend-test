import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';

import * as TodoActions from './store/todo.actions';
import * as TodoSelectors from './store/todo.selectors';
import { Todo } from './store/todo.model';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './todo.component.html',
})
export class TodoComponent implements OnInit {
  todos$!: Observable<Todo[]>;
  pendingTodos$!: Observable<Todo[]>;
  loading$!: Observable<boolean>;

  constructor(private store: Store) {}

  ngOnInit(): void {
    // 🚀 dispara carregamento
    this.store.dispatch(TodoActions.loadTodos());

    // 📡 conecta com o estado
    this.todos$ = this.store.select(TodoSelectors.selectAllTodos);
    this.pendingTodos$ = this.store.select(TodoSelectors.selectPendingTodos);
    this.loading$ = this.store.select(TodoSelectors.selectLoading);
  }

  toggle(id: number) {
    this.store.dispatch(TodoActions.toggleTodoComplete({ id }));
  }
}
