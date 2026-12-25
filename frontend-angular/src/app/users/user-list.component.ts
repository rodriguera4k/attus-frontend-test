import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime } from 'rxjs';

// Angular Material
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
// Store
import * as UserActions from './store/user.actions';
import * as UserSelectors from './store/user.selectors';
import { User } from './user.model';

// Modal
import { UserModalComponent } from './components/user-modal.component';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatDialogModule,
    MatInputModule,
    MatFormFieldModule,
  ],
  templateUrl: './user-list.component.html',
})
export class UserListComponent implements OnInit {
  private store = inject(Store);
  private dialog = inject(MatDialog);
  private destroyRef = inject(DestroyRef);

  // observables
  users$ = this.store.select(UserSelectors.selectFilteredUsers);
  loading$ = this.store.select(UserSelectors.selectLoading);
  error$ = this.store.select(UserSelectors.selectError);

  // filtro
  searchControl = new FormControl('');

  ngOnInit(): void {
    // carrega usuários
    this.store.dispatch(UserActions.loadUsers());

    // filtro com debounce

    this.searchControl.valueChanges
      .pipe(debounceTime(300), takeUntilDestroyed(this.destroyRef))
      .subscribe((value) => {
        this.store.dispatch(UserActions.setFilter({ filter: value || '' }));
      });
  }

  // abrir modal (novo)
  openModal() {
    this.dialog.open(UserModalComponent);
  }

  // editar
  edit(user: User) {
    this.dialog.open(UserModalComponent, {
      data: user,
    });
  }
}
