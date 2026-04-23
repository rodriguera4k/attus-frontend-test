import { Routes } from '@angular/router';

import { SearchComponent } from './search/search.component';
import { ListComponent } from './list/list.component';
import { CartComponent } from './cart/cart.component';
import { TodoComponent } from './todo/todo.component';
import { UserListComponent } from './users/user-list.component';

export const routes: Routes = [
  { path: '', redirectTo: 'users', pathMatch: 'full' },

  { path: 'search', component: SearchComponent },
  { path: 'list', component: ListComponent },
  { path: 'cart', component: CartComponent },
  { path: 'todo', component: TodoComponent },
  { path: 'users', component: UserListComponent },
];
