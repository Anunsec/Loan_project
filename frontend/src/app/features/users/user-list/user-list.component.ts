import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthApiService } from '../../../core/services/auth-api.service';
import { UserResponse } from '../../../core/models/auth.model';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';

@Component({
  selector: 'app-user-list', standalone: true, imports: [RouterLink, EmptyStateComponent],
  template: `
    <div class="container-fluid">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2 class="h4 fw-bold mb-0">Users</h2>
        <a class="btn btn-primary" routerLink="create"><i class="bi bi-plus-lg me-1"></i> New User</a>
      </div>
      <div class="card shadow-sm border-0"><div class="card-body p-0"><div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-dark"><tr><th>#</th><th>Name</th><th>Email</th><th>Role</th><th>Phone</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            @for (u of items(); track u.userId) {
              <tr><td>{{ u.userId }}</td><td class="fw-semibold">{{ u.name }}</td><td>{{ u.email }}</td>
              <td><span class="badge bg-primary">{{ u.role }}</span></td><td>{{ u.phone }}</td>
              <td><span class="badge" [class.bg-success]="u.isActive" [class.bg-secondary]="!u.isActive">{{ u.isActive ? 'Active' : 'Inactive' }}</span></td>
              <td><a class="btn btn-outline-warning btn-sm" [routerLink]="['/users/edit', u.userId]"><i class="bi bi-pencil"></i></a></td></tr>
            } @empty { <tr><td colspan="7"><app-empty-state /></td></tr> }
          </tbody>
        </table>
      </div></div></div>
    </div>
  `
})
export class UserListComponent implements OnInit {
  private readonly svc = inject(AuthApiService);
  readonly items = signal<UserResponse[]>([]);
  ngOnInit(): void { this.svc.getAllUsers().subscribe(r => this.items.set(r.data)); }
}
