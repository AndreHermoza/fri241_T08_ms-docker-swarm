import { Component, inject, signal } from '@angular/core';
import { UserService } from '../../service/user-service';
import { User } from '../../interface/User';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-user-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList {
  private userService = inject(UserService);

  users = signal<User[]>([]);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);
  
  showForm = signal<boolean>(false);
  isEditing = signal<boolean>(false);
  selectedUser = signal<User>(this.emptyUser());

  ngOnInit() {
    this.loadUsers();
  }

  private emptyUser(): User {
    return { name: '', last_names: '', email: '', password: '' };
  }

  loadUsers() {
    this.loading.set(true);
    this.userService.findAll().subscribe({
      next: (data) => { this.users.set(data); this.loading.set(false); },
      error: () => { this.error.set('Error de conexión'); this.loading.set(false); }
    });
  }

  openForm(user?: User) {
    if (user) {
      this.isEditing.set(true);
      this.selectedUser.set({ ...user });
    } else {
      this.isEditing.set(false);
      this.selectedUser.set(this.emptyUser());
    }
    this.showForm.set(true);
  }

  closeForm() {
    this.showForm.set(false);
    this.selectedUser.set(this.emptyUser());
  }

  save() {
    const user = this.selectedUser();
    const action = this.isEditing() && user.id
      ? this.userService.updateUser(user.id, user)
      : this.userService.createUser(user);

    action.subscribe(() => {
      this.loadUsers();
      this.closeForm();
    });
  }
}
