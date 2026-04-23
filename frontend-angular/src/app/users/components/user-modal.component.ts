import { Component, Inject, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

// Angular Material
import { MatDialogModule } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';

// Store
import * as UserActions from '../store/user.actions';
import { User } from '../user.model';

@Component({
  selector: 'app-user-modal',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatInputModule,
    MatButtonModule,
    MatFormFieldModule,
    MatSelectModule,
  ],
  templateUrl: './user-modal.component.html',
})
export class UserModalComponent {
  private fb = inject(FormBuilder);
  private store = inject(Store);
  private dialogRef = inject(MatDialogRef<UserModalComponent>);

  constructor(@Inject(MAT_DIALOG_DATA) public data: User | null) {}

  // 🧾 formulário
  form = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    cpf: ['', Validators.required],
    phone: ['', Validators.required],
    phoneType: ['mobile', Validators.required],
  });

  ngOnInit(): void {
    // ✏️ modo edição
    if (this.data) {
      this.form.patchValue(this.data);
    }
  }

  // 💾 salvar
  save() {
    if (this.form.invalid) return;

    const user: User = {
      ...this.data,
      ...this.form.value,
    } as User;

    if (this.data) {
      this.store.dispatch(UserActions.updateUser({ user }));
    } else {
      this.store.dispatch(UserActions.addUser({ user }));
    }

    this.dialogRef.close();
  }

  // ❌ fechar
  close() {
    this.dialogRef.close();
  }
}
